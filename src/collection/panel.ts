import type { Collection } from './index'
import type { SkinSetting, VisibilitySchedule } from '../client/skin-customization'
import { ids } from './preferences'
import previews from 'aihong:previews'
import { css } from './style'
import { identity as linpianpian } from '../client/identity'
import { identity as sulianyan } from '../../packages/sulianyan/src/identity'
import { identity as mansui } from '../../packages/mansui/src/identity'

type Slots = {
  inject(name: string, setup: () => unknown): unknown
  register(config: Record<string, unknown>, component: unknown): unknown
}
export interface SlotContext {
  effect(factory: () => () => void, label: string): unknown
  slots?: Slots
}

// The UI shell supplies its own React singleton through the client loader.
declare function require(name: 'react'): {
  createElement(tag: string, props: object): unknown
  useRef(initial: null): { current: HTMLDivElement | null }
  useEffect(fn: () => () => void, deps: unknown[]): void
}

const characters = { linpianpian, sulianyan, mansui }
const zh = () => !document.documentElement.lang || /^zh/i.test(document.documentElement.lang)
export function registerSection(slots: Slots, manager: Collection) {
  function Settings() {
    const React = require('react')
    const ref = React.useRef(null)
    const chinese = zh()
    React.useEffect(() => renderPanel(ref.current!, manager), [chinese])
    return React.createElement('div', {ref, className: 'ah-settings'})
  }
  slots.inject('settings.section', () => slots.register({
    name: 'settings.section', id: 'dsh-aihong', order: 116,
    label: () => zh() ? 'DSH 哀鸿' : 'DSH aihong',
    inject: () => ({manager}),
  }, Settings))
}

function el<T extends keyof HTMLElementTagNameMap>(name: T, text = '', cls = '') {
  const node = document.createElement(name)
  if (text) node.textContent = text
  if (cls) node.className = cls
  return node
}
function button(label: string, click: () => void, cls = '') {
  const node = el('button', label, cls)
  node.type = 'button'
  node.onclick = click
  return node
}

function renderPanel(root: HTMLElement, model: Collection) {
  const cn = zh()
  const t = (a: string, b: string) => cn ? a : b
  root.dataset.skinOwner = 'aihong'
  const style = el('style', css)
  const header = el('div', '', 'ah-head')
  const brand = el('div')
  brand.append(el('small','DSH  /  AIHONG'), el('h2', t('哀鸿 · 外观','Aihong · Appearance')))
  const restore = button(t('恢复默认外观','Use default appearance'), () => model.select('default'))
  header.append(brand, restore)
  const cards = el('div','','ah-cards')
  const status = el('div','','ah-status')
  status.role = 'status'
  const fields = el('div','','ah-fields')
  const tiles = ids.map(id => {
    const { title, titleEn } = characters[id]
    const card = button('', () => model.select(id),'ah-card')
    card.dataset.skin = id
    const image = el('img')
    image.alt = ''
    card.append(image,el('b', t(title, titleEn)),el('i', t('当前','Active')))
    cards.append(card)
    return card
  })
  function updateImages() {
    const dark = document.body.hasAttribute('data-ds-dark-theme')
    tiles.forEach((tile,i) => { tile.querySelector('img')!.src = previews[ids[i]][dark ? 1 : 0] })
  }
  const observer = new MutationObserver(updateImages)
  observer.observe(document.body,{attributes:true, attributeFilter:['data-ds-dark-theme']})
  updateImages()
  root.replaceChildren(style,header,cards,status,fields)

  function scheduleEditor(key: string, value: VisibilitySchedule) {
    const box = el('div','','ah-times')
    const patch = (changes: Partial<VisibilitySchedule>) => model.update({[key]: {...value,...changes}})
    const outside = el('select')
    outside.ariaLabel = t('时段规则','Schedule rule')
    outside.add(new Option(t('时段内隐藏','Hide during intervals'), 'visible'))
    outside.add(new Option(t('只在时段内显示','Show only during intervals'), 'hidden'))
    outside.value = value.outside
    outside.onchange = () => patch({outside: outside.value as VisibilitySchedule['outside']})
    const add = button(t('添加时段','Add interval'), () => patch({ranges:[...value.ranges,{start:'09:00',end:'18:00'}]}))
    add.disabled = value.ranges.length >= 24
    const tools = el('div','','ah-row')
    tools.append(outside,add)
    box.append(tools)
    value.ranges.forEach((range, index) => {
      const row = el('div','','ah-row')
      for (const endpoint of ['start','end'] as const) {
        const time = el('input')
        time.type = 'time'
        time.ariaLabel = endpoint === 'start' ? t('开始时间','Start time') : t('结束时间','End time')
        time.value = range[endpoint]
        time.onchange = () => {
          if (!time.value || time.value === range[endpoint === 'start' ? 'end' : 'start']) {
            time.value = range[endpoint]
            return
          }
          patch({ranges:value.ranges.map((other, i) => i === index ? {...range,[endpoint]:time.value} : other)})
        }
        row.append(time)
      }
      row.append(button(t('删除','Remove'), () => patch({ranges:value.ranges.filter((_,i) => i !== index)})))
      box.append(row)
    })
    return box
  }
  function setting(field: SkinSetting) {
    const key = field.key, v = model.values[key]
    const row = el('label','','ah-row')
    const title = t(field.label,field.labelEn || field.label)
    const text = el('span',title)
    row.append(text)
    const put = (next: typeof v) => model.update({[key]:next})
    if (field.type === 'range') {
      const range = el('input')
      range.type = 'range'
      range.min = String(field.min)
      range.max = String(field.max)
      range.step = String(field.step)
      range.value = String(v)
      const output = el('output',v+'%')
      range.oninput = () => { output.value = range.value + '%'; put(range.valueAsNumber) }
      row.append(range,output)
    } else if (field.type === 'select') {
      const select = el('select')
      for (const opt of field.options) select.add(new Option(t(opt.label,opt.labelEn || opt.label),opt.value))
      select.value = String(v)
      select.onchange = () => put(select.value)
      row.append(select)
    } else {
      const toggle = el('input')
      toggle.type = 'checkbox'
      toggle.role = 'switch'
      const schedule = field.type === 'visibility-schedule' ? v as VisibilitySchedule : null
      toggle.checked = schedule ? schedule.enabled : Boolean(v)
      toggle.onchange = () => put(schedule ? {...schedule,enabled:toggle.checked} : toggle.checked)
      row.append(toggle)
    }
    fields.append(row)
    if (field.type === 'visibility-schedule' && (v as VisibilitySchedule).enabled) fields.append(scheduleEditor(key,v as VisibilitySchedule))
  }
  let previous = '', lastSchedule = ''
  const render = () => {
    tiles.forEach((card,i) => {
      card.disabled = model.conflict
      card.setAttribute('aria-pressed',String(model.selected === ids[i]))
    })
    restore.disabled = model.selected === 'default'
    status.textContent = model.conflict ? t('请先在插件页停用已启用的旧皮肤，再使用哀鸿。','Disable the other active skin on the Plugins page first.')
      : model.error ? t('切换未完成，已退回可用外观。','Could not switch. Reverted to an available appearance.')
      : model.unsaved ? t('无法保存偏好，本次设置仅在当前窗口生效。','Storage unavailable. Changes last for this window only.')
      : model.selected === 'default' ? t('已恢复默认外观，各角色设置仍然保留。','Default appearance. Your skin preferences are saved.') : ''
    const schedule = JSON.stringify(model.values.sfwMode)
    if (model.selected === previous && lastSchedule === schedule) return
    previous = model.selected
    lastSchedule = schedule
    fields.replaceChildren()
    if (model.definition) {
      fields.append(el('h3',t(model.definition.title,model.definition.titleEn || model.definition.title)))
      model.definition.settings.forEach(setting)
    }
  }
  const unsubscribe = model.subscribe(render)
  render()
  return () => { unsubscribe(); observer.disconnect(); root.replaceChildren(); delete root.dataset.skinOwner }
}

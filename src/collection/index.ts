import { createCustomization } from '../client/customization'
import { mountSkin as linpianpian } from '../client/index'
import { mountSkin as sulianyan } from 'aihong:sulianyan'
import { mountSkin as mansui } from 'aihong:mansui'
import { type SkinCustomizationDefinition, type SkinValues, type VisibilitySchedule } from '../client/skin-customization'
import { ids, key, normalize, readPreferences, visible, type Choice } from './preferences'
import { registerSection, type SlotContext } from './panel'

export const inject = ['slots']
const mounts = { linpianpian, sulianyan, mansui }
const flags = [...ids, 'maid-atelier', 'orca-link'].map(id => 'data-dsh-' + id)
const owns = 'data-dsh-aihong'

class Collection {
  private prefs = readPreferences(createCustomization(document.documentElement).settings)
  private teardown?: () => void
  private timer?: number
  private observer = new MutationObserver(() => this.checkConflict())
  private listeners = new Set<() => void>()
  private lastConflict = false
  selected: Choice = 'default'
  definition?: SkinCustomizationDefinition
  error = false
  get conflict() { return this.lastConflict }
  get unsaved() { return this.prefs.unavailable }
  get values(): SkinValues { return this.selected === 'default' ? {} : this.prefs.skins[this.selected] }

  start() {
    this.lastConflict = this.blocked()
    if (!this.lastConflict) {
      this.mount(this.prefs.choice)
      this.save()
    }
    this.observer.observe(document.body, {attributes: true, attributeFilter: flags})
    document.addEventListener('visibilitychange', this.project)
  }
  subscribe(fn: () => void) {
    this.listeners.add(fn)
    return () => { this.listeners.delete(fn) }
  }
  private notify() { for (const fn of this.listeners) fn() }
  private blocked() {
    return flags.some(attr => document.body.hasAttribute(attr) && attr !== 'data-dsh-' + this.selected)
  }
  private checkConflict() {
    const blocked = this.blocked()
    if (blocked === this.lastConflict) return
    this.lastConflict = blocked
    if (blocked) {
      this.unmount()
      this.notify()
    } else this.select(this.prefs.choice)
  }
  private save() {
    try {
      window.localStorage.setItem(key, JSON.stringify({selected: this.prefs.choice, skins: this.prefs.skins}))
      this.prefs.unavailable = false
    } catch { this.prefs.unavailable = true }
  }
  private project = () => {
    window.clearTimeout(this.timer)
    if (!this.definition) return
    const schedule = this.values.sfwMode as VisibilitySchedule
    this.definition.apply({values: this.values, visibility: {sfwMode: visible(schedule)}})
    if (schedule.enabled) this.timer = window.setTimeout(this.project, 60025 - Date.now() % 60000)
  }
  update(changes: SkinValues) {
    if (this.selected === 'default' || !this.definition) return
    this.prefs.skins[this.selected] = normalize(this.definition.settings, {...this.values, ...changes})
    this.project()
    this.save()
    this.notify()
  }
  select(next: Choice) {
    if (this.blocked() || this.lastConflict) return
    const previous = this.selected
    this.error = false
    if (previous !== next) {
      this.unmount()
      try {
        this.mount(next)
      } catch {
        this.unmount()
        this.error = true
        try { this.mount(previous) } catch { this.unmount() }
        this.notify()
        return
      }
    }
    this.prefs.choice = next
    this.save()
    this.notify()
  }
  private mount(id: Choice) {
    if (id === 'default') return
    this.selected = id
    mounts[id]({effect: factory => { this.teardown = factory() }}, definition => {
      this.definition = definition
      this.prefs.skins[id] = normalize(definition.settings, this.prefs.skins[id])
      return () => definition.apply(null)
    })
    if (!this.definition) throw Error('Missing skin definition: ' + id)
    document.body.setAttribute(owns, '')
    this.project()
  }
  private unmount() {
    window.clearTimeout(this.timer)
    if (this.selected !== 'default') document.body.removeAttribute(owns)
    this.definition = undefined
    this.selected = 'default'
    const release = this.teardown
    this.teardown = undefined
    release?.()
  }
  dispose() {
    this.observer.disconnect()
    document.removeEventListener('visibilitychange', this.project)
    this.listeners.clear()
    this.unmount()
  }
}

export type { Collection }

type Session = { manager: Collection, refs: number }
const state = window as Window & { __dshAihongCollection?: Session }
export function apply(ctx: SlotContext) {
  const session = state.__dshAihongCollection ??= { manager: new Collection(), refs: 0 }
  session.refs++
  let released = false
  const release = () => {
    if (released) return
    released = true
    if (--session.refs === 0) {
      delete state.__dshAihongCollection
      session.manager.dispose()
    }
  }
  try {
    if (session.refs === 1) session.manager.start()
    ctx.effect(() => release, 'DSH aihong')
    if (ctx.slots) registerSection(ctx.slots, session.manager)
  } catch (error) { release(); throw error }
}

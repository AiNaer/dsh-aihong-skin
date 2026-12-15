import type { SkinSetting, SkinValues, VisibilitySchedule } from '../client/skin-customization'

export const ids = ['linpianpian', 'sulianyan', 'mansui'] as const
export type Id = typeof ids[number]
export type Choice = Id | 'default'
export const key = 'dsh.aihong.preferences.v1'
const legacy = 'dsh.skin-manager.preferences.v2'
const record = (x: unknown): Record<string, unknown> =>
  x && typeof x === 'object' && !Array.isArray(x) ? x as Record<string, unknown> : {}

export function readPreferences(settings: SkinSetting[]) {
  let data: Record<string, unknown> = {}
  let unavailable = false
  try {
    const raw = window.localStorage.getItem(key)
    data = record(JSON.parse(raw ?? '{}'))
    if (raw === null) data.skins = JSON.parse(window.localStorage.getItem(legacy) ?? '{}')
  } catch { unavailable = true }
  const blocks = record(data.skins)
  const skins = Object.fromEntries(ids.map(id => [id, normalize(settings, record(blocks[id]) as SkinValues)])) as Record<Id, SkinValues>
  const selected = data.selected
  const choice: Choice = selected === 'default' || ids.some(id => id === selected) ? selected as Choice : ids[0]
  return { skins, choice, unavailable }
}

const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
export function normalize(settings: SkinSetting[], input: SkinValues): SkinValues {
  const values: SkinValues = {}
  for (const field of settings) {
    const v = input[field.key]
    let value = field.defaultValue
    if (field.type === 'boolean' && typeof v === 'boolean') value = v
    if (field.type === 'select' && field.options.some(o => o.value === v)) value = v
    if (field.type === 'range' && typeof v === 'number' && Number.isFinite(v)) {
      value = Math.max(field.min, Math.min(field.max, Math.round(v)))
    }
    if (field.type === 'visibility-schedule') {
      const schedule = record(v)
      const ranges: VisibilitySchedule['ranges'] = []
      if (Array.isArray(schedule.ranges)) {
        for (const item of schedule.ranges) {
          const { start, end } = record(item)
          if (typeof start === 'string' && typeof end === 'string' && time.test(start) && time.test(end) && start !== end)
            ranges.push({start, end})
          if (ranges.length === 24) break
        }
      }
      value = {enabled: schedule.enabled === true, outside: schedule.outside === 'hidden' ? 'hidden' : 'visible', ranges}
    }
    values[field.key] = value
  }
  return values
}

export function visible(schedule: VisibilitySchedule, now = new Date()) {
  if (!schedule.enabled) return true
  const t = [now.getHours(), now.getMinutes()].map(x => String(x).padStart(2, '0')).join(':')
  const inside = schedule.ranges.some(({ start, end }) =>
    start < end ? start <= t && t < end : t >= start || t < end)
  return inside === (schedule.outside === 'hidden')
}

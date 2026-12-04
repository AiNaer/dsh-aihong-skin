const PANE = ":is([data-pane='conversation'],[class*='centerCol'])"
const CARD_STATES = [
  ['data-approval-key', '待授权'],
  ['data-plan-review-key', '待审阅'],
  ['data-question-key', '待回复'],
] as const
export const pendingSelector = CARD_STATES.map(([key]) => `[${key}]`).join(',')
export const pendingAttributes = CARD_STATES.map(([key]) => key)

export function mainComposer(doc: Document): HTMLElement | null {
  const pane = doc.querySelector(PANE)
  const phase = pane?.matches('[data-phase]') ? pane : pane?.querySelector('[data-phase]')
  if (phase?.getAttribute('data-phase') !== 'active') return null
  const scroll = phase.querySelector('[data-conversation-scroll]')
  return scroll?.querySelector<HTMLElement>(':scope > [data-composer-seat]') ?? null
}

export function pendingLabel(seat: HTMLElement | null): string {
  if (!seat) return ''
  for (const [key, label] of CARD_STATES) {
    for (const card of seat.querySelectorAll<HTMLElement>(`[${key}]`)) {
      if (card.closest('[hidden],[inert],[aria-hidden="true"],[aria-busy="true"],[data-chat-flow]')) continue
      if (card.closest('[data-composer-seat]') !== seat) continue
      if (card.checkVisibility && !card.checkVisibility({ visibilityProperty: true })) continue
      return label
    }
  }
  return ''
}

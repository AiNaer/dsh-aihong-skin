/** Sidebar-only craft layers. Never style the settings dialog through its slot. */
const settingsLauncher = `:is(
  [data-slot='sidebar.settings'] > [class*='triggerRow'] > button[aria-haspopup='dialog'],
  [data-slot='settings.launcher'] button[class*='_trigger'][aria-haspopup='dialog'],
  [data-slot='settings.launcher'] button[aria-haspopup='menu'][data-collapsed]
)`
const triggerRow = "[data-slot='sidebar.settings'] > [class*='triggerRow']"
const updateButton = "button[class*='_indicator'][aria-disabled]"
const updateIndicator = `${triggerRow} ${updateButton}`

export const SIDEBAR_CSS = String.raw`
body[data-dsh-linpianpian] [data-skin-chrome='sidebar-frame'] {
  background:
    var(--lpp-art-sidebar-corner-tl) 8px 8px / 72px 72px no-repeat,
    var(--lpp-art-sidebar-corner-tr) right 8px top 8px / 72px 72px no-repeat,
    var(--lpp-art-sidebar-corner-bl) left 8px bottom 8px / 72px 72px no-repeat,
    var(--lpp-art-sidebar-corner-br) right 8px bottom 8px / 72px 72px no-repeat;
}
body[data-dsh-linpianpian] [data-skin-chrome='sidebar-frame']::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(228,203,144,.78);
  box-shadow: 0 0 0 3px rgba(9,23,16,.7), 0 0 0 4px rgba(201,162,74,.48);
  pointer-events: none;
}
body[data-dsh-linpianpian] :is([data-pane='sidebar'], [class*='sidebarCol']) {
  background: linear-gradient(100deg,#142b20,#203d2e 50%,#152c21);
}
body[data-dsh-linpianpian][data-lpp-dark-theme] :is([data-pane='sidebar'], [class*='sidebarCol']) {
  background: linear-gradient(100deg,#0e1e16,#192e23 50%,#101f17);
}
body[data-dsh-linpianpian] :is([data-pane='sidebar'], [class*='sidebarCol']) > div:not([data-skin-owner]) {
  background:
    linear-gradient(90deg,transparent,rgba(18,38,27,.86) 14%,rgba(18,38,27,.86) 86%,transparent),
    var(--lpp-art-brocade) 0 0 / 72px 72px repeat;
}
body[data-dsh-linpianpian] [data-lpp-mascot] { opacity: .28; }
body[data-dsh-linpianpian] [data-skin-chrome='sidebar-mascot'] {
  mask-image: linear-gradient(to bottom,transparent,#000 22%,#000 88%,transparent);
}
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) [class*='logoRow'] {
  margin: 17px 20px 5px;
  padding: 10px 6px;
  min-height: 52px;
  border: 1px solid rgba(228,203,144,.42);
  border-radius: 5px 5px 12px 12px;
  background: linear-gradient(180deg,#294937,#162e22);
  box-shadow: inset 0 0 0 3px rgba(9,23,16,.5),inset 0 0 0 4px rgba(228,203,144,.14),0 4px 8px #08170d44;
}
/* Three independent layers: fixed caps, cropped repeating center, live label. */
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) :is([data-pane='sidebar'], [class*='sidebarCol'])
  :is(button,[role='button']):is([class*='newSession'],[class*='newChat']) {
  position: relative;
  isolation: isolate;
  height: 54px;
  min-height: 54px;
  margin: 6px 14px 12px;
  padding: 0 40px;
  border: 0;
  color: #1f3a2d !important;
  background: none;
  box-shadow: none;
  filter: drop-shadow(0 3px 4px #07170f66);
}
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) :is([data-pane='sidebar'], [class*='sidebarCol'])
  :is(button,[role='button']):is([class*='newSession'],[class*='newChat']) * { color: #1f3a2d !important; }
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) :is([data-pane='sidebar'], [class*='sidebarCol'])
  :is(button,[role='button']):is([class*='newSession'],[class*='newChat'])::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--lpp-art-sidebar-new-left) left center / auto 54px no-repeat,
    var(--lpp-art-sidebar-new-right) right center / auto 54px no-repeat;
  pointer-events: none;
}
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) :is([data-pane='sidebar'], [class*='sidebarCol'])
  :is(button,[role='button']):is([class*='newSession'],[class*='newChat'])::after {
  content: '';
  position: absolute;
  inset: 0 56px;
  z-index: -2;
  background: var(--lpp-art-sidebar-new-tile) left center / auto 54px repeat-x;
  pointer-events: none;
}
body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail']) :is([data-pane='sidebar'], [class*='sidebarCol'])
  :is(button,[role='button']):is([class*='newSession'],[class*='newChat']):hover { filter: brightness(1.06) drop-shadow(0 3px 4px #07170f66); }

body[data-dsh-linpianpian] [data-lpp-workspace-row] {
  position: relative;
  isolation: isolate;
}
body[data-dsh-linpianpian] [data-lpp-workspace-row] > * { position: relative; z-index: 1; }
body[data-dsh-linpianpian] [data-lpp-workspace-row][aria-expanded='true']:not([data-lpp-workspace-active]) {
  background: linear-gradient(90deg,#e4cb9014,transparent);
  box-shadow: inset 1px 0 #e4cb9055;
}
body[data-dsh-linpianpian] [data-lpp-workspace-active],
body[data-dsh-linpianpian] [data-lpp-workspace-active]:hover { background: transparent; box-shadow: none; }
body[data-dsh-linpianpian] [data-lpp-workspace-active]::before {
  inset: -4px 0 -4px -6px;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  background: var(--lpp-art-sidebar-ribbon-left) left center / auto 44px no-repeat,
    var(--lpp-art-sidebar-ribbon-right) right center / auto 44px no-repeat;
  filter: drop-shadow(0 3px 3px #05150e70);
}
body[data-dsh-linpianpian] [data-lpp-workspace-active]::after {
  inset: -4px 54px -4px 48px;
  width: auto;
  height: auto;
  z-index: -1;
  transform: none;
  filter: none;
  background: var(--lpp-art-sidebar-ribbon-tile) left center / auto 44px repeat-x;
  animation: lppWorkspaceRibbonEnter 420ms cubic-bezier(.2,.74,.22,1) both;
}
body[data-dsh-linpianpian] [data-lpp-workspace-active] [class*='projectText'] {
  color: #fff5d9 !important;
  text-shadow: 0 1px 2px #06180e;
}
/* The tree connector owns ::before; selection owns ::after, including flat view. */
body[data-dsh-linpianpian] [data-lpp-session-row][aria-selected='true'] {
  background: transparent;
  box-shadow: none;
}
body[data-dsh-linpianpian] [data-lpp-session-row][aria-selected='true']::after {
  content: '';
  position: absolute;
  inset: 1px 0 1px 18px;
  width: auto;
  height: auto;
  z-index: 0;
  border: 1px solid rgba(228,203,144,.76);
  border-radius: 6px;
  background:
    var(--lpp-art-workspace-osmanthus) 5px center / 12px 12px no-repeat,
    linear-gradient(100deg,#385b43f5,#294735f5);
  box-shadow: inset 0 1px #fff8da18,0 2px 4px #08170c25;
  pointer-events: none;
}
body[data-dsh-linpianpian] [data-lpp-session-row][aria-selected='true'] > * { position: relative; z-index: 1; }
body[data-dsh-linpianpian] [data-lpp-session-row][aria-selected='true'] > [class*='title'] { padding-left: 17px; }
body[data-dsh-linpianpian] [data-lpp-session-flat]::before { display: none; }
body[data-dsh-linpianpian] [data-lpp-session-flat][aria-selected='true']::after { left: 0; }

/* A real, non-interactive first child reserves only the garland's own height. */
body[data-dsh-linpianpian] :is([data-pane='sidebar'], [class*='sidebarCol']) [class*='footArea'] {
  position: relative;
  padding: 0 20px 22px;
  background: transparent;
  border: 0;
  gap: 6px;
}
body[data-dsh-linpianpian] [data-skin-chrome='sidebar-garland'] {
  display: block;
  flex: 0 0 auto;
  width: calc(100% + 40px);
  aspect-ratio: 4 / 1;
  margin: 0 -20px 3px;
  background: var(--lpp-art-sidebar-garland) center / contain no-repeat;
  pointer-events: none;
}
body[data-dsh-linpianpian] :is([data-pane='sidebar'], [class*='sidebarCol']) [class*='settingsArea'],
body[data-dsh-linpianpian] [data-slot='sidebar.settings'] > [class*='triggerRow'] {
  background: transparent;
  padding: 0;
  border: 0;
}
body[data-dsh-linpianpian] ${settingsLauncher},
body[data-dsh-linpianpian] [data-slot='sidebar.settings'] > button,
body[data-dsh-linpianpian] [data-slot='sidebar.footer.action'] > button {
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 44px;
  justify-content: center;
  padding: 10px 30px;
  border: 0;
  color: #f3eedd !important;
  background: transparent;
  box-shadow: none;
}
body[data-dsh-linpianpian] ${settingsLauncher} *,
body[data-dsh-linpianpian] [data-slot='sidebar.settings'] > button *,
body[data-dsh-linpianpian] [data-slot='sidebar.footer.action'] > button * { color: inherit !important; }
body[data-dsh-linpianpian] ${settingsLauncher}::before,
body[data-dsh-linpianpian] [data-slot='sidebar.settings'] > button::before,
body[data-dsh-linpianpian] [data-slot='sidebar.footer.action'] > button::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--lpp-art-sidebar-settings-left) left center / auto 44px no-repeat,
    var(--lpp-art-sidebar-settings-right) right center / auto 44px no-repeat;
  pointer-events: none;
}
body[data-dsh-linpianpian] ${settingsLauncher}::after,
body[data-dsh-linpianpian] [data-slot='sidebar.settings'] > button::after,
body[data-dsh-linpianpian] [data-slot='sidebar.footer.action'] > button::after {
  content: '';
  position: absolute;
  inset: 0 50px;
  z-index: -2;
  background: var(--lpp-art-sidebar-settings-tile) left center / auto 44px repeat-x;
  pointer-events: none;
}
body[data-dsh-linpianpian] ${settingsLauncher}:hover { filter: brightness(1.15); }
html[data-lpp-sidebar-garland='hidden'] body[data-dsh-linpianpian] [data-skin-chrome='sidebar-garland'],
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] [data-skin-chrome='sidebar-garland'],
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] ${settingsLauncher}::before,
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] ${settingsLauncher}::after,
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] [data-slot='sidebar.settings'] > button::before,
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] [data-slot='sidebar.settings'] > button::after { display: none; }
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] :is([data-pane='sidebar'], [class*='sidebarCol']) [class*='footArea'] { padding: 6px; }
body[data-dsh-linpianpian][data-lpp-sidebar-size='rail'] ${settingsLauncher} {
  width: 36px;
  min-height: 36px;
  padding: 0;
  border: 1px solid #e4cb9066;
  border-radius: 50%;
  background: #142b20;
}
/* Let a long status move below the launcher when the two cannot fit side by side. */
body[data-dsh-linpianpian] ${triggerRow}:has(${updateButton}) {
  flex-wrap: wrap;
}
body[data-dsh-linpianpian] ${triggerRow}:has(${updateButton})
  :is([data-slot='settings.launcher'] > [class*='_root'], button[aria-haspopup='dialog'][class*='_trigger']) {
  flex: 1 1 100px;
  min-width: 0;
}
/* RC5 supplies the compact grid, progress width and busy/disabled semantics. */
body[data-dsh-linpianpian] ${updateIndicator} {
  margin-inline-start: auto;
  background: var(--lpp-lacquer-2);
  border-color: var(--lpp-gold);
  color: var(--lpp-ivory) !important;
}
body[data-dsh-linpianpian] ${updateIndicator} * { color: inherit !important; }
body[data-dsh-linpianpian] ${updateIndicator}[aria-disabled='false']:hover {
  background: var(--lpp-lacquer-1);
  border-color: var(--lpp-gold-hi);
}
body[data-dsh-linpianpian] ${updateIndicator}:focus-visible {
  outline: 2px solid var(--lpp-gold-hi);
  outline-offset: 2px;
}
body[data-dsh-linpianpian] [data-slot='sidebar.toggle.badge'] [role='img'][class*='_badge'] {
  background: var(--lpp-gold-hi);
  box-shadow: 0 0 0 1px var(--lpp-lacquer-3);
}
html[data-windows-titlebar] body[data-dsh-linpianpian]:has([data-sidebar-collapsed='true'])
  [data-skin-chrome='sidebar-frame'] { display: none; }

/* The collapsed New Session action becomes a fixed caption icon in RC5. */
html[data-windows-titlebar] body[data-dsh-linpianpian] [class*='sidebarCol'] [class*='_root'][class*='_collapsed']
  button[class*='_newSession'] {
  position: fixed;
  width: 28px;
  min-width: 28px;
  height: 28px;
  min-height: 28px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #fbf6e2 !important;
  box-shadow: none;
  filter: none;
}
html[data-windows-titlebar] body[data-dsh-linpianpian] [class*='sidebarCol'] [class*='_root'][class*='_collapsed']
  button[class*='_newSession'] * { color: inherit !important; }
html[data-windows-titlebar] body[data-dsh-linpianpian] [class*='sidebarCol'] [class*='_root'][class*='_collapsed']
  button[class*='_newSession']:is(:hover, :focus-visible) { background: rgb(255 248 224 / 16%); }
html[data-windows-titlebar] body[data-dsh-linpianpian] [class*='sidebarCol'] [class*='_root'][class*='_collapsed']
  button[class*='_newSession']::before,
html[data-windows-titlebar] body[data-dsh-linpianpian] [class*='sidebarCol'] [class*='_root'][class*='_collapsed']
  button[class*='_newSession']::after { content: none; }

body[data-dsh-linpianpian][data-lpp-viewport-resizing] [data-lpp-workspace-active]::after { animation: none; }
@media (prefers-reduced-motion: reduce) {
  body[data-dsh-linpianpian] [data-lpp-workspace-active]::after { animation: none; }
}

body[data-dsh-linpianpian] [data-skin-chrome='sidebar-garland'] { position: relative; }
body[data-dsh-linpianpian] [data-skin-chrome='pending-tag'] {
  position: absolute;
  left: 50%;
  bottom: 3px;
  transform: translateX(-50%);
  white-space: nowrap;
  color: #1f3a2d;
  background: #f7f3e8;
  border: 1px solid #c9a24a;
  border-radius: 3px;
  padding: 2px 8px;
  font: 13px/1.4 KaiTi, STKaiti, serif;
  pointer-events: none;
}
body[data-dsh-linpianpian] [data-skin-chrome='pending-tag']:empty { display: none; }
html[data-lpp-sidebar-garland='hidden'] body[data-dsh-linpianpian]:not([data-lpp-sidebar-size='rail'])
  [data-skin-chrome='sidebar-garland'][data-pending] {
  display: block;
  aspect-ratio: auto;
  height: 25px;
  background: none;
}
html:is([data-lpp-sidebar-font='system'],[data-lpp-sidebar-font='prose']) body[data-dsh-linpianpian] :is([data-lpp-workspace-row],[data-lpp-session-row])
  :is([class*='projectText'],[class*='title']) {
  font-family: var(--lpp-list-font, system-ui, sans-serif);
}
html[data-lpp-sidebar-font='prose'][data-lpp-font='serif'] body[data-dsh-linpianpian] {
  --lpp-list-font: 'Noto Serif SC', 'Noto Serif CJK SC', 'Source Han Serif SC', 'Songti SC', SimSun, serif;
}
html[data-lpp-workspace-density='compact'] body[data-dsh-linpianpian] [data-lpp-workspace-row] {
  box-sizing: border-box;
  height: 28px;
  min-height: 28px;
  padding-block: 0;
}
html[data-lpp-workspace-density='compact'] body[data-dsh-linpianpian] [data-lpp-workspace-row] > :is([class*='folder'],[class*='chevron']) {
  width: 24px; height: 24px; flex-basis: 24px;
}
html[data-lpp-workspace-density='compact'] body[data-dsh-linpianpian] [data-lpp-workspace-active]::before { inset-block: 0; background-size: auto 28px; }
html[data-lpp-workspace-density='compact'] body[data-dsh-linpianpian] [data-lpp-workspace-active]::after {
  inset: 0 34px 0 29px;
  background-size: auto 28px;
}
`

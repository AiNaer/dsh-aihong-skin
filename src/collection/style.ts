export const css = `
.ah-settings { max-width: 820px; padding: 8px 2px 50px; color: var(--dsw-alias-label-primary,inherit); font: 14px/1.55 system-ui,sans-serif; --ah-gold:#927034; --ah-rule:color-mix(in srgb,currentColor 13%,transparent); --ah-paper:color-mix(in srgb,currentColor 4%,transparent); }
body[data-ds-dark-theme] .ah-settings { --ah-gold:#e1c487; color-scheme:dark }
.ah-settings * { box-sizing:border-box }
.ah-settings .ah-head, .ah-settings .ah-row {display:flex;align-items:center;justify-content:space-between;gap:12px}
.ah-settings .ah-head {padding:0 0 19px;flex-wrap:wrap}
.ah-settings small {color:var(--ah-gold);letter-spacing:.26em;font:600 10px/2.3 system-ui}
.ah-settings h2,.ah-settings h3,.ah-settings b {font-family:STKaiti,KaiTi,serif;letter-spacing:.06em}
.ah-settings h2 {font-size:26px;margin:0;line-height:1.3}
.ah-settings h3 {margin:24px 0 12px;font-size:18px}
.ah-settings button, .ah-settings select,.ah-settings input[type=time] {border:1px solid var(--ah-rule);border-radius:9px;color:inherit;background:var(--ah-paper);padding:6px 11px;font:inherit;font-size:13px;cursor:pointer}
.ah-settings option {color:CanvasText;background:Canvas}
.ah-settings button:hover:not(:disabled),.ah-settings button:focus-visible {border-color:var(--ah-gold)}
.ah-settings button:disabled {opacity:.58;cursor:default}
.ah-settings .ah-cards {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(156px,100%),1fr));gap:12px}
.ah-settings .ah-card {overflow:hidden;position:relative;text-align:left;border-radius:13px;padding:0}
.ah-settings .ah-card[aria-pressed=true] {outline:2px solid var(--ah-gold);outline-offset:1px}
.ah-settings .ah-card img {display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
.ah-settings .ah-card div {padding:10px 13px}
.ah-settings .ah-card b {font-size:17px;display:block}
.ah-settings .ah-card span {font-size:12px;opacity:.75}
.ah-settings .ah-card i {display:none;position:absolute;right:7px;top:7px;border:1px solid #dab979;border-radius:5px;background:#153d32;color:#ffecb8;font:12px/1.7 system-ui;padding:0 7px}
.ah-settings .ah-card[aria-pressed=true] i {display:block}
.ah-settings .ah-status:not(:empty) {margin:16px 0;color:var(--ah-gold)}
.ah-settings .ah-row {min-height:49px;padding:9px 3px;border-bottom:1px solid var(--ah-rule);flex-wrap:wrap}
.ah-settings .ah-row span {flex:1 1 130px}
.ah-settings .ah-row input[type=range] {width:min(32%,180px);accent-color:var(--ah-gold)}
.ah-settings .ah-row input[role=switch] {appearance:none;cursor:pointer;border-radius:14px;background:color-mix(in srgb,currentColor 23%,transparent);width:38px;height:22px;display:flex;align-items:center;padding:3px;margin:0}
.ah-settings .ah-row input[role=switch]:checked {background:#33785c;justify-content:flex-end}
.ah-settings .ah-row input[role=switch]::before {content:'';width:16px;height:16px;background:white;border-radius:50%;box-shadow:0 1px 3px #0003}
.ah-settings .ah-times {padding:0 14px;background:var(--ah-paper);border-radius:8px}
.ah-settings output {font-variant-numeric:tabular-nums;width:40px;text-align:right}
`

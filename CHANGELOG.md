# Changelog

All notable changes to this project are documented here.

## 1.0.3

- Restore **Settings → DSH aihong** on Harness `0.4.0-rc.1` by adding the release to both compatibility declarations. Earlier supported versions remain available.
- Update the skin manager's compatibility label and build fingerprint. The artwork, client code and saved preferences are unchanged.

## 1.0.2

- Fix a missing **Settings → DSH aihong** entry and inactive skins after updating Harness to `0.3.0-rc.3`, `0.3.0-rc.4` or `0.3.0-rc.5`. The previous compatibility range caused Harness to skip the plugin at startup.
- Keep `0.2.2-rc.5` and `0.3.0-rc.2` in both the engine and peer ranges. Artwork, client code and stored preferences are unchanged.

## 1.0.1

- Simplify the skin names to 林翩翩, 苏怜烟 and 满穗 and refresh the day and night covers.
- Declare the tested Harness releases in `engines.dsh` so markets can read the same range as the optional DSH peer dependency.
- Document Windows Desktop `0.3.0-rc.2` and WebUI `0.3.0-rc.2` / `0.2.2-rc.5` separately.

## 1.0.0 — 2026-12-15

- Rename the combined package to dsh-aihong-skin. The former standalone package is dsh-linpianpian-skin.
- Ship Lin Pianpian, Su Lianyan and Man Sui together with three day/night scenes.
- Switch in Settings → DSH aihong without a second plugin or a restart.
- Remember each skin separately and read compatible legacy preferences once.
- Desktop keeps its native settings layout. Web adds optional wide-screen centering.
- Include bilingual titles, a seal icon, screenshots and per-collection artwork notices.

## 0.4.1 - 2026-12-14

- Declare support for Harness `0.3.0-rc.2` and retain `0.2.2-rc.5`.
- Update the compatibility label and build fingerprint for the standalone skin.
- Document how to restore skin switching with Deep Whale Skin Manager
  `0.3.0-rc.1` when the older manager returns `access-denied`.

## 0.4.0 - 2026-12-14

- Sync the standalone Lin Pianpian skin with development revision `9e254eb5`.
- Replace both portraits and the light and dark previews. The standing fan
  and over-the-shoulder figures share a baseline and scale to 85% in chat.
- Widen the landing-page composer and add a frosted backing behind the embroidery.
- Keep portrait transitions running when Harness replaces the chat header.
- Leave settings placement to the desktop host and style the sidebar update
  indicator separately from the settings launcher and collapsed badge.

## 0.3.0 - 2026-12-04

- Synchronize with development revision `e6454fc2`.
- Add a main-composer module with bottom-position composer support: the editor
  hides when the transcript scrolls away, restores itself for pending
  approvals, reviews or replies, and yields focus to deliberate transcript
  gestures.
- Expand customization from six to twelve protocol-v2 settings, adding light
  message-background brightness, plain process rows, sidebar garland
  visibility, sidebar list font, workspace row density and night dimming.
- Show osmanthus pending-signal tags for conversations that await approval,
  review or reply, independent of the sidebar garland setting.
- Adapt to Harness `0.2.2rc5` host markup: body-portal settings navigation,
  native caption glyphs, the collapsed new-session action, desktop-renderer
  geometry rules and sidebar-width-aware wide-table overlays.
- Raise the recorded compatibility to Harness `0.2.2rc5`, verified with Cordis
  `4.0.1` on the Web profile.

## 0.2.0 - 2026-09-20

- Synchronize with development revision `81604d8`.
- Replace celadon styling with the pine-soot, gilt and warm ivory study design.
- Add matching Linshui library scenes and refined transparent character art.
- Add fixed-density embroidered composer rails and an independent jade emblem.
- Rebuild the sidebar with osmanthus ribbon, complete button frames, fine
  selected-session borders, edge-aligned footer garland and a subdued mascot.
- Add pine/gold content-width handles that animate immediately on hover.
- Add customization protocol support, composer capsule/scroll modes, wide-table
  expansion, settings navigation, boot-error styling and performance guards.
- Add runtime fingerprints, release-local art generation and archive-safe builds.
- Expand lifecycle, asset, packaging and reproducibility checks and update previews.

## 0.1.0 - 2026-08-20

- Prepared the first standalone DeepSeek Harness bundle repository.
- Added the official `dsh.bundle` and `dsh.client` package declarations.
- Added prebuilt host and browser artifacts for build-permission-free GitHub installs.
- Added day/night study scenes, responsive character staging, celadon chrome,
  composer framing, sidebar mascot, and workspace-tree styling.
- Added package-contract and browser lifecycle tests.
- Added bilingual install, development, security, release, and licensing documentation.

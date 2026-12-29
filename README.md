# DSH aihong · DSH 哀鸿

[简体中文](README.zh-CN.md) · [Changelog](CHANGELOG.md)

![Three scenes in DSH aihong](preview/light.webp)

An unofficial theme collection for DeepSeek Harness Desktop and Web. Install one plugin and switch scenes in **Settings → DSH aihong**. Each remembers its own preferences. No separate skin manager is required.

| Scene | Setting | Screenshots |
| --- | --- | --- |
| Lin Pianpian | A lakeside study with gilt osmanthus ornament | [Day](screenshots/linpianpian-light.webp) · [Night](screenshots/linpianpian-dark.webp) · [Chat](screenshots/linpianpian-chat.webp) |
| Su Lianyan | Wisteria and a music studio overlooking Yangzhou | [Day](screenshots/sulianyan-light.webp) · [Night](screenshots/sulianyan-dark.webp) · [Chat](screenshots/sulianyan-chat.webp) |
| Man Sui | A boat on a rainy river, framed in silver wheat | [Day](screenshots/mansui-light.webp) · [Night](screenshots/mansui-dark.webp) · [Chat](screenshots/mansui-chat.webp) |

![Settings and skin cards](screenshots/settings-dark.webp)

[Light settings](screenshots/settings-light.webp) · [Desktop](screenshots/desktop.webp) · [Narrow Web](screenshots/web-narrow.webp) · [Night cover](preview/dark.webp)

## Install 1.0.3

If **Settings → DSH aihong** disappeared after a Harness update, install [1.0.3](https://github.com/AiNaer/dsh-aihong-skin/releases/tag/v1.0.3) in the same profile and restart Harness. You can keep your existing preferences.

The plugin passed the official loader checks for Harness `0.3.0-rc.3`, `0.3.0-rc.4`, `0.3.0-rc.5` and `0.4.0-rc.1`. Previous UI tests covered Windows Desktop `0.3.0-rc.2` and WebUI `0.3.0-rc.2` and `0.2.2-rc.5`. Choose one installation method. Stop the target instance before CLI changes. Reopen it and enable the plugin after installation.

**Desktop on Windows** — Launch Desktop once to initialize its profile, then quit it completely. From the folder containing the local archive, use the bundled CLI.

```powershell
$cli = Join-Path $env:LOCALAPPDATA 'Programs/DeepSeek Harness/resources/runtime/cli/bin/dsh.cmd'
& $cli plugin --profile desktop add (Resolve-Path .\dsh-aihong-skin-1.0.3.tgz).Path
```

**Web UI** — Use the same DSH installation, `DSH_HOME` and profile that serve the UI. Substitute your actual profile for `web`.

```sh
dsh plugin --profile web add ./dsh-aihong-skin-1.0.3.tgz
dsh web
```

**GitHub** — Once [main](https://github.com/AiNaer/dsh-aihong-skin) contains this version, enter `github:AiNaer/dsh-aihong-skin#main` in Plugins → Add plugin, or run the following Web command with Git installed. Replace `main` with a verified full commit SHA for a fixed revision.

```sh
dsh plugin --profile web add github:AiNaer/dsh-aihong-skin#main
```

**Updates and removal** — This release is distributed through GitHub. To remove it, disable or uninstall it on that profile’s Plugins page.

## Migrate and switch

Disable the previous `dsh-linpianpian-skin` package, the separate development skins, and any other active full theme before enabling the collection. A repository redirect does not migrate package names. The plugin prompts you if a conflicting skin is still active.

On first use it reads matching settings from the previous skin manager on this origin. It never changes other plugins or their preferences. Desktop and Web store choices separately. Lin Pianpian is the initial scene. Select a card to switch immediately. **Use default appearance** restores the host UI and keeps each scene’s settings.

Themes follow Harness light and dark modes. Tune message contrast, process rows, sidebar trim and font, workspace density, night dimming, prose font, background, portraits, visibility intervals and composer behavior. Web adds a wide-screen centering option. Desktop keeps the native settings layout. Narrow panes hide portraits to leave room for text. Artwork ships locally. The plugin makes no model requests or session uploads. Chat screenshots use a local demonstration response.

## Build and credits

Use Node.js `^22.19.0 || >=24` and pnpm `11.22.0`. Run `pnpm install --frozen-lockfile`, `pnpm check` and `pnpm pack`. The repository includes the build inputs and prebuilt client. See [architecture](docs/architecture.md) and the [release checklist](docs/releasing.md).

Original code uses [PolyForm Noncommercial 1.0.0](LICENSE). See [artwork terms](LICENSE-ASSETS.md) for each collection and [NOTICE](NOTICE) for reference credits and the MIT notice.

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display plugin information on its website.

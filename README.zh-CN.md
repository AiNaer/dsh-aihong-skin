# DSH 哀鸿 · DSH aihong

[English](README.md)　·　[安装与更新](#安装与更新)　·　[更新记录](CHANGELOG.md)

![DSH 哀鸿三景封面](preview/light.webp)

为 DeepSeek Harness 桌面端和 WebUI 制作的非官方国风皮肤合集。一次安装，在 **设置 → DSH 哀鸿** 切换三个场景。

| 皮肤 | 画面 | 实机预览 |
| --- | --- | --- |
| 林翩翩 | 临水藏书阁、墨绿描金、桂枝花边 | [日](screenshots/linpianpian-light.webp) · [夜](screenshots/linpianpian-dark.webp) · [对话](screenshots/linpianpian-chat.webp) |
| 苏怜烟 | 紫藤、琴案与扬州二十四桥 | [日](screenshots/sulianyan-light.webp) · [夜](screenshots/sulianyan-dark.webp) · [对话](screenshots/sulianyan-chat.webp) |
| 满穗 | 白伞、银灰麦穗与江南雨舟 | [日](screenshots/mansui-light.webp) · [夜](screenshots/mansui-dark.webp) · [对话](screenshots/mansui-chat.webp) |

![皮肤设置](screenshots/settings-light.webp)

[深色设置](screenshots/settings-dark.webp) · [夜景封面](preview/dark.webp) · [桌面端](screenshots/desktop.webp) · [窄屏 Web](screenshots/web-narrow.webp)

## 安装与更新

如果升级 Harness 后「设置 → DSH 哀鸿」消失，请在原来的配置中安装 [1.0.3](https://github.com/AiNaer/dsh-aihong-skin/releases/tag/v1.0.3) 并重启 Harness。无需清除原有偏好。

本版通过了 Harness `0.3.0-rc.3`、`0.3.0-rc.4`、`0.3.0-rc.5` 和 `0.4.0-rc.1` 的官方加载器检查。此前已实测 Windows Desktop `0.3.0-rc.2`、WebUI `0.3.0-rc.2` 和 `0.2.2-rc.5` 的界面。

本版通过 GitHub 分发。请选择一种安装方式，首次安装后在插件页启用。命令行安装前退出对应实例，完成后重新打开。切换皮肤无需重启。

**桌面端**　先打开桌面应用一次，再完全退出。Windows 下将本地安装包放在当前目录，使用桌面应用随附的 CLI 和 `desktop` 配置。

```powershell
$cli = Join-Path $env:LOCALAPPDATA 'Programs/DeepSeek Harness/resources/runtime/cli/bin/dsh.cmd'
& $cli plugin --profile desktop add (Resolve-Path .\dsh-aihong-skin-1.0.3.tgz).Path
```

**WebUI**　使用启动 Web 服务的同一套 DSH CLI、`DSH_HOME` 及 profile。自定义 profile 请替换 `web`。

```sh
dsh plugin --profile web add ./dsh-aihong-skin-1.0.3.tgz
dsh web
```

**从仓库安装**　确认 [仓库](https://github.com/AiNaer/dsh-aihong-skin) 已包含本版后，在「插件 → 添加插件」输入 `github:AiNaer/dsh-aihong-skin#main`。需安装 Git。为保证版本固定，可将 `main` 换为已核实的完整提交哈希。Web 命令如下。

```sh
dsh plugin --profile web add github:AiNaer/dsh-aihong-skin#main
```

## 旧版迁移

- 先停用 `dsh-linpianpian-skin`、林翩翩、苏怜烟、满穗独立开发包及其他正在显示的整套皮肤，再启用合集。旧仓库地址的重定向不会自动替换旧包名。
- 初次加载时从同一浏览器来源或桌面窗口的旧管理器存储中读取匹配的偏好。不会卸载其他插件，也不会向旧存储写入数据。桌面端和 Web 端各自保存，不跨设备同步。
- 已有旧皮肤仍运行时，合集会提示先停用。恢复默认外观保留所有角色偏好。需要移除时，在对应应用的插件页禁用或卸载 `dsh-aihong-skin`，重新打开即可。

## 使用与兼容性

首次显示林翩翩。点击预览卡切换角色。亮暗主题跟随 Harness 的通用设置。可调亮色消息底板亮度、简洁过程行、侧栏花边、列表字体、工作区密度、夜间淡化、正文字体、背景、人物、素书时段及输入框显示方式。Web 另提供宽屏设置面板居中，桌面端沿用宿主窗口布局。

分屏和窄屏时优先留出正文与输入区域，立绘会按可用宽度缩减或隐藏。素书模式按本地时间工作，支持跨午夜时段。图片均随包提供，插件不调用模型、不上传会话。对话截图使用隔离环境中的本地示例回复。

## 开发与许可

Node.js `^22.19.0 || >=24`，pnpm `11.22.0`。运行 `pnpm install --frozen-lockfile`、`pnpm check` 和 `pnpm pack`。从仓库中的运行素材构建，无需相邻仓库或美术母版。详见[架构](docs/architecture.md)和[发行检查](docs/releasing.md)。

原创代码采用 [PolyForm Noncommercial 1.0.0](LICENSE)。林翩翩原创美术、两套新增皮肤及宣传材料的适用范围分别见[美术说明](LICENSE-ASSETS.md)。保留第三方素材条款及 [MIT 代码署名](NOTICE)。

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

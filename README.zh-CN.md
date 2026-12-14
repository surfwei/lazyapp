# lazyapp

在终端界面或本地网页编辑器中离线整理 App 元数据、资源、签名凭据和商店材料。

[English](README.md)

两套编辑器共用 `<project>/.lazyapp/` 中的 JSON 配置与原始文件，不使用云服务、遥测或数据库。lazyapp 不负责构建、签名或发布 App。

## 目录

- [安装](#安装)
- [使用](#使用)
- [工作区文件](#工作区文件)
- [数据与安全](#数据与安全)
- [贡献](#贡献)
- [许可证](#许可证)

## 安装

### 依赖

- **npm 安装：** 需要 Node.js 26.4 或更新版本及 npm。npm 会自动安装 Bun，无需单独安装。
- **预构建发行版：** 下方安装命令使用 [mise](https://mise.jdx.dev/)。发行包内置 Bun 和 OpenTUI，并附带网页资源，无需另装 Bun 或 Node.js。
- **从源码运行：** 需要 [Bun](https://bun.sh/) 1.4.2 或更新版本，无需实验性 FFI 参数。
- **终端界面：** 需要交互式终端。网页编辑器和非交互式 CLI 命令不需要 TTY。

### 通过 npm 安装

```sh
npm install -g lazyapp
lazyapp --version
```

升级请运行 `npm install -g lazyapp@latest`。

### 安装发行版

```sh
mise use -g github:wei-py/lazyapp@latest
```

[GitHub Releases](https://github.com/wei-py/lazyapp/releases) 提供 macOS（arm64、x86_64）、Linux（arm64、x86_64，glibc）与 Windows（x86_64）发行包。手动解压时，请将网页资源保留在可执行文件旁。用 mise 安装的版本通过 `mise upgrade lazyapp` 更新；独立可执行文件可用 `lazyapp --update` 联网更新。

### 从源码运行

在源码目录执行 `bun install`，然后把下文示例中的 `lazyapp` 换成 `bun src/main.js`。

## 使用

### CLI

```sh
lazyapp /path/to/project                    # 仅打开 TUI
lazyapp tui /path/to/project                # 打开 TUI 并启动本地网页编辑器
lazyapp web /path/to/project --port 3210    # 仅启动网页编辑器
lazyapp --help
```

以上编辑器命令省略项目路径时使用当前目录。网页编辑器只监听 `127.0.0.1`，默认端口为 `3210`；设置 `--port 0` 可自动选择空闲端口。也可在 TUI 中按 `W` 通过默认端口启动。打开终端打印或 TUI 状态栏显示的地址即可使用。退出 TUI 会关闭由它启动的网页服务；仅启动网页时，按 `Ctrl+C` 停止服务。

以下命令无需交互式终端，可用于脚本：

| 命令 | 用途 |
| --- | --- |
| `lazyapp init <project-dir> [--name <name>]` | 无需 TUI 提示即可创建工作区，不覆盖已有工作区。 |
| `lazyapp list <project-dir> [--kind <kind>]` | 列出工作区文档，遮蔽秘密值。 |
| `lazyapp get <project-dir> <path> [<key>]` | 按工作区相对路径读取 JSON 文档，或输出字段原值；输出可能含凭据。 |
| `lazyapp validate <project-dir> <path>` | 按配置结构校验文档，以 JSON 输出结果。 |
| `lazyapp doctor <project-dir>` | 以 JSON 输出工作区检查结果；有错误或缺失项时退出码为 `1`。 |

### 配置项目

1. 用 TUI 打开项目。如果没有 `.lazyapp/app.json`，TUI 会在切换到全屏界面前询问是否创建工作区。只有输入 `y` 或 `yes` 才创建，其他回答或 EOF 不写入。仅启动网页不会初始化；请先使用 TUI 或 `lazyapp init`。
2. 在 **App** 中启用所需的平台和环境。新工作区默认不启用任何平台或环境，示例只供参考，不是生效的配置或真实凭据。可以按需添加自定义名称的环境。
3. 打开缺失的配置可编辑草稿，打开缺失的受管文件可导入原件。红色表示缺失，绿色只表示文件存在，不代表凭据有效。
4. 保存后打开 **Doctor**，检查必填项、引用与配置一致性。TUI 中在 Doctor 页签按 `r` 运行检查。Doctor 不写入数据，也不验证凭据的内容、有效性、到期日或兼容性。

### 终端快捷键

TUI 使用四个导航分组与一个共享详情编辑区，布局随终端宽度调整。仅切换焦点会保留草稿；切换编辑目标时若有未保存修改，可选择**保存、放弃或取消**。保存失败时保留草稿，取消不写盘。

| 按键 | 作用 |
| --- | --- |
| `1`–`4`、`0` | 聚焦 App／资源、平台、服务／环境／商店、文件／Doctor／到期提醒；`0` 聚焦详情编辑区。 |
| `Tab` / `Shift+Tab`、`[` / `]` | 循环切换焦点，或切换当前分组的页签。 |
| `j` / `k`、`↓` / `↑` | 移动选择。 |
| `h` / `l`、`←` / `→` | 收起或展开平台树，或在导航与详情之间切换。 |
| `Enter`、`Esc` | 打开选中项或在详情末行保存；`Esc` 取消输入或从详情返回。 |
| `a`、`e`、`s`、`y` | 新建配置、编辑字段、保存草稿或复制字段值。 |
| `f`、`D`、`/` | 打开受管文件列表、确认后删除选中项或搜索文档路径。 |
| `:`、`L`、`?`、`q` | 打开设置、切换语言、查看帮助或退出。 |

在文本输入框中，Vim 式导航键仍是普通字符。按 `?` 打开帮助后，用 `←` / `→` 或 `[` / `]` 切换**导航、操作、须知**，用方向键或翻页键滚动，按 `Esc` 或 `Enter` 关闭并恢复焦点。

在 **Settings / 设置** 中切换简体中文或英文。终端默认使用固定的 **Gruvbox Light**，不随终端明暗变化。按 `:` 打开设置，选中「主题」，用 `h` 或 `l` 在 Gruvbox、Catppuccin、Tokyo Night、Solarized 配色之间切换，也可选「自动（终端）」。保存后立即生效。偏好存放在 `$XDG_CONFIG_HOME/lazyapp/settings.json`；未设置 `XDG_CONFIG_HOME` 时使用 `~/.config/lazyapp/settings.json`。

### 网页编辑器

**总览**展示 App 信息、配置与文件数量、已启用的平台和环境，以及各分类的存在情况。统计依据磁盘上的已保存文件，不计入草稿。总览可跳转至编辑区、文件或 Doctor，不会自动运行诊断。

网页编辑器按组展示字段，保存操作保持可见。窄屏可通过「导航」打开列表。支持导入、预览、下载、替换和删除附件。界面所用的 CSS 和 JavaScript 都在本地，不依赖 CDN 或远程字体。

## 工作区文件

| 分类 | 内容 |
| --- | --- |
| App | 名称、描述、版本、已启用的平台与环境 |
| 资源 | 图标、启动图、截图、宣传图、免责函、营业执照、软著及补充材料 |
| 平台 | Android、iOS、HarmonyOS、Windows、macOS 和小程序的身份与签名配置 |
| 服务 | Apple、Google、华为、微信、地图、推送等第三方服务凭据 |
| 环境 | API、网页、CDN 地址与变量 |
| 商店 | 商店名称、文案、链接与图片 |

导入受管文件会把原件复制到 `.lazyapp/`；显式填写的外部绝对路径仍为只读引用。删除导入的原件后，已有的 `.example` 说明仍会保留。公共截图与各商店截图独立保存，并保留各自顺序。到期提醒使用手动填写并保存的日期，不从凭据文件读取；没有提醒不代表凭据已通过验证。

### HarmonyOS 材料

可选的 `material` 属于平台根配置，不属于单个签名环境。将已有的 `material/` 目录压缩成 ZIP 并保留该顶层目录，再通过文件字段导入。建议路径为 `platforms/harmony/material.zip`。新工作区只提供 `material.zip.example` 说明，不生成 ZIP。材料包可能含敏感签名数据；lazyapp 不会在导入或下载时解压或校验内容。

HarmonyOS 平台配置还支持 `foreground`（图标前景）、`background`（图标背景）、`startWindowBackground`（`#RRGGBB` 启动背景色）和 `startWindowIcon`（启动图标）。对应 uni-app 时，前两项放在 `app-harmony.distribute.icons`，后两项放在 `app-harmony.distribute.splashScreens`。lazyapp 只保存字段，不会改写 manifest。

## 数据与安全

- 凭据可能以明文存放。这里**不是加密保险箱**；请保护工作区、备份和可能包含凭据的 CLI 输出。编辑器默认遮蔽敏感输入，`get` 仍可读取原值。
- POSIX 下新建数据目录使用 `0700`，配置、凭据和临时文件使用 `0600`。工作区会创建内容为 `*` 的 `.gitignore`。
- 保存使用临时文件替换和独占写锁。TUI 与网页可同时打开，但不会允许基于过期配置或附件版本的写入。冲突后请手动重新加载。损坏的 JSON 与不支持的配置版本不会被覆盖。

## 贡献

请遵循[仓库指南](AGENTS.md)和[开发规范](docs/spec.md)。[产品说明](docs/lazyapp.md)中有数据组织示例。反馈问题时，请附上操作系统、终端或浏览器、lazyapp 版本和复现步骤，不要附带真实凭据。

| 命令 | 用途 |
| --- | --- |
| `bun run dev /path/to/project` | 从源码打开 TUI。 |
| `bun run web /path/to/project` | 从源码仅启动网页编辑器。 |
| `bun run lint` / `bun run lint:fix` | 检查或修复 lint 问题。 |
| `bun test` | 运行行为测试。 |
| `bun run build` | 构建当前平台的发行包和 `SHA256SUMS`。 |
| `bun run smoke:source` / `bun run smoke:release` | 仅在本地用真实 PTY 验证源码或解压后的发行包。 |

固定工具版本为 Bun `1.4.2` 和 OpenTUI `0.5.11`，仓库不写入依赖锁文件。发布工作流在对应平台的 runner 上构建，不执行冒烟测试；各平台的实际验证范围见开发规范。

## 许可证

`UNLICENSED` — 本项目未声明许可证。

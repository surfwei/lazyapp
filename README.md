# lazyapp

Organize app metadata, assets, signing credentials, and store materials offline in a terminal UI or local web editor.

[简体中文](README.zh-CN.md)

Both editors use the same JSON configuration and original files in `<project>/.lazyapp/`. There is no cloud service, telemetry, or database. lazyapp does not build, sign, or publish your app.

## Table of Contents

- [Install](#install)
- [Usage](#usage)
- [Workspace files](#workspace-files)
- [Data and security](#data-and-security)
- [Contributing](#contributing)
- [License](#license)

## Install

### Dependencies

- **npm:** Node.js 26.4 or newer with npm. npm installs Bun automatically; no separate Bun installation is needed.
- **Prebuilt release:** [mise](https://mise.jdx.dev/) for the installation command below. Releases bundle Bun and OpenTUI and include the web assets; no separate Bun or Node.js installation is needed.
- **Source checkout:** [Bun](https://bun.sh/) 1.4.2 or newer. No experimental FFI flags are needed.
- **Terminal UI:** An interactive terminal is required. The web editor and non-interactive CLI commands do not require a TTY.

### Install with npm

```sh
npm install -g lazyapp
lazyapp --version
```

To upgrade, run `npm install -g lazyapp@latest`.

### Install a release

```sh
mise use -g github:wei-py/lazyapp@latest
```

[GitHub Releases](https://github.com/wei-py/lazyapp/releases) provides archives for macOS (arm64 and x86_64), Linux (arm64 and x86_64, glibc), and Windows (x86_64). Keep the web assets beside the executable if you unpack an archive manually. Use `mise upgrade lazyapp` for a mise installation; `lazyapp --update` is for a standalone executable and needs a network connection.

### Run from source

From the checkout, run `bun install`, then replace `lazyapp` in the examples below with `bun src/main.js`.

## Usage

### CLI

```sh
lazyapp /path/to/project                    # TUI only
lazyapp tui /path/to/project                # TUI plus its local web editor
lazyapp web /path/to/project --port 3210    # Web editor only
lazyapp --help
```

Omit the project directory in these editor commands to use the current directory. The web editor listens only on `127.0.0.1`; the default port is `3210`, and `--port 0` chooses a free port. Press `W` in the TUI to start the editor on the default port. Open the URL printed in the terminal or shown on the TUI status line. Quitting the TUI stops the web service it started; press `Ctrl+C` to stop a web-only session.

For scripts, use these commands without an interactive terminal:

| Command | Purpose |
| --- | --- |
| `lazyapp init <project-dir> [--name <name>]` | Create a workspace without the TUI prompt; refuses to overwrite an existing workspace. |
| `lazyapp list <project-dir> [--kind <kind>]` | List workspace documents with secrets redacted. |
| `lazyapp get <project-dir> <path> [<key>]` | Read a workspace-relative document as JSON or print a raw field value. Output can contain secrets. |
| `lazyapp validate <project-dir> <path>` | Check a document against its schema and report the result as JSON. |
| `lazyapp doctor <project-dir>` | Report workspace checks as JSON; exits with status `1` if a check reports an error or missing item. |

### Set up a project

1. Open the TUI for the project. If `.lazyapp/app.json` is absent, the TUI asks whether to create a workspace before switching to the full-screen interface. Only `y` or `yes` creates it; any other answer or EOF writes nothing. Web-only mode never initializes a workspace; use the TUI or `lazyapp init` first.
2. In **App**, enable the platforms and environments you need. The new workspace starts with none enabled. Examples for platforms and environments are guides, not active configuration or real credentials. Add environments with names that fit your project.
3. Open a missing configuration to edit a draft, or open a missing managed file to import an original. Red means missing; green means a file exists, not that a credential is valid.
4. Save your edits, then open **Doctor** to check required fields, references, and configuration consistency. In the TUI, press `r` from the Doctor tab to run the checks. Doctor is read-only and does not verify credential contents, validity, expiry, or compatibility.

### Terminal controls

The TUI has four navigation groups and one shared detail editor; it adapts the layout to the terminal width. Changing focus preserves your draft. Switching editing targets with unsaved changes offers **Save / Discard / Cancel**; failed saves keep the draft and cancellation does not write it.

| Keys | Action |
| --- | --- |
| `1`–`4`, `0` | Focus App/assets, platforms, services/environments/store, files/Doctor/expiry reminders, or the detail editor (`0`). |
| `Tab` / `Shift+Tab`, `[` / `]` | Cycle focus or switch tabs in the focused group. |
| `j` / `k`, `↓` / `↑` | Move the selection. |
| `h` / `l`, `←` / `→` | Collapse/expand platform trees or move between navigation and detail. |
| `Enter`, `Esc` | Open the selection or save on the final row; cancel input or return from detail with `Esc`. |
| `a`, `e`, `s`, `y` | Create a configuration, edit a field, save a draft, or copy a field value. |
| `f`, `D`, `/` | Open managed files, delete the selected item with confirmation, or search document paths. |
| `:`, `L`, `?`, `q` | Open settings, switch language, show help, or quit. |

Vim-style keys remain ordinary characters in text inputs. In `?` help, use `←` / `→` or `[` / `]` to switch among **Navigation**, **Actions**, and **Notes**; scroll with the arrow or page keys and press `Esc` or `Enter` to close and restore focus.

Switch between English and 简体中文 in **Settings / 设置**. The default terminal theme is **Gruvbox Light**, regardless of terminal mode. In settings (`:`), select **Theme** and use `h` or `l` to cycle among the Gruvbox, Catppuccin, Tokyo Night, and Solarized palettes or choose **Auto (terminal)**. Changes take effect after saving. Preferences live in `$XDG_CONFIG_HOME/lazyapp/settings.json`, or `~/.config/lazyapp/settings.json` when `XDG_CONFIG_HOME` is unset.

### Web editor

**Overview** shows App metadata, configuration and file counts, enabled platforms and environments, and what is present in each category. These counts reflect saved files, not drafts. Overview links to the editor, files, and Doctor without automatically running any diagnostics.

The web editor groups fields in a shared editing area and keeps save actions visible. On narrow screens, use **Navigation** to open the workspace list. Import, preview, download, replace, or delete attachments from the editor. The interface uses local CSS and JavaScript without a CDN or remote fonts.

## Workspace files

| Area | Contents |
| --- | --- |
| App | Name, description, version, and enabled platforms and environments |
| Assets | Icon, splash image, screenshots, promo image, waiver, business license, copyright documents and supplements |
| Platforms | Identity and signing configuration for Android, iOS, HarmonyOS, Windows, macOS, and mini-programs |
| Services | Third-party credentials for providers such as Apple, Google, Huawei, WeChat, maps, and push services |
| Environments | API, web, and CDN endpoints and variables |
| Store | Listing names, copy, links, and images |

Managed imports copy originals into `.lazyapp/`; explicit absolute references stay external and read-only. Deleting an imported file leaves its `.example` instructions, if present. Common and store-specific screenshots are kept separately and retain their order. Optional expiry reminders use dates you enter and save, not dates read from the credential files. No reminder does not mean a credential was verified.

### HarmonyOS materials

The optional `material` field belongs to the platform, not a signing environment. ZIP your existing `material/` directory with that directory at the archive root, then import it through the field. The suggested path is `platforms/harmony/material.zip`. New workspaces contain `material.zip.example` instructions, not a ZIP file. The archive can contain sensitive signing material; lazyapp does not unpack or validate it during import or download.

HarmonyOS platform settings also support `foreground`, `background`, `startWindowBackground` (`#RRGGBB`), and `startWindowIcon`. For uni-app, the first two map to `app-harmony.distribute.icons` and the last two to `app-harmony.distribute.splashScreens`. lazyapp stores these values; it does not rewrite your manifest.

## Data and security

- Secrets may be stored in plaintext. This is **not an encrypted vault**; protect workspace files, backups, and any CLI output that contains credentials. The editors mask sensitive input by default; `get` can expose it.
- New POSIX data directories use `0700`; configuration, credential, and temporary files use `0600`. The workspace gets a `.gitignore` containing `*`.
- Saves use temporary-file replacement and an exclusive write lock. The TUI and web editor can stay open together, but a save based on an outdated config or attachment revision is rejected. Reload explicitly after a conflict. Corrupt JSON and unsupported schema versions are not overwritten.

## Contributing

Follow the [repository guidelines](AGENTS.md) and [development spec](docs/spec.md). The [product notes](docs/lazyapp.md) include examples of how the data is organized. When reporting a problem, include the OS, terminal or browser, lazyapp version, and reproduction steps without real credentials.

| Command | Purpose |
| --- | --- |
| `bun run dev /path/to/project` | Open the TUI from source. |
| `bun run web /path/to/project` | Open the web-only editor from source. |
| `bun run lint` / `bun run lint:fix` | Check or fix lint issues. |
| `bun test` | Run behavioral tests. |
| `bun run build` | Build the current platform's release archive and `SHA256SUMS`. |
| `bun run smoke:source` / `bun run smoke:release` | Exercise the source runtime or extracted release in a real PTY, locally only. |

The pinned toolchain is Bun `1.4.2` and OpenTUI `0.5.11`. The repository does not write a lockfile. Release workflows build on matching runners and do not run smoke tests; see the development spec for platform verification limits.

## License

`UNLICENSED` — this project does not declare a license.

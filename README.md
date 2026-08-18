# deepseek-harness-shortcut

<p align="center">
  <img src="assets/icon.png" alt="DeepSeek Harness shortcut icon" width="128">
</p>

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) plugin that creates a **desktop shortcut to start or open your local DSH web UI with one click** (Windows).

The shortcut icon: [assets/icon.png](assets/icon.png) · [assets/icon.ico](assets/icon.ico)

Double-clicking the shortcut:

- if the DSH service is **already running** → opens the browser directly;
- if it is **not running** → starts it (`npx --yes @deepseek-ai/dsh web` by default), waits until port 3080 answers, then opens the browser.

## Features

- ✅ One command: `/desktop-shortcut`
- ✅ Smart launcher script (start-vs-open, wait-for-ready, up to 30s)
- ✅ Customizable: shortcut name, URL, port, icon, working directory, start command
- ✅ Zero runtime dependencies (Node ≥ 18 built-ins only)
- ✅ Ships as a DSH **bundle**: installing the package auto-activates it in the profile

## Install

### From GitHub

```sh
dsh plugin --profile web add github:Ho11ow8/deepseek-harness-shortcut
```

### From a local checkout

```sh
dsh plugin --profile web add file:D:\DeepseekHarness\deepseek-harness-shortcut
```

Then restart `dsh web`. In the chat, run:

```
/desktop-shortcut
```

A `start-dsh.bat` launcher is written to your workspace and a `DeepSeek Harness.lnk` shortcut appears on your desktop.

> Bundle activation is automatic: `dsh plugin` appends any dependency that declares `dsh.bundle` to the profile's `dsh.profile.bundles` layer stack. (See `dsh --help` / `dsh plugin --help`.)

## Configuration

Override any key through a later patch row in the profile's `cordis.patch.yml`:

```yaml
- id: desktop-shortcut
  config:
    shortcutName: My Harness
    url: 'http://127.0.0.1:8080'
    port: 8080
    iconPath: 'C:\icons\my.ico'
    launcherDir: 'D:\launchers'
    workdir: 'D:\DeepseekHarness'
    command: 'npx --yes @deepseek-ai/dsh web'
    waitSeconds: 45
```

| Key | Default | Meaning |
|---|---|---|
| `shortcutName` | `DeepSeek Harness` | Shortcut file name (no extension) |
| `url` | `http://127.0.0.1:3080` | URL the launcher opens |
| `port` | `3080` | Port probed to decide start-vs-open |
| `iconPath` | `""` | `.ico`/`.exe`/`.dll` icon for the shortcut (falls back to first `.ico`/`.png` in `launcherDir`) |
| `launcherDir` | workspace | Directory for the generated `start-dsh.bat` |
| `workdir` | launcher dir | Working directory used by the launcher |
| `command` | `npx --yes @deepseek-ai/dsh web` | Command that starts the service |
| `waitSeconds` | `30` | Max seconds to wait for the service |

## Development

```sh
# pack (dry-run publish artifact)
npm pack

# or install from a local checkout into the web profile
dsh plugin --profile web add file:./deepseek-harness-shortcut
```

## Publish

### To GitHub

```sh
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin https://github.com/Ho11ow8/deepseek-harness-shortcut.git
git push -u origin main
```

Then anyone can install with:

```sh
dsh plugin --profile web add github:Ho11ow8/deepseek-harness-shortcut
```

> Tip: tag releases with `git tag v0.1.0 && git push --tags` so users can pin versions.

## License

MIT

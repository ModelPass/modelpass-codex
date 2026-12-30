<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass for Codex">
</p>

<p align="center">
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-codex/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-codex/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass for Codex

**Light and dark themes for Codex Desktop.** Import a single line for native colors. Enable the optional runtime for long-paste cards, typing adjustments and scroll handling.

Press `Alt + Shift + M` in enhanced mode to check context, sample the window frame rate or open the built-in usage control.

[**Download ZIP**](https://github.com/ModelPass/modelpass-codex/archive/refs/heads/main.zip)　·　[Quick start](#quick-start)　·　[Light theme](theme/light.txt)　·　[Dark theme](theme/dark.txt)

<p align="center">
  <img src="docs/compare.png" alt="The same sample conversation in light and dark modes, with colors from the theme palette." width="100%">
  <br><sub>The same sample conversation in light and dark modes, with colors from the theme palette.</sub>
</p>

## Quick start

### Import a native color theme

1. Open Codex settings, go to Appearance and export your current theme for recovery.
2. Copy the entire line from [light.txt](theme/light.txt) or [dark.txt](theme/dark.txt) and import it into the matching mode.
3. Switch between appearances. To revert, import the original theme you saved.

The native theme requires neither Node.js nor a debugging port. To preview and copy a palette locally, extract the ZIP and open [preview.html](preview.html). See [Codex settings](https://developers.openai.com/codex/app/settings/).

### Try enhanced mode offline

Open [tests/window.html](tests/window.html), click **载入增强版** and press `Alt + Shift + M`. This lab uses simulated data and requires no sign-in.

![Window overview in the local lab with simulated values](docs/panel.png)

| Feature | Try it |
| --- | --- |
| Paste cards | Paste several paragraphs into the sample input, then remove the attachment card. |
| Usage and context | Open the official usage control from the overview. Numbers depend on information exposed by the Codex sidebar. |
| Reading and motion | Toggle reading mode or reduce motion. Sample the frame rate over two seconds. |

Native import changes the palette. The overview and editor adjustments require enhanced mode. The preload hook starts with a reload after the launcher has recognized a workspace.

## Run in Codex

> **Compatibility**　Version 0.2.0 has passed mount, refresh and cleanup tests in isolated Electron fixtures. Signed-in workspaces, live account quotas and long conversations remain unverified. Message counts cover only the user messages currently rendered in the page.

Use Node.js 22.14 or later. Save your work, quit Codex completely including the system tray, and exit other theme tools. The launchers open a random loopback debugging port. Local processes could use it to read or control the app. Only run the code on a trusted computer. Never forward the port.

| Mode | Windows | From the project root |
| --- | --- | --- |
| Theme and JS | `Launch.cmd` | `npm start` |
| Temporary CSS only | `Lightweight.cmd` | `npm run start:lite` |
| Mount, check, remove | `Verify.cmd` | `node scripts/session.mjs --launch --full --verify` |
| Check install path | Use the command on the right | `node scripts/session.mjs` |

Confirm with `y` in an interactive terminal. Full mode runs local JavaScript that changes styles, input handling, paste behavior and page events. It leaves `app.asar` intact and does not force the client to quit.

**Restore the client**　Save drafts and in-memory attachments before pressing `Ctrl + C` to request cleanup. Quit the app completely to close the debugging port. If typing or pasting behaves unexpectedly, restart from the original icon or use CSS-only mode. Revert the native palette separately.

<details>
<summary>Verification and troubleshooting</summary>

- The self-check stops at the login screen. Regular launches wait up to 45 seconds. Changes to the install path or the app UI can prevent recognition.
- `local-verification.json` records workspace recognition, CSS, core, panel, performance module, status frames and cleanup results. It contains no conversation text or quota values. The check cannot establish a performance gain.
- Check that the app itself provides usage data. Percentages on the lab page are examples.

</details>

<details>
<summary>Local installation, updates and rollback</summary>

You can launch directly from an extracted copy. For an optional user installation, run the commands below in the source directory. Upgrade from a fresh copy. Append `--home <existing-test-folder>` for an isolated trial.

| Command | Result |
| --- | --- |
| `npm run install-theme` | Install to `~/.modelpass/modelpass-codex` and leave existing installations intact. |
| `npm run update-theme` | Verify a new build, back up the previous version and switch. |
| `node scripts/manage.mjs undo` | Restore the previous version. |
| `npm run uninstall-theme` | Move the installation to a backup. |

</details>

## Customize and test

Explore the [palette](src/palette.json), [host selectors](src/host.css), [enhanced styles](src/pass.css), [panel](src/panel.js) and [module manifest](src/engine/manifest.json). Run `npm run build` and `npm run check` after editing. Save drafts before reloading. The integrity manifest detects build differences but cannot verify publisher identity.

`npm run bench` runs the fixture or prints its path. With Playwright Core and Chrome or Edge available, `npm run bench -- --compare` toggles `05-perf-engines.js` across four pairs of runs with the same CSS. Each run warms up five times and samples 30 layouts. These results describe the sample page only.

## License and credits

ModelPass develops and maintains this project under the [Apache License 2.0](LICENSE). See [CHANGES.md](CHANGES.md) for modifications and incorporated material, and [NOTICE](NOTICE) for copyright notices.

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-ui">ModelPass UI</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-antigravity">ModelPass for Antigravity</a>
</p>

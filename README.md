# Tempo — Video Speed Controller

**Your playback speed, remembered.** A lightweight extension for Microsoft Edge and Google Chrome that reapplies your preferred speed whenever a video starts, resumes, or changes.

[![CI](https://github.com/halilozel1903/tempo-video-speed-controller/actions/workflows/ci.yml/badge.svg)](https://github.com/halilozel1903/tempo-video-speed-controller/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/halilozel1903/tempo-video-speed-controller)](https://github.com/halilozel1903/tempo-video-speed-controller/releases/latest)
[![JitPack](https://jitpack.io/v/halilozel1903/tempo-video-speed-controller.svg)](https://jitpack.io/#halilozel1903/tempo-video-speed-controller)

[Türkçe](README.tr.md) · [Installation](#installation) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)

<p align="center">
  <img src="docs/images/tempo-popup.png" alt="Tempo control panel showing a 2× playback speed, speed presets, speed lock, and pitch preservation" width="364">
</p>

Tempo runs locally, requires no account, and has no runtime dependencies. The panel is in English and Turkish and follows the language of the browser.

## Features

- **Persistent playback speed:** choose a speed between **0.25× and 4×**, with **1.5×** as the default. Your preference is shared across tabs and survives browser restarts.
- **Automatic reapplication:** restores the selected speed on playback, media loading, and seeking events.
- **Speed lock:** reapplies your preference when a website resets the video's speed.
- **Dynamic player support:** discovers videos inserted or replaced during navigation, including matching iframe documents and open shadow roots.
- **Pitch preservation:** keeps voices at their natural pitch when supported by the player.
- **Quick controls:** adjust speed with the slider, presets, increment buttons, or keyboard shortcuts.
- **Reversible control:** disabling Tempo restores the speed and pitch settings captured before Tempo took control of each video.

## Installation

Tempo is installed locally as an unpacked extension. It is not currently distributed through the extension stores.

1. [Download the extension ZIP from the latest release](https://github.com/halilozel1903/tempo-video-speed-controller/releases/latest), or clone this repository:

   ```sh
   git clone https://github.com/halilozel1903/tempo-video-speed-controller.git
   ```

2. Extract the ZIP to a permanent folder if you downloaded it.
3. Open `edge://extensions` in Microsoft Edge, or `chrome://extensions` in Google Chrome.
4. Enable **Developer mode**, then select **Load unpacked**.
5. For the release ZIP, select the extracted `tempo` folder containing `manifest.json`. For a clone, select the repository folder.
6. Refresh any video tabs that were already open. Pin **Tempo** from the extensions menu for quick access.

No Node.js installation or build step is required to use the extension. Keep the loaded folder in place; moving or deleting it will prevent the browser from loading the extension.

For further details, see Microsoft's [local extension installation guide](https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading).

## Usage

Open Tempo from the toolbar and select your preferred speed. Changes apply to videos on accessible pages across all tabs.

| Control | Behavior |
| --- | --- |
| Power switch | Enable or disable speed control. |
| Slider and presets | Select a speed from 0.25× to 4×. |
| − / + buttons | Decrease or increase speed by 0.1. |
| **Keep the speed** | Restore the selected speed when a website changes it. |
| **Natural sound** | Preserve the original audio pitch where supported. |

Speed lock and pitch preservation are enabled by default. When speed lock is off, changes made through a website's player remain in effect until the next playback or media lifecycle event.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt` + `Shift` + `↑` | Increase speed by 0.1. |
| `Alt` + `Shift` + `↓` | Decrease speed by 0.1. |
| `Alt` + `Shift` + `0` | Reset speed to 1×. |

On macOS, use **Option (⌥)** for `Alt`. Shortcuts are ignored in text inputs and editable fields. Choosing a speed with a shortcut also enables speed control.

## Privacy and permissions

Tempo does not collect browsing history, send analytics, or make application network requests. Preferences remain on your device in `chrome.storage.local`; they are not synchronized through an external service.

The only extension API permission is **`storage`**. Content scripts run on HTTP, HTTPS, and permitted file URLs, including matching frames, to discover and control video elements. The browser may describe this as access to website data. You can restrict site access in the extension's settings.

Tempo changes HTML5 `<video>` elements. It does not control standalone `<audio>` elements.

## Compatibility and limitations

Tempo targets standard HTML5 video players in Microsoft Edge and Google Chrome (version 110 or newer) using Manifest V3. Automated playback checks run in the actual Edge browser, rather than a simulated media player.

- The browsers block extensions on internal pages such as `edge://` and `chrome://`, and on protected extension-store pages.
- Local file playback requires **Allow access to file URLs** in Tempo's extension settings.
- Embedded videos require access to their frame origins. Restricting site permissions can prevent these frames from being controlled.
- Closed shadow roots, canvas-based players, and players that reject or continually override playback rates may not be supported.
- Playback rates are subject to the media player's capabilities. Compatibility with every third-party streaming service is not guaranteed.

If a video is not affected, refresh the tab, verify site access, and check whether its player uses a standard video element.

## Development

### Requirements

- Node.js **22 or newer**
- Python **3.9 or newer** for packaging and icon generation
- Microsoft Edge installed in its default location for browser tests, or the path of another Chromium browser in `TEMPO_BROWSER`

```sh
npm ci
npm test
npm run package
```

The test suite includes **13 integration tests in a real browser**, **4 startup regression tests**, **3 tests of the translations**, and a **distribution test**. CI runs all of them in Microsoft Edge for every pull request. It covers repeated playback, website speed resets, media source changes, dynamic videos, cross-origin frames, open shadow roots, disabling and restoring controls, keyboard shortcuts, rapid settings changes, persistence across browser restarts, package contents, and reproducible archives.

Tests create a separate temporary browser profile and remove it afterward. They do not use your personal browser profile. The small generated WebM fixture is included in the repository, so FFmpeg is not needed to run the tests.

Packaging produces:

| Output | Purpose |
| --- | --- |
| `dist/tempo/` | A clean directory ready for **Load unpacked**. |
| `dist/tempo-edge-1.1.0.zip` | A distributable archive containing the extension, documentation, and license. |
| `dist/tempo-edge-1.1.0.zip.sha256` | SHA-256 checksum for verifying the archive. |

To regenerate the extension icons without third-party libraries, run `python3 scripts/icons.py`.

### JitPack distribution

[Open the project on JitPack](https://jitpack.io/#halilozel1903/tempo-video-speed-controller).

JitPack runs the custom build in `jitpack.yml` to package the extension and publish it as a **ZIP artifact**. This is an optional download channel; the extension is installed using **Load unpacked** in Edge. The build uses Python and Maven and does not require Node.js or the browser test dependencies.

Artifacts use the coordinates `com.github.halilozel1903:tempo-video-speed-controller:<tag>` with type `zip`. For example, the v1.1.0 artifact URL is:

```text
https://jitpack.io/com/github/halilozel1903/tempo-video-speed-controller/v1.1.0/tempo-video-speed-controller-v1.1.0.zip
```

The status badge links to JitPack's build history. Build logs and availability are managed by JitPack; the [GitHub release](https://github.com/halilozel1903/tempo-video-speed-controller/releases/latest) provides a separate download.

### Adding a language

Copy `_locales/en/messages.json` to a folder with the [language code](https://developer.chrome.com/docs/extensions/reference/api/i18n#locales), translate the messages, and add the file to `scripts/package.py`.

### Project structure

```text
manifest.json       Extension configuration
content.js          Video discovery, playback enforcement, and shortcuts
settings.js         Shared defaults and preference validation
popup.*             Control panel markup, styling, and behavior
_locales/           Texts of the panel in English and Turkish
icons/              Extension toolbar and listing icons
scripts/            Packaging and icon generation
tests/              Browser integration tests and startup regression tests
```

## Contributing

Bug reports, accessibility improvements, translations, and focused pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and reporting guidelines.

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Halil Özel.

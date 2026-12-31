# York Hub

A Chrome extension that keeps your York University links in one popup, sorted by course and semester. Star the ones you use every day and open them all with one click.

![York Hub popup in light and dark mode, showing shortcuts grouped by course](docs/screenshot.png)

## Features

- **Course folders:** group shortcuts by course or topic, and open a whole folder at once.
- **Semesters:** switch terms to see only the links you need. Shortcuts saved under "All semesters" show up in every term.
- **Daily tabs:** star your regulars and open them together.
- **Search:** filter by shortcut name, folder or URL.
- **Manage mode:** edit, reorder or remove shortcuts.
- **Your name:** click the greeting to set or change it.
- **Light and dark themes:** your choice is remembered.

It starts with links to eClass, York Libraries and the York University homepage.

## Install

York Hub needs Chrome 117 or later. There is nothing to build.

1. Download the code:
   ```sh
   git clone https://github.com/sanaf29/YorkU-Ext.git
   ```
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `YorkU-Ext` folder.
4. Pin York Hub from the extensions menu to keep it in your toolbar.

## Usage

Click the toolbar icon, or press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd> on Mac). If the keys do nothing, set them at `chrome://extensions/shortcuts`.

To save a link, click **Add** and fill in its name, address, folder and semester. Typing a new folder or semester name creates it.

Use a page's permanent `https://` address. York Hub rejects URLs that contain a username, password or common login token, so a sign-in link won't be saved by mistake.

## Privacy

Your name, shortcuts and settings are stored in your browser with `chrome.storage.local`. York Hub has no server or analytics, and `storage` is the only permission it asks for.

## Customize

- **Default semester:** change `current` at the top of `model.js`.
- **Colours:** edit the variables at the top of `style.css`.

## Project structure

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension settings, permission and keyboard shortcut |
| `index.html` | Popup layout |
| `style.css` | Light and dark themes |
| `model.js` | URL checks and shortcut filtering |
| `app.js` | Rendering, storage and opening tabs |

Built with plain HTML, CSS and JavaScript, with no dependencies.

## License

[MIT](LICENSE)

---

York Hub is an unofficial student project and is not affiliated with York University.

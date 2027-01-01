<img width="1344" height="756" alt="doc" src="https://github.com/user-attachments/assets/f01b3a64-25a9-4fc1-88ba-ae209bb21429" />

# Overlay Nuker & Link Scanner

A lightweight **Tampermonkey userscript** and **browser extension** (Manifest V3) that auto-detects and removes "Follow on X" / social-gate overlays, restores scrolling and clicks, and scans the DOM and same-origin JS bundles for exposed download links.

## Example
Removes social-lock modals like this **"Follow on X" + "Paste the link to my post"** overlay:

![Example of bypassed follow-gate overlay](./example.png)

## Features
* **Auto-Detection:** Uses a debounced `MutationObserver` to catch static and dynamically injected modals matching common follow-gate phrases (e.g., *"Follow on X"*, *"Paste the link"*, *"Follow to unlock"*).
* **Overlay & Lock Removal:** Deletes high z-index full-screen overlays, clears `inert` and `aria-hidden="true"` locks, removes invisible click-blocking layers, and restores `overflow` and `pointer-events`.
* **Link Scanner:** Scans the page HTML and same-origin `<script>` bundles for common archive and file-hosting URLs (`.zip`, `.rar`, `.7z`, GitHub, Google Drive, Mega, Dropbox, MediaFire, Notion, Gumroad).
* **Manual Controls:** Trigger a full nuke + link scan anytime via the extension popup, Tampermonkey menu, or keyboard shortcut (`Alt + Shift + U` on userscript).

---

## Option 1: Install via Tampermonkey (Userscript)
1. Install the [Tampermonkey](https://www.tampermonkey.net/) browser extension (Chrome, Edge, Firefox, Brave, etc.).
2. Click the raw install link below:
   **[Install `bypass.js`](https://raw.githubusercontent.com/fumoexe/x-follow-gate-bypass/main/bypass.js)**
3. Tampermonkey will open an installation tab — click **Install**.

*(Manual option: Create a new script in Tampermonkey, copy the contents of `bypass.js`, and press `Ctrl + S` / `Cmd + S` to save.)*

---

## Option 2: Install as a Browser Extension (No Tampermonkey Needed)
Works on Chrome, Edge, Brave, and other Chromium browsers.

1. Download this repository (**Code** → **Download ZIP**) and extract it.
2. Open your browser's extensions page:
   * Chrome: `chrome://extensions`
   * Edge: `edge://extensions`
   * Brave: `brave://extensions`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `extension/` folder.
5. Pin **Overlay Nuker & Link Scanner** to your toolbar for one-click access.

---

## Usage
* **Automatic:** Visit a page with a social-gate popup. Both the userscript and extension check for matching phrases on load and whenever the DOM updates, then remove the overlay automatically.
* **Manual Trigger:**
  * **Extension:** Click the **Overlay Nuker** toolbar icon → **Nuke Overlays & Scan Links**. Any found links appear directly inside the popup.
  * **Tampermonkey:** Press **`Alt + Shift + U`**, or click the **Tampermonkey icon** → **Nuke Overlays & Scan Links**. Open DevTools (**`F12`** → **Console**) to view found URLs.

## Customization
You can add more phrases to `TRIGGER_PHRASES` inside `bypass.js` or `extension/content.js` to detect additional popups:

```javascript
const TRIGGER_PHRASES = [
  "follow on x",
  "follow to unlock",
  "follow us",
  "paste the link",
  "steal the game",
  "unlock link",
  "subscribe to unlock",
];

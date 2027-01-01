<img width="1344" height="756" alt="image" src="https://github.com/user-attachments/assets/a5e8e919-3851-4cf2-9596-5a1bd541200e" />



# Overlay Nuker & Link Scanner

A lightweight Tampermonkey userscript that auto-detects and removes "Follow on X" / social-gate overlays, restores scrolling and clicks, and scans the DOM and same-origin JS bundles for exposed download links.

## Features
* **Auto-Detection:** Uses a debounced `MutationObserver` to catch static and dynamically injected modals matching common follow-gate phrases (e.g., *"Follow on X"*, *"Paste the link"*, *"Follow to unlock"*).
* **Overlay & Lock Removal:** Deletes high z-index full-screen overlays, clears `inert` and `aria-hidden="true"` locks, removes invisible click-blocking layers, and restores `overflow` and `pointer-events`.
* **Link Scanner:** Scans the page HTML and same-origin `<script>` bundles for common archive and file-hosting URLs (`.zip`, `.rar`, `.7z`, GitHub, Google Drive, Mega, Dropbox, MediaFire, Notion, Gumroad).
* **Manual Controls:** Trigger a full nuke + link scan anytime via the Tampermonkey menu or keyboard shortcut (`Alt + Shift + U`).

## Installation (Tampermonkey)
1. Install the [Tampermonkey](https://www.tampermonkey.net/) browser extension (Chrome, Edge, Firefox, Brave, etc.).
2. Click the raw install link below:
   **[Install `overlay-nuker.user.js`](https://raw.githubusercontent.com/fumoexe/overlay-nuker/main/overlay-nuker.user.js)**
3. Tampermonkey will open an installation tab — click **Install**.

*(Manual option: Create a new script in Tampermonkey, copy the contents of `overlay-nuker.user.js`, and press `Ctrl + S` / `Cmd + S` to save.)*

## Usage
* **Automatic:** Visit a supported page with a social-gate popup. The script checks for matching phrases on load and whenever the DOM updates, then removes the overlay automatically.
* **Manual Trigger:**
  * Press **`Alt + Shift + U`**, or
  * Click the **Tampermonkey extension icon** → **Nuke Overlays & Scan Links**.
* **Viewing Found Links:** Open DevTools (**`F12`** → **Console**) to see removed overlay counts and any discovered download URLs printed in the console.

## Customization
You can add more phrases to `TRIGGER_PHRASES` inside `overlay-nuker.user.js` to detect additional popups:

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


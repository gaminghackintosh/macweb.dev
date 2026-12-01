# Screenshot assets

Drop PNG files with the exact names below into this folder. The README already contains the matching placeholders, so no markdown edits are required.

## Rules

- Format: **PNG**, no alpha channel, no spaces in filenames.
- **Gallery cards must be perfect squares: 1200×1200 px (1:1).** Retina/2× versions at 2400×2400 are fine.
- **Hero image stays wide: 1600×900 px.**
- Capture only the app viewport. Do not include the browser chrome, tabs, or address bar.
- Keep system UI labels in English (`Finder`, `System Settings`, `Classic Mode`, etc.).
- Use the active modern theme for modern shots and the dedicated `/classic/` route for Classic shots.
- Binary placeholder files are not needed. Just add the real screenshots.

> Your attached screenshot is 1396×1106 — that is not square. For the README gallery, resize the browser viewport to 1200×1200 before capturing, or crop the final PNG to exactly 1200×1200.

---

## Required screenshots

| Filename | Size | What to capture | Where it appears in `README.md` |
| :--- | :--- | :--- | :--- |
| `preview-hero.png` | 1600×900 | Wide modern desktop hero: menu bar, Dock, Finder, 2–3 open windows, dark theme, no boot screen. | Top hero block, already wired as `<img src="assets/img/preview-hero.png" ... width="100%" />`. |
| `desktop-finder.png` | **1200×1200** | Modern desktop with Finder, Dock magnification, and the window manager visible. | First gallery cell. |
| `settings-network.png` | **1200×1200** | System Settings with Wi‑Fi open or the first eight sections visible: Wi‑Fi, Bluetooth, Network, VPN, Notifications, Sound, Focus, Screen Time. The new sidebar PNG icons should be visible. | Second gallery cell. |
| `terminal-neofetch.png` | **1200×1200** | Terminal showing readable `neofetch` output, ASCII art, and a `git log` or `figlet` line. | Third gallery cell. |
| `version-switcher.png` | **1200×1200** | Open `Version` menu with React 19, Svelte 5, and the nested `Classic Mode` item with the `7` badge. Best captured over the modern desktop. | Fourth gallery cell. |
| `classic-desktop.png` | **1200×1200** | `/classic/` route: System 7 menu bar, pinstripe desktop, Macintosh HD icon, Finder window, Dock, and visible clock. | Fifth gallery cell. |
| `classic-apps.png` | **1200×1200** | Same `/classic/` route with all four windows open: Finder, Calculator, Notes, and Settings. Show a calculator result, a note, and a selected desktop pattern. | Sixth gallery cell. |

---

## Optional screenshots

| Filename | Size | What to capture | Suggested placement |
| :--- | :--- | :--- | :--- |
| `finder-tabs.png` | **1200×1200** | Finder with tabs, preview pane, and a context menu open. | New gallery row or the Finder row in System Capabilities. |
| `music-player.png` | **1200×1200** | Music with tracklist, progress bar, and glass panel. | New gallery row or next to the Music row in System Capabilities. |
| `theme-light.png` / `theme-dark.png` | **1200×1200** | Same desktop in Light and Dark themes. | Themes row or a dedicated gallery row. |
| `classic-version-switcher.png` | **1200×1200** | Open `Version` menu from inside `/classic/`: Classic Mode checked, Svelte 5 not current. | Next to `version-switcher.png` if both states are useful. |

---

## Ready-to-paste snippets

### Hero

```html
<img src="assets/img/preview-hero.png" alt="macweb.dev preview" width="100%" />
```

### Gallery cell

```html
<td width="50%">
  <img src="assets/img/FILENAME.png" alt="Short description" width="600" height="600" />
  <p align="center"><sub><b>Title</b> — short caption</sub></p>
</td>
```

The source PNG must be 1:1; `width="600" height="600"` only guarantees the rendered square.

### Gallery row

```html
<tr>
  <td width="50%"><!-- left file --></td>
  <td width="50%"><!-- right file --></td>
</tr>
```

---

## Checklist

- [ ] All seven required PNG files are in `assets/img/`.
- [ ] Filenames match the table above exactly.
- [ ] Every gallery PNG is 1200×1200 or 2400×2400.
- [ ] The hero PNG is 1600×900.
- [ ] No browser UI is visible in the captures.
- [ ] Text is readable and not clipped.
- [ ] Modern screenshots use the modern build.
- [ ] Classic screenshots use `/classic/` and the dedicated `/favicons-classic/` icon set.

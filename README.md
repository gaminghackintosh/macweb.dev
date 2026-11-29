<div align="center">

<img src="assets/img/preview.png" alt="macweb.dev preview" width="100%" />

# macweb.dev

**macOS, rebuilt for the modern web.**

*No virtualization. No installation. No Apple hardware required — just open a tab and boot into macOS.*

<br />

[![Live Demo — Svelte 5](https://img.shields.io/badge/▶_Launch_macweb.dev_(Svelte_5)-007AFF?style=for-the-badge&logo=apple&logoColor=white)](https://gaminghackintosh.github.io/macweb.dev/)
[![Live Demo — GitLab](https://img.shields.io/badge/GitLab_Mirror-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white)](https://marivessence.gitlab.io/macweb.dev/)
[![Archived React 19](https://img.shields.io/badge/React_19_Archive-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://gaminghackintosh.github.io/macweb.dev/react/)

<br />

[![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?style=flat-square&logo=svelte&logoColor=white)](https://svelte.dev)
[![SvelteKit 2](https://img.shields.io/badge/SvelteKit-2-FF3E00?style=flat-square&logo=svelte&logoColor=white)](https://kit.svelte.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React 19](https://img.shields.io/badge/React-19_(Archive)-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)](https://sass-lang.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-34C759?style=flat-square)](LICENSE)

</div>

---

## Why macweb.dev?

**macweb.dev** is a browser-native recreation of the macOS desktop experience. Rather than static mockups, it reproduces the **physics, window management, and system workflows** that make macOS feel responsive and alive.

- **True Desktop Shell** — Z-ordered draggable & resizable windows, spring-physics Dock magnification, live Menu Bar, custom cursors, and Light/Dark themes.
- **9 Built-in Apps** — Finder (tabs, preview pane, context menus), Terminal (real GitHub commit history & ASCII art), Apple Music player with waveform rendering, System Settings (Wi-Fi, Bluetooth, Network, Display), Notes, Calendar, Calculator, Launchpad, and Safari.
- **Dual-Engine Architecture** — Actively developed on **Svelte 5 (Runes)** with a built-in runtime switcher to compare against the archived **React 19** implementation.

<table>
  <tr>
    <td width="50%">
      <img src="assets/img/desktop.png" alt="Desktop Environment" />
      <p align="center"><sub><b>Desktop, Dock & Finder</b> — Spring magnification, glassmorphism, and multi-tab file navigation</sub></p>
    </td>
    <td width="50%">
      <img src="assets/img/Terminal.png" alt="Terminal Emulator" />
      <p align="center"><sub><b>Interactive Terminal</b> — Real-time <code>git log</code> via GitHub API, <code>neofetch</code>, and <code>figlet</code></sub></p>
    </td>
  </tr>
</table>

---

## Live Environments

Both implementations are compiled into a single static bundle and accessible via the in-app version switcher:

| Implementation | Status | GitHub Pages | GitLab Pages |
| :--- | :--- | :--- | :--- |
| **Svelte 5 + SvelteKit** | `Active` | [gaminghackintosh.github.io/macweb.dev](https://gaminghackintosh.github.io/macweb.dev/) | [marivessence.gitlab.io/macweb.dev](https://marivessence.gitlab.io/macweb.dev/) |
| **React 19** | `Archived` | [gaminghackintosh.github.io/macweb.dev/react](https://gaminghackintosh.github.io/macweb.dev/react/) | [marivessence.gitlab.io/macweb.dev/react](https://marivessence.gitlab.io/macweb.dev/react/) |

---

## System Capabilities

<details open>
<summary><b>Desktop & Applications</b></summary>
<br />

| Module | Highlights | Status |
| :--- | :--- | :---: |
| **Window Manager** | Drag, multi-edge resize, minimize, zoom, focus stack (`Z-index`) | ✅ |
| **Dock & Menu Bar** | Spring magnification curve, live clock, system toggles, context menus | ✅ |
| **Finder** | Virtual filesystem, tabs, Quick Look preview panel, context actions | ✅ |
| **Terminal** | `help`, `ls`, `cat`, `neofetch`, `figlet`, live GitHub `git log` | ✅ |
| **System Settings** | Interactive Wi-Fi, Bluetooth, Network, VPN, Display, Wallpaper & Appearance | ✅ |
| **Music** | Audio playback, tracklist, real-time waveform visualizer | ✅ |
| **Productivity** | Notes, Calendar, Calculator, Launchpad | ✅ |
| **Safari** | Embedded browser shell | 🟡 |
| **Spotlight & Mission Control** | Global `⌘ Space` search, workspace overview, Notification Center | 🔲 |

</details>

---

## Architecture & Tech Stack

```text
┌─────────────────────────────────────────────────────────────────┐
│                       macweb.dev (Browser)                      │
├─────────────────────────────────┬───────────────────────────────┤
│     Svelte 5 Edition (Main)     │    React 19 Edition (Archive) │
│  • Svelte 5 Runes ($state)      │  • React 19 Hooks & Context   │
│  • SvelteKit Static Adapter     │  • Vite 7 SPA Bundle          │
│  • TypeScript 5                 │  • Mounted at /react/         │
├─────────────────────────────────┴───────────────────────────────┤
│        Shared SCSS Design System, Wallpapers & App Assets       │
└─────────────────────────────────────────────────────────────────┘
```

- **State & Reactivity:** Fine-grained Svelte 5 runes (`$state`, `$derived`, `$effect`) powering global stores for window management, themes, wallpapers, and context menus.
- **Zero-Runtime Styling:** Modular SCSS architecture with native macOS vibrancy, backdrop filters, and theme tokens.

---

## Quick Start

```bash
git clone https://github.com/gaminghackintosh/macweb.dev.git
cd macweb.dev
git checkout svelte

npm install
npm run dev        # Svelte 5 app  → http://localhost:5173
npm run dev:react  # React archive → http://localhost:5174
```

### Build & Typecheck

```bash
npm run check      # svelte-check + TypeScript validation
npm run build      # Static production build → build/
npm run preview    # Preview production bundle locally
```

---

## Repository & CI/CD

| Branch | Role |
| :--- | :--- |
| `main` | Project documentation, previews, and license |
| `svelte` | Active development (`Svelte 5 + SvelteKit + TypeScript`) |
| `code-root` | Archived `React 19` source code |
| `react` | Frozen production snapshot of the React build |
| `gh-pages` | Combined static deployment artifact |

### Dual-Remote Mirroring (GitHub + GitLab)

Pushing to `svelte` triggers **GitHub Actions** and **GitLab CI** to build both versions and deploy them simultaneously:

```bash
git remote set-url --add --push origin https://github.com/gaminghackintosh/macweb.dev.git
git remote set-url --add --push origin git@gitlab.com:marivessence/macweb.dev.git

git push origin svelte
```

---

## Contributing

1. Fork the repository and branch off `svelte`:
   ```bash
   git checkout -b feat/your-app svelte
   ```
2. Build your application and register it in the app registry.
3. Run `npm run check` and open a Pull Request.

---

<div align="center">

Released under the [MIT License](LICENSE).  
Crafted by **[@gaminghackintosh](https://github.com/gaminghackintosh)**

</div>

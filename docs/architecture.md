# Architecture and technology

macweb.dev brings together three builds with different roles:

```text
macweb.dev
├── Svelte 5         active desktop and modern applications
│   └── Classic / S7   separate, minimal desktop experience
└── React 19         archived implementation
```

## Active Svelte build

- Svelte 5 and SvelteKit 2
- TypeScript and Vite
- SCSS design system with shared macOS-inspired tokens
- Static output generated with `@sveltejs/adapter-static`
- Development base path: `/macweb.dev/svelte`

Svelte runes (`$state`, `$derived`, and `$effect`) drive the window manager, themes, wallpapers, context menus, and Classic desktop.

## Classic build

Classic Mode is a distinct route with its own components, state, menu bar, windows, Dock, and four applications. Its favicon and manifest assets are kept separate from the modern build.

## Archived React build

The React 19 implementation is retained as an archive and is not the active application. Its deployment remains available from the version switcher.

## Live environments

| Build                | Status   | GitHub Pages                                                   | GitLab Pages                                               |
| -------------------- | -------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| Svelte 5 + SvelteKit | Active   | [Open](https://gaminghackintosh.github.io/macweb.dev/)         | [Open](https://marivessence.gitlab.io/macweb.dev/)         |
| Classic / System 7   | Active   | [Open](https://gaminghackintosh.github.io/macweb.dev/classic/) | [Open](https://marivessence.gitlab.io/macweb.dev/classic/) |
| React 19             | Archived | [Open](https://gaminghackintosh.github.io/macweb.dev/react/)   | [Open](https://marivessence.gitlab.io/macweb.dev/react/)   |

The modern, Classic, and archived React builds can also be opened from the in-app version switcher.

# macweb.dev

macOS desktop in the browser. Svelte 5 is the active implementation; React 19 is archived.

## Versions

| Version | Branch | Public path |
| --- | --- | --- |
| Svelte 5 | `svelte-new` | `/macweb.dev/` |
| React 19 | `react-source` | `/macweb.dev/react/` |

Live: [GitHub Pages](https://gaminghackintosh.github.io/macweb.dev/) · [GitLab Pages](https://marivessence.gitlab.io/macweb.dev/)

## Repository layout

Two Vite apps share one Git repository.

```text
macweb.dev-react/    main worktree, react-source
macweb.dev-svelte/   linked worktree, svelte-new
```

`react-archive` keeps the last deployed React snapshot, `gh-pages` keeps the built site, `main` is the default branch.

```text
macweb.dev-svelte/src/
├── app.html
├── routes/         # +layout.ts, +layout.svelte, +page.svelte
├── lib/
│   ├── components/ # desktop shell, windows, Dock, Menu Bar, version switcher
│   ├── constants/
│   ├── context/
│   ├── features/   # Finder, Safari, Terminal, Notes, Music, Calendar, Calculator, Settings
│   ├── stores/
│   └── types.ts
├── styles/
└── assets/
```

## Development

Run from `macweb.dev-svelte`:

```bash
npm install
npm run dev:all
```

Single gateway: <http://localhost:5173/>. It redirects to Svelte and proxies React through the same origin.

| URL | App |
| --- | --- |
| `http://localhost:5173/macweb.dev/svelte/` | Svelte 5 |
| `http://localhost:5173/macweb.dev/react/` | React 19 |

React listens on `127.0.0.1:5174`; do not open it directly — the version switcher relies on the gateway. Both versions keep the switcher class `version-switcher s-Xbn4ryc_2lrz`.

```bash
npm run check    # svelte-check + TypeScript
npm run build    # static build in build/
npm run preview
```

## Deploy

A push to `svelte-new` or `react-source` triggers the GitHub Actions workflow and GitLab CI. Both build Svelte and React into one site (`site/` and `public/`) and publish it to `gh-pages` and GitLab Pages.

Both GitHub and GitLab are configured as push targets on `origin`; `git push origin <branch>` updates both.

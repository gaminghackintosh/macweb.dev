# macweb.dev — Svelte 5 edition

Порт [macweb.dev](https://github.com/gaminghackintosh/macweb.dev) на **Svelte 5 + SvelteKit + TypeScript** со статической сборкой через `@sveltejs/adapter-static`.

Оригинальная React-версия остаётся в ветке `code-root` и больше не переписывается. Svelte-версия живёт в отдельной ветке `svelte5` (отдельный git worktree), поэтому обе реализации существуют параллельно.

## GitHub Pages

Сайт собирается как единый ресурс с переключателем версий:

| URL | Версия |
| --- | --- |
| `/macweb.dev/` | страница выбора версии |
| `/macweb.dev/react/` | оригинальная React 19-версия |
| `/macweb.dev/svelte/` | порт на Svelte 5 |

Оба workflow (`.github/workflows/deploy.yml` в ветках `code-root` и `svelte5`) собирают обе версии, собирают общий каталог `site/` и публикуют его в `gh-pages`. В React-сборку дополнительно внедряется компактный переключатель версий (`scripts/inject-switcher.mjs`) — исходники React при этом не меняются.

## Локальная разработка

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check + TypeScript
npm run build    # статическая сборка в build/
npm run preview
```

В dev-режиме `base` пустой, в production — `/macweb.dev/svelte`.

## Структура

```
src/
├── app.html                 # SEO/PWA/noscript, %sveltekit.assets%
├── routes/
│   ├── +layout.ts           # ssr = false, prerender = true
│   ├── +layout.svelte       # глобальные SCSS + подавление системного контекстного меню
│   └── +page.svelte         # boot screen → mobile guard → desktop
├── lib/
│   ├── components/          # оболочка: Desktop, AppWindow, Dock, MenuBar-хелперы
│   ├── constants/           # APPS, позиции, обои, иконки
│   ├── context/window.ts    # замена React WindowContext (setContext/getContext)
│   ├── features/            # Finder, Safari, Terminal, Notes, Music, Calendar, Calculator, Settings, MenuBar
│   ├── stores/              # rune-сторы: theme, windowManager, wallpaper, contextMenu
│   └── types.ts
├── styles/                  # оригинальные SCSS-файлы, подключаются глобально
└── assets/                  # иконки и обои (импортируются Vite)
static/                      # favicons, manifest.json, robots.txt
scripts/                     # switcher.html + inject-switcher.mjs
```

## Ключевые отличия от React-версии

- Состояние — Svelte 5 runes (`$state`, `$derived`, `$effect`) в `.svelte.ts` сторах, без React Context/reducer.
- Окна: `WindowManager` — один глобальный стор с открытием/закрытием/сворачиванием/разворачиванием и Z-порядком.
- Контекст окна (`onClose`, `onMinimize`, `onZoom`, `onFocus`, `onTitleMouseDown`) передаётся через `setContext`/`getContext`.
- react-icons заменены на `@lucide/svelte`.
- SCSS остались без изменений: компоненты сохраняют исходные CSS-классы, поэтому визуал совпадает с React-версией.

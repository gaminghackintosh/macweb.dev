# macweb.dev — Svelte 5 edition

Порт [macweb.dev](https://github.com/marivessence/macweb.dev) на **Svelte 5 + SvelteKit + TypeScript** со статической сборкой через `@sveltejs/adapter-static`.

Svelte-версия — активная, она живёт в ветке `svelte`. Оригинальная React-версия уходит в архив: исходники остаются в ветке `code-root`, а снимок последнего задеплоенного React-сайта — в ветке `react` (создана из `gh-pages`). Обе реализации существуют параллельно, но развивается только `svelte`.

## GitHub Pages и GitLab Pages

Сайт собирается как единый ресурс с переключателем версий:

| URL | Версия |
| --- | --- |
| `/macweb.dev/` | оригинальная React 19-версия (как и раньше) |
| `/macweb.dev/svelte/` | порт на Svelte 5 |

Обе площадки публикуют одну и ту же структуру:

- GitHub: https://gaminghackintosh.github.io/macweb.dev/
- GitLab: https://marivessence.gitlab.io/macweb.dev/

Workflow в ветке `svelte` собирает обе версии, собирает общий каталог `site/` и публикует его в `gh-pages`. `.gitlab-ci.yml` делает то же самое в `public/` и отдаёт его в GitLab Pages. React остаётся по исходному адресу `/macweb.dev/`; Svelte лежит в подкаталоге `/svelte/`. Переключатель версий встроен как компонент в обеих версиях (`class="version-switcher s-Xbn4ryc_2lrz"`). Workflow/Job в `code-root` отключены от автоматического деплоя — React-версия архивная.

## Зеркало на GitLab

Все ветки GitHub (`svelte`, `react`, `code-root`, `gh-pages`, `main`) зеркалируются в https://gitlab.com/marivessence/macweb.dev. Для одного `git push` сразу в оба репозитория используйте второй pushurl:

```bash
git remote set-url --add --push origin https://github.com/gaminghackintosh/macweb.dev.git
git remote set-url --add --push origin git@gitlab.com:marivessence/macweb.dev.git
git push origin svelte     # GitHub + GitLab одновременно
git push origin --tags
```

GitLab CI/Pages запускается только при push в ветку `svelte` и собирает сайт из `svelte` + `code-root`.

## Локальная разработка

```bash
npm install
npm run dev      # http://localhost:5173 (Svelte 5)
npm run dev:react # http://localhost:5174 (React, архивная ветка code-root)
npm run check    # svelte-check + TypeScript
npm run build    # статическая сборка в build/
npm run preview
```

В dev-режиме переключатель версий ведёт на `http://localhost:5174/` (можно переопределить через `VITE_REACT_DEV_URL`), на GitHub Pages — на `/macweb.dev/`. `base` в dev пустой, в production — `/macweb.dev/svelte`.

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
```

## Ключевые отличия от React-версии

- Состояние — Svelte 5 runes (`$state`, `$derived`, `$effect`) в `.svelte.ts` сторах, без React Context/reducer.
- Окна: `WindowManager` — один глобальный стор с открытием/закрытием/сворачиванием/разворачиванием и Z-порядком.
- Контекст окна (`onClose`, `onMinimize`, `onZoom`, `onFocus`, `onTitleMouseDown`) передаётся через `setContext`/`getContext`.
- react-icons заменены на `@lucide/svelte`.
- SCSS остались без изменений: компоненты сохраняют исходные CSS-классы, поэтому визуал совпадает с React-версией.

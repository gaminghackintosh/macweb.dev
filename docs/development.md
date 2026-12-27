# Development and contributing

The project documentation is on `main`; the active Svelte application source is on `svelte-new`.

## Run the Svelte application

Clone the active source branch and install its dependencies:

```bash
git clone --branch svelte-new --single-branch https://github.com/gaminghackintosh/macweb.dev.git
cd macweb.dev
npm ci
npm run dev
```

Open the local URL printed by Vite. The SvelteKit app uses the `/macweb.dev/svelte` base path.

## Useful commands

```bash
npm run check    # Svelte and TypeScript diagnostics
npm run build    # Static production build
npm run preview  # Preview the built site
```

The optional `npm run dev:react` and `npm run dev:all` scripts also expect the archived React project at `../macweb.dev-react`.

## Pull requests

- Submit application changes against `svelte-new`.
- Submit documentation and screenshot changes against `main`.
- Run `npm run check` and `npm run build` for application changes.
- Keep Classic Mode as its own build rather than treating it as a theme of the modern desktop.

The `gh-pages` branch contains generated deployment output; make source changes on the appropriate source branch instead.

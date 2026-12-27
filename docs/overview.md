# Project overview

macweb.dev recreates a desktop-style experience in the browser. It is an interactive web application, not a virtual machine or a copy of the macOS operating system.

## Available builds

| Build | Status | Description |
| --- | --- | --- |
| Svelte 5 | Active | Main desktop experience with the window manager and modern applications |
| Classic / System 7 | Active | Separate, minimal desktop inspired by classic System 7 |
| React 19 | Archived | Earlier implementation kept available for comparison |

Use the in-app version switcher or open a build directly from the [live environments](screenshots.md#live-environments).

## Modern desktop

The active build includes:

- Draggable, resizable, minimizable, and zoomable windows
- Dock, menu bar, live clock, system toggles, and light/dark themes
- Finder with a virtual file system, tabs, Quick Look, and context actions
- Notes with local persistence
- Terminal commands including `help`, `ls`, `cat`, `neofetch`, and `figlet`
- Music player, Calendar, Calculator, and System Settings

Safari is an embedded browser shell and is still in progress.

## Classic / System 7

Classic Mode is a separate build, not a theme applied to the modern desktop. It has its own route, components, state, menu bar, Dock, icon set, and smaller set of applications: Finder, Calculator, Notes, and Settings.

See the [screenshots](screenshots.md) to compare the builds.

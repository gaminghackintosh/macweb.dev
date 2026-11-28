import React, { useState } from 'react';
import './VersionSwitcher.css';

// Svelte — актуальная версия в корне, React — архив по отдельному пути.
// Локально версии различаются путями на одном порту, а не портами.
const reactHref = '/macweb.dev/react/';
const svelteHref = import.meta.env.DEV ? '/macweb.dev/svelte/' : '/macweb.dev/';

/**
 * Переключатель версий сайта. Класс s-Xbn4ryc_2lrz сохраняется таким же,
 * как у Svelte-компонента, чтобы виджет выглядел одинаково в обеих версиях.
 */
export default function VersionSwitcher() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="version-switcher s-Xbn4ryc_2lrz"
      data-version-switcher="widget"
      role="group"
      aria-label="Переключить версию сайта"
    >
      {open && (
        <div className="version-switcher__menu" role="menu">
          <a href={reactHref} role="menuitem" aria-current="page">
            <span className="version-switcher__dot version-switcher__dot--react" />
            <span>
              <strong>React 19</strong>
              <small>Архивная версия</small>
            </span>
          </a>
          <a href={svelteHref} role="menuitem">
            <span className="version-switcher__dot version-switcher__dot--svelte" />
            <span>
              <strong>Svelte 5</strong>
              <small>Актуальная версия</small>
            </span>
          </a>
        </div>
      )}

      <button
        className="version-switcher__trigger"
        type="button"
        aria-label="Переключить версию сайта"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="version-switcher__badge">R19</span>
        <span>Version</span>
      </button>
    </div>
  );
}

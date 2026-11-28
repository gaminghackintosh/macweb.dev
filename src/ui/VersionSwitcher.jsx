import React, { useState } from 'react';
import './VersionSwitcher.css';

const isDev = import.meta.env.DEV;
const reactHref = isDev ? `${window.location.origin}/` : '/macweb.dev/';
const svelteHref = isDev
  ? import.meta.env.VITE_SVELTE_DEV_URL || 'http://localhost:5173/'
  : '/macweb.dev/svelte/';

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
              <small>Оригинальная версия</small>
            </span>
          </a>
          <a href={svelteHref} role="menuitem">
            <span className="version-switcher__dot version-switcher__dot--svelte" />
            <span>
              <strong>Svelte 5</strong>
              <small>Порт на Svelte</small>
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
        <span>Версия</span>
      </button>
    </div>
  );
}

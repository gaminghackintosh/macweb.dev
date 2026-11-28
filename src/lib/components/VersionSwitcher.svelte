<script lang="ts">
  import { base } from '$app/paths';
  import { dev } from '$app/environment';

  // В dev-режиме React поднимается отдельным сервером (npm run dev:react).
  // На GitHub Pages React живёт в корне /macweb.dev/.
  const reactHref = dev
    ? import.meta.env.VITE_REACT_DEV_URL || 'http://localhost:5174/'
    : base
      ? `${base.replace(/\/svelte\/?$/, '')}/`
      : '/';
  const svelteHref = base ? `${base}/` : '/';
  let open = $state(false);
</script>

<div class="version-switcher s-Xbn4ryc_2lrz">
  {#if open}
    <div class="version-switcher__menu" role="menu">
      <a href={reactHref} role="menuitem">
        <span class="version-switcher__dot version-switcher__dot--react"></span>
        <span><strong>React 19</strong><small>Оригинальная версия</small></span>
      </a>
      <a href={svelteHref} role="menuitem" aria-current="page">
        <span class="version-switcher__dot version-switcher__dot--svelte"></span>
        <span><strong>Svelte 5</strong><small>Вы сейчас здесь</small></span>
      </a>
    </div>
  {/if}
  <button
    class="version-switcher__trigger"
    aria-label="Переключить версию сайта"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="version-switcher__badge">S5</span>
    <span>Версия</span>
  </button>
</div>

<style>
  .version-switcher {
    position: fixed;
    top: 36px;
    right: 12px;
    z-index: 100000;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    user-select: none;
  }
  .version-switcher__trigger {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border: 0.5px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    background: rgba(28, 28, 30, 0.62);
    backdrop-filter: blur(20px) saturate(160%);
    color: rgba(255, 255, 255, 0.88);
    font-size: 11px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  }
  .version-switcher__trigger:hover { background: rgba(48, 48, 50, 0.75); }
  .version-switcher__badge {
    display: grid;
    place-items: center;
    width: 19px;
    height: 19px;
    border-radius: 6px;
    background: linear-gradient(135deg, #ff3e00, #ff8a00);
    color: #fff;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }
  .version-switcher__menu {
    width: 206px;
    padding: 5px;
    border-radius: 11px;
    border: 0.5px solid rgba(255, 255, 255, 0.16);
    background: rgba(32, 32, 34, 0.82);
    backdrop-filter: blur(30px) saturate(180%);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
  }
  .version-switcher__menu a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 7px;
    color: #fff;
    text-decoration: none;
  }
  .version-switcher__menu a:hover { background: rgba(255, 255, 255, 0.09); }
  .version-switcher__menu strong { display: block; font-size: 12px; font-weight: 600; }
  .version-switcher__menu small { display: block; margin-top: 1px; font-size: 10px; color: rgba(255, 255, 255, 0.55); }
  .version-switcher__dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }
  .version-switcher__dot--react { background: #61dafb; box-shadow: 0 0 10px rgba(97, 218, 251, 0.6); }
  .version-switcher__dot--svelte { background: #ff3e00; box-shadow: 0 0 10px rgba(255, 62, 0, 0.6); }
</style>

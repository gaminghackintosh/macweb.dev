<script lang="ts">
  import { base } from '$app/paths';
  import { dev } from '$app/environment';

  // Svelte — актуальная версия в корне, React — архив по отдельному пути.
  // Локально обе версии живут на одном порту и тоже различаются путями.
  const reactHref = '/macweb.dev/react/';
  const svelteHref = base ? `${base}/` : '/';
  let open = $state(false);
</script>

<div class="version-switcher s-Xbn4ryc_2lrz">
  {#if open}
    <div class="version-switcher__menu" role="menu">
      <a href={reactHref} role="menuitem">
        <span class="version-switcher__dot version-switcher__dot--react"></span>
        <span><strong>React 19</strong><small>Архивная версия</small></span>
      </a>
      <a href={svelteHref} role="menuitem" aria-current="page">
        <span class="version-switcher__dot version-switcher__dot--svelte"></span>
        <span><strong>Svelte 5</strong><small>Актуальная версия</small></span>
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


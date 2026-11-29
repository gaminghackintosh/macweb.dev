<script lang="ts">
  import { base } from '$app/paths';
  import { dev } from '$app/environment';
  import { cubicOut } from 'svelte/easing';
  import type { TransitionConfig } from 'svelte/transition';

  const reactHref = '/macweb.dev/react/';
  const svelteHref = base ? `${base}/` : '/';
  let open = $state(false);

  const menuTransition = (_node: Element, { duration = 260 } = {}): TransitionConfig => ({
    duration,
    easing: cubicOut,
    css: (t, u) =>
      `opacity: ${t}; transform: translate3d(0, ${u * -10}px, 0) scale(${0.94 + t * 0.06});`
  });
</script>

<div class="version-switcher s-Xbn4ryc_2lrz">
  <button
    class="version-switcher__trigger"
    aria-label="Switch site version"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="version-switcher__badge">S5</span>
    <span>Version</span>
  </button>
  {#if open}
    <div class="version-switcher__menu" role="menu" transition:menuTransition>
      <a href={reactHref} role="menuitem">
        <span class="version-switcher__dot version-switcher__dot--react"></span>
        <span><strong>React 19</strong><small>Archive version</small></span>
      </a>
      <a href={svelteHref} role="menuitem" aria-current="page">
        <span class="version-switcher__dot version-switcher__dot--svelte"></span>
        <span><strong>Svelte 5</strong><small>Current version</small></span>
      </a>
    </div>
  {/if}
</div>

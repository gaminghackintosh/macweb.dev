<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import '$styles/main.scss';
  import '$styles/tailwind.css';
  import { locale } from '$lib/i18n/locale.svelte';
  import { onMount, type Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();

  const classicPath = `${base}/classic`;
  const isClassic = $derived(
    page.url.pathname.replace(/\/$/, '') === classicPath ||
      page.url.pathname.startsWith(`${classicPath}/`)
  );
  const isError = $derived(page.status >= 400);

  function updateEraIcons(classic: boolean, error: boolean) {
    const setter = (window as Window & { setEraIcons?: (classic: boolean, error?: boolean) => void })
      .setEraIcons;
    setter?.(classic, error);
  }

  $effect(() => updateEraIcons(isClassic, isError));

  onMount(() => {
    locale.init();
    const preventNativeMenu = (event: MouseEvent) => {
      if ((event as MouseEvent & { shiftKey?: boolean }).shiftKey) return;
      event.preventDefault();
    };
    document.addEventListener('contextmenu', preventNativeMenu, { capture: true });
    return () => document.removeEventListener('contextmenu', preventNativeMenu, { capture: true });
  });
</script>

{@render children()}

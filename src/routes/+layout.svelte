<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import '$styles/features/main.scss';
  import '$styles/components/VersionSwitcher.scss';
  import '$styles/tailwind.css';
  import { onMount, type Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();

  const classicPath = `${base}/classic`;
  const isClassic = $derived(
    page.url.pathname.replace(/\/$/, '') === classicPath ||
      page.url.pathname.startsWith(`${classicPath}/`)
  );

  function updateEraIcons(classic: boolean) {
    const setter = (window as Window & { setEraIcons?: (value: boolean) => void }).setEraIcons;
    setter?.(classic);
  }

  $effect(() => updateEraIcons(isClassic));

  onMount(() => {
    const preventNativeMenu = (event: MouseEvent) => {
      if ((event as MouseEvent & { shiftKey?: boolean }).shiftKey) return;
      event.preventDefault();
    };
    document.addEventListener('contextmenu', preventNativeMenu, { capture: true });
    return () => document.removeEventListener('contextmenu', preventNativeMenu, { capture: true });
  });
</script>

{@render children()}

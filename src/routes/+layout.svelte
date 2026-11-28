<script lang="ts">
  import '$styles/features/main.scss';
  import '$styles/components/VersionSwitcher.scss';
  import '$styles/tailwind.css';
  import { onMount, type Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();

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

<script lang="ts">
  import AppWindow from './AppWindow.svelte';
  import AppContent from './AppContent.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';

  const fixedSizeApps = ['calculator'];
</script>

{#each windowManager.windows as win (win.id)}
  <AppWindow
    {win}
    isActive={windowManager.activeWin === win.id}
    isMinimized={windowManager.minimizedApps.includes(win.id)}
    allowResize={!fixedSizeApps.includes(win.id)}
    onClose={() => windowManager.closeWindow(win.id)}
    onMinimize={() => windowManager.minimizeWindow(win.id)}
    onFocus={() => windowManager.focusWindow(win.id)}
    onZoom={() => windowManager.maximizeWindow(win.id)}
  >
    <AppContent
      appId={win.id}
      onClose={() => windowManager.closeWindow(win.id)}
      onMinimize={() => windowManager.minimizeWindow(win.id)}
      onZoom={() => windowManager.maximizeWindow(win.id)}
    />
  </AppWindow>
{/each}

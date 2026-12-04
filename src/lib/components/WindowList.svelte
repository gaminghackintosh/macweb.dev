<script lang="ts">
  import AppWindow from './AppWindow.svelte';
  import AppContent from './AppContent.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';

  const fixedSizeApps = ['calculator'];
  const verticalResizeApps = ['settings'];

  interface WindowCallbacks {
    onClose: () => void;
    onMinimize: () => void;
    onFocus: () => void;
    onZoom: () => void;
  }

  const callbackCache = new Map<string, WindowCallbacks>();
  function callbacksFor(id: string): WindowCallbacks {
    let callbacks = callbackCache.get(id);
    if (!callbacks) {
      callbacks = {
        onClose: () => windowManager.closeWindow(id),
        onMinimize: () => windowManager.minimizeWindow(id),
        onFocus: () => windowManager.focusWindow(id),
        onZoom: () => windowManager.maximizeWindow(id)
      };
      callbackCache.set(id, callbacks);
    }
    return callbacks;
  }
</script>

{#each windowManager.windows as win (win.id)}
  {@const actions = callbacksFor(win.id)}
  <AppWindow
    {win}
    isActive={windowManager.activeWin === win.id}
    isMinimized={windowManager.minimizedApps.includes(win.id)}
    allowResize={!fixedSizeApps.includes(win.id)}
    resizeAxis={verticalResizeApps.includes(win.id) ? 'y' : 'both'}
    {...actions}
  >
    <AppContent
      appId={win.id}
      onClose={actions.onClose}
      onMinimize={actions.onMinimize}
      onZoom={actions.onZoom}
    />
  </AppWindow>
{/each}

<script lang="ts">
  import AppWindow from './AppWindow.svelte';
  import AppContent from './AppContent.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';

  const fixedSizeApps = ['calculator', 'settings'];

  interface WindowCallbacks {
    onClose: () => void;
    onMinimize: () => void;
    onFocus: () => void;
    onZoom: () => void;
  }

  // Колбэки создаются один раз на окно: при смене activeWin Svelte не будет
  // инвалидировать содержимое всех приложений новыми функциями.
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

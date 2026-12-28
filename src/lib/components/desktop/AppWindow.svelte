<script lang="ts">
  import { onDestroy, untrack, type Snippet } from 'svelte';
  import type { WindowState } from '$lib/types';
  import { provideWindowContext } from '$lib/context/window';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import { MENU_BAR_HEIGHT } from '$lib/config/positions';

  interface Props {
    win: WindowState;
    isActive: boolean;
    isMinimized?: boolean;
    allowResize?: boolean;
    resizeAxis?: 'both' | 'y';
    onClose: () => void;
    onMinimize: () => void;
    onFocus: () => void;
    onZoom: () => void;
    children: Snippet;
  }

  let {
    win,
    isActive,
    isMinimized = false,
    allowResize = true,
    resizeAxis = 'both',
    onClose,
    onMinimize,
    onFocus,
    onZoom,
    children
  }: Props = $props();

  let windowEl: HTMLDivElement | null = $state(null);
  const initial = untrack(() => ({
    x: win.x,
    y: win.y,
    width: win.width ?? 600,
    height: win.height ?? 420
  }));
  let pos = $state({ x: initial.x, y: initial.y });
  let size = $state({ width: initial.width, height: initial.height });

  let lastSynced = { ...initial };

  let dragging = false;
  let resizing = false;
  let offset = { x: 0, y: 0 };
  let startSize = { width: 0, height: 0 };
  let cleanup: (() => void) | null = null;
  let frame: number | null = null;
  let zoomAnimTimer: ReturnType<typeof setTimeout> | null = null;

  const isMaximized = $derived(windowManager.isWindowMaximized(win));

  $effect(() => {
    const geometry = {
      x: win.x,
      y: win.y,
      width: win.width ?? 600,
      height: win.height ?? 420
    };
    const changed =
      geometry.x !== lastSynced.x ||
      geometry.y !== lastSynced.y ||
      geometry.width !== lastSynced.width ||
      geometry.height !== lastSynced.height;

    lastSynced = geometry;

    if (changed && !dragging && !resizing) {
      if (windowEl) {
        windowEl.classList.add('app-window--animating');
        if (zoomAnimTimer) clearTimeout(zoomAnimTimer);
        zoomAnimTimer = setTimeout(() => {
          windowEl?.classList.remove('app-window--animating');
          zoomAnimTimer = null;
        }, 340);
      }
      pos = { x: geometry.x, y: geometry.y };
      size = { width: geometry.width, height: geometry.height };
    }
  });

  function handleZoom() {
    onZoom();
  }

  function onTitleMouseDown(event: MouseEvent) {
    if (event.button !== 0 || isMaximized || !windowEl) return;
    if ((event.target as HTMLElement).closest('button')) return;

    onFocus();
    dragging = true;
    windowManager.isWindowInteracting = true;
    document.documentElement.classList.add('is-window-interacting');
    const rect = windowEl.getBoundingClientRect();
    offset = { x: event.clientX - rect.left, y: event.clientY - rect.top };

    windowEl.classList.add('app-window--dragging', 'app-window--interacting');
    windowEl.dataset.dragState = 'dragging';
    windowEl.style.willChange = 'translate';
    windowEl.style.transition = 'none';

    const width = rect.width;
    let pending = { x: pos.x, y: pos.y };
    const applyMove = () => {
      frame = null;
      if (!dragging || !windowEl) return;
      windowEl.style.translate = `${pending.x}px ${pending.y}px`;
    };
    const onMove = (ev: MouseEvent) => {
      if (!dragging) return;
      pending = {
        x: Math.max(0, Math.min(window.innerWidth - width, ev.clientX - offset.x)),
        y: Math.max(MENU_BAR_HEIGHT, ev.clientY - offset.y)
      };
      if (frame == null) frame = requestAnimationFrame(applyMove);
    };
    const onUp = (ev: MouseEvent) => {
      if (!dragging) return;
      if (frame != null) cancelAnimationFrame(frame);
      frame = null;
      dragging = false;
      windowManager.isWindowInteracting = false;
      document.documentElement.classList.remove('is-window-interacting');
      if (windowEl) {
        windowEl.classList.remove('app-window--dragging', 'app-window--interacting');
        windowEl.dataset.dragState = 'idle';
        windowEl.style.willChange = '';
        windowEl.style.transition = '';
      }
      const finalX = Math.max(0, Math.min(window.innerWidth - width, ev.clientX - offset.x));
      const finalY = Math.max(MENU_BAR_HEIGHT, ev.clientY - offset.y);
      pos = { x: finalX, y: finalY };
      lastSynced.x = finalX;
      lastSynced.y = finalY;
      windowManager.updatePosition(win.id, finalX, finalY);
      detach();
    };

    const detach = () => {
      if (frame != null) cancelAnimationFrame(frame);
      frame = null;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      cleanup = null;
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseup', onUp, { passive: true });
    cleanup = detach;
    event.preventDefault();
  }

  function onResizeMouseDown(event: MouseEvent) {
    if (!windowEl || isMaximized) return;
    event.preventDefault();
    event.stopPropagation();
    onFocus();

    resizing = true;
    windowManager.isWindowInteracting = true;
    document.documentElement.classList.add('is-window-interacting');
    startSize = { width: size.width, height: size.height };
    const startX = event.clientX;
    const startY = event.clientY;

    windowEl.classList.add('app-window--resizing', 'app-window--interacting');
    windowEl.dataset.dragState = 'resizing';
    windowEl.style.willChange = 'width, height';
    windowEl.style.transition = 'none';

    let pendingSize = { ...startSize };
    const applyResize = () => {
      frame = null;
      if (!resizing || !windowEl) return;
      windowEl.style.width = `${pendingSize.width}px`;
      windowEl.style.height = `${pendingSize.height}px`;
    };
    const onMove = (ev: MouseEvent) => {
      if (!resizing) return;
      pendingSize = {
        width:
          resizeAxis === 'y'
            ? startSize.width
            : Math.max(250, startSize.width + ev.clientX - startX),
        height: Math.max(200, startSize.height + ev.clientY - startY)
      };
      if (frame == null) frame = requestAnimationFrame(applyResize);
    };
    const onUp = () => {
      if (!resizing) return;
      if (frame != null) cancelAnimationFrame(frame);
      frame = null;
      resizing = false;
      windowManager.isWindowInteracting = false;
      document.documentElement.classList.remove('is-window-interacting');
      const finalWidth = pendingSize.width;
      const finalHeight = pendingSize.height;
      if (windowEl) {
        windowEl.style.width = `${finalWidth}px`;
        windowEl.style.height = `${finalHeight}px`;
        windowEl.classList.remove('app-window--resizing', 'app-window--interacting');
        windowEl.dataset.dragState = 'idle';
        windowEl.style.willChange = '';
        windowEl.style.transition = '';
      }
      size = { width: finalWidth, height: finalHeight };
      lastSynced.width = finalWidth;
      lastSynced.height = finalHeight;
      windowManager.updateSize(win.id, finalWidth, finalHeight);
      detach();
    };

    const detach = () => {
      if (frame != null) cancelAnimationFrame(frame);
      frame = null;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      cleanup = null;
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseup', onUp, { passive: true });
    cleanup = detach;
  }

  provideWindowContext({
    onClose: () => onClose(),
    onMinimize: () => onMinimize(),
    onZoom: () => handleZoom(),
    onFocus: () => onFocus(),
    onTitleMouseDown: (event) => onTitleMouseDown(event)
  });

  onDestroy(() => {
    if (frame != null) cancelAnimationFrame(frame);
    if (zoomAnimTimer) clearTimeout(zoomAnimTimer);
    cleanup?.();
    if (dragging || resizing) {
      windowManager.isWindowInteracting = false;
      document.documentElement.classList.remove('is-window-interacting');
    }
  });
</script>

<div
  bind:this={windowEl}
  class="app-window"
  class:app-window--active={isActive}
  class:app-window--inactive={!isActive}
  class:app-window--minimized={isMinimized}
  class:app-window--resize-y={allowResize && resizeAxis === 'y'}
  class:app-window--fixed-size={!allowResize}
  data-app={win.id}
  data-drag-state="idle"
  oncontextmenu={(event) => event.stopPropagation()}
  onmousedown={onFocus}
  role="presentation"
  style="position:fixed;contain:layout paint;touch-action:none"
  style:translate={`${pos.x}px ${pos.y}px`}
  style:width={`${size.width}px`}
  style:height={`${size.height}px`}
  style:z-index={win.zIndex}
>
  <div class="app-window__content">
    {@render children()}
  </div>

  {#if allowResize}
    <div
      class="resize-handle"
      onmousedown={onResizeMouseDown}
      style="touch-action:none"
      role="presentation"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M14 0 L14 14 L0 14" fill="none" stroke="white" stroke-width="1" opacity="0.6" />
        <path d="M10 14 L14 10" stroke="white" stroke-width="1" opacity="0.6" />
        <path d="M6 14 L14 6" stroke="white" stroke-width="1" opacity="0.4" />
      </svg>
    </div>
  {/if}
</div>

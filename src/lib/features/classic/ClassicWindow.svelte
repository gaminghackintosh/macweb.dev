<script lang="ts">
  import type { Snippet } from 'svelte';
  import { classicDesktop, type ClassicWindowState } from './state.svelte';

  interface Props {
    win: ClassicWindowState;
    active: boolean;
    children: Snippet;
  }

  let { win, active, children }: Props = $props();

  let dragging = $state(false);
  let origin = { pointerX: 0, pointerY: 0, x: 0, y: 0 };

  function startDrag(event: PointerEvent) {
    if ((event.target as HTMLElement).closest('button')) return;
    classicDesktop.focus(win.id);
    dragging = true;
    origin = { pointerX: event.clientX, pointerY: event.clientY, x: win.x, y: win.y };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent) {
    if (!dragging || win.zoomed) return;
    const maxX = Math.max(0, window.innerWidth - win.width);
    const maxY = Math.max(24, window.innerHeight - win.height - 64);
    const x = Math.min(maxX, Math.max(0, origin.x + event.clientX - origin.pointerX));
    const y = Math.min(maxY, Math.max(24, origin.y + event.clientY - origin.pointerY));
    classicDesktop.move(win.id, x, y);
  }

  function stopDrag(event: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    (event.currentTarget as HTMLElement).releasePointerCapture(event.pointerId);
  }
</script>

<div
  class="classic-window"
  class:is-active={active}
  class:is-dragging={dragging}
  style="left:{win.x}px;top:{win.y}px;width:{win.width}px;height:{win.height}px;z-index:{win.z}"
  onpointerdown={() => classicDesktop.focus(win.id)}
  role="presentation"
>
  <div
    class="classic-window__titlebar"
    onpointerdown={startDrag}
    onpointermove={drag}
    onpointerup={stopDrag}
    onpointercancel={stopDrag}
    role="presentation"
  >
    <button
      type="button"
      class="classic-window__box classic-window__box--close"
      title="Close"
      aria-label="Close {win.title}"
      onpointerdown={(event) => event.stopPropagation()}
      onclick={() => classicDesktop.close(win.id)}
    ></button>
    <span class="classic-window__title">{win.title}</span>
    <button
      type="button"
      class="classic-window__box classic-window__box--zoom"
      title="Zoom"
      aria-label="Zoom {win.title}"
      onpointerdown={(event) => event.stopPropagation()}
      onclick={() => classicDesktop.zoom(win.id)}
    ></button>
  </div>
  <div class="classic-window__body">
    {@render children()}
  </div>
</div>

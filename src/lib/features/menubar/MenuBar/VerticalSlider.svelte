<script lang="ts">
  import type { Component } from 'svelte';

  interface Props {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    icon?: Component<any>;
  }

  let {
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    icon: Icon
  }: Props = $props();

  let barEl: HTMLDivElement | null = $state(null);
  let fillEl: HTMLDivElement | null = $state(null);

  let dragging = $state(false);
  let isDragging = false;
  let rafId: number | null = null;
  // Captured once, like React's useRef(value) — deliberately not reactive.
  // svelte-ignore state_referenced_locally
  let pendingValue: number = $state.snapshot(value);

  // ── Cursor coordinate → value ────────────────────────────────────
  function clientXToValue(clientX: number) {
    const rect = barEl?.getBoundingClientRect();
    if (!rect || rect.width === 0) return value;
    let percent = (clientX - rect.left) / rect.width;
    percent = percent < 0 ? 0 : percent > 1 ? 1 : percent;
    return min + percent * (max - min);
  }

  // ── Instant visual update straight through the DOM (no re-render) ─
  function paintFill(val: number) {
    if (!fillEl) return;
    const percent = ((val - min) / (max - min)) * 100;
    fillEl.style.width = `${percent}%`;
  }

  // ── Throttle onChange with requestAnimationFrame ─────────────────
  function scheduleCommit(val: number) {
    pendingValue = val;
    if (rafId != null) return;

    rafId = requestAnimationFrame(() => {
      rafId = null;
      onChange?.(pendingValue);
    });
  }

  function handlePointerMove(clientX: number) {
    const newVal = clientXToValue(clientX);
    paintFill(newVal);
    scheduleCommit(newVal);
  }

  // ── Pointer events cover mouse, touch and pen ────────────────────
  function onPointerDown(event: PointerEvent) {
    event.preventDefault();
    barEl?.setPointerCapture?.(event.pointerId);
    isDragging = true;
    dragging = true;
    handlePointerMove(event.clientX);
  }

  function onPointerMove(event: PointerEvent) {
    if (!isDragging) return;
    handlePointerMove(event.clientX);
  }

  function onPointerUp(event: PointerEvent) {
    if (!isDragging) return;
    isDragging = false;
    dragging = false;
    barEl?.releasePointerCapture?.(event.pointerId);

    // Always commit the exact final value.
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    onChange?.(pendingValue);
  }

  // ── Keyboard: arrows / Home / End ────────────────────────────────
  function onKeyDown(event: KeyboardEvent) {
    let next = value;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = Math.min(max, value + step);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = Math.max(min, value - step);
        break;
      case 'Home':
        next = min;
        break;
      case 'End':
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    paintFill(next);
    onChange?.(next);
  }

  // ── Sync the DOM from the external value while not dragging ──────
  $effect(() => {
    value;
    min;
    max;
    if (!isDragging) paintFill(value);
  });

  // ── Clean up the pending frame on unmount ─────────────────────────
  $effect(() => () => {
    if (rafId != null) cancelAnimationFrame(rafId);
  });

  const initialPercent = $derived(((value - min) / (max - min)) * 100);
</script>

<div class="cc-slider-block">
  <div
    class="cc-slider-bar"
    class:is-dragging={dragging}
    bind:this={barEl}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onkeydown={onKeyDown}
    role="slider"
    aria-valuemin={min}
    aria-valuemax={max}
    aria-valuenow={value}
    tabindex="0"
  >
    <div class="cc-slider-track-bg">
      {#if Icon}
        <Icon size={14} />
      {/if}
    </div>

    <div class="cc-slider-fill" bind:this={fillEl} style={`width:${initialPercent}%`}>
      {#if Icon}
        <Icon size={14} class="cc-slider-icon-fill" />
      {/if}
    </div>
  </div>
</div>

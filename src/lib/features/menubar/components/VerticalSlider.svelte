<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  interface Props {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    icon?: IconName;
  }

  let { value, onChange, min = 0, max = 100, step = 1, icon }: Props = $props();

  let trackEl: HTMLDivElement | null = $state(null);
  let dragging = false;

  const percent = $derived(max === min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)));

  function valueFromClientX(clientX: number) {
    const rect = trackEl?.getBoundingClientRect();
    if (!rect || rect.width === 0) return value;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return min + ratio * (max - min);
  }

  function commit(clientX: number) {
    const next = valueFromClientX(clientX);
    if (next !== value) onChange?.(next);
  }

  function onPointerDown(event: PointerEvent) {
    event.preventDefault();
    dragging = true;
    trackEl?.setPointerCapture?.(event.pointerId);
    commit(event.clientX);
  }

  function onPointerMove(event: PointerEvent) {
    if (dragging) commit(event.clientX);
  }

  function onPointerUp(event: PointerEvent) {
    dragging = false;
    if (trackEl?.hasPointerCapture?.(event.pointerId)) {
      trackEl.releasePointerCapture(event.pointerId);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    let next = value;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = value + step;
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = value - step;
        break;
      case 'PageUp':
        next = value + step * 10;
        break;
      case 'PageDown':
        next = value - step * 10;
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
    next = Math.min(max, Math.max(min, next));
    if (next !== value) onChange?.(next);
  }
</script>

<div class="cc-slider">
  <div
    class="cc-slider__track"
    bind:this={trackEl}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onlostpointercapture={() => (dragging = false)}
    onkeydown={onKeyDown}
    role="slider"
    aria-orientation="horizontal"
    aria-valuemin={min}
    aria-valuemax={max}
    aria-valuenow={value}
    aria-valuetext={`${Math.round(value)}%`}
    tabindex="0"
  >
    {#if icon}
      <span class="cc-slider__glyph" aria-hidden="true">
        <UiIcon name={icon} size={14} />
      </span>
    {/if}

    <div class="cc-slider__fill" style={`width:${percent}%`} aria-hidden="true">
      {#if icon}
        <UiIcon name={icon} size={14} class="cc-slider__icon" />
      {/if}
    </div>
  </div>
</div>

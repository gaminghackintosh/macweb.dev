<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import VerticalSlider from './VerticalSlider.svelte';

  interface Props {
    brightness: number;
    onBrightnessChange: (value: number) => void;
    onBack: () => void;
    onClose: () => void;
  }

  let { brightness, onBrightnessChange, onBack, onClose }: Props = $props();

  let panelEl: HTMLDivElement | null = $state(null);
  let nightShift = $state(false);

  $effect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (panelEl && !panelEl.contains(event.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  });

  function openDisplaySettings() {
    windowManager.openApp('settings');
    onClose();
  }
</script>

<div
  class="cc-display-panel"
  class:cc-display-panel--dark={!theme.isLightTheme}
  bind:this={panelEl}
>
  <div class="cc-display-panel__header">
    <button
      class="cc-display-panel__back"
      type="button"
      title="Back to Control Center"
      aria-label="Back to Control Center"
      onclick={onBack}
    >
      <UiIcon name="ChevronLeft" size={17} />
    </button>
    <span class="cc-display-panel__title">Display</span>
  </div>

  <div class="cc-display-panel__slider">
    <VerticalSlider value={brightness} icon="Sun" onChange={onBrightnessChange} />
  </div>

  <div class="cc-display-panel__modes">
    <button
      class="cc-display-mode cc-display-mode--dark"
      class:is-active={!theme.isLightTheme}
      type="button"
      title="Dark Mode"
      aria-label="Dark Mode"
      onclick={theme.toggleTheme}
    >
      <span class="cc-display-mode__icon">
        <UiIcon name="Moon" size={18} />
      </span>
      <span class="cc-display-mode__text">
        <span class="cc-display-mode__label">Dark Mode</span>
        <span class="cc-display-mode__subtitle">
          {theme.isLightTheme ? 'Off' : 'On until tomorrow'}
        </span>
      </span>
    </button>

    <button
      class="cc-display-mode cc-display-mode--night"
      class:is-active={nightShift}
      type="button"
      title="Night Shift"
      aria-label="Night Shift"
      onclick={() => (nightShift = !nightShift)}
    >
      <span class="cc-display-mode__icon">
        <UiIcon name="Sun" size={18} />
      </span>
      <span class="cc-display-mode__text">
        <span class="cc-display-mode__label">Night Shift</span>
        <span class="cc-display-mode__subtitle">{nightShift ? 'On' : 'Off'}</span>
      </span>
    </button>
  </div>

  <button class="cc-display-panel__settings" type="button" onclick={openDisplaySettings}>
    Display Settings…
  </button>
</div>

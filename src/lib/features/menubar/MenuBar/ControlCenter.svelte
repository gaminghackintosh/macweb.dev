<script lang="ts">
  import {
    Activity,
    Bluetooth,
    Camera,
    Clock,
    Grid3x3,
    Headphones,
    Moon,
    Radio,
    Sun,
    Wifi
  } from '@lucide/svelte';

  import { theme } from '$lib/stores/theme.svelte';
  import { wifiState } from '$lib/stores/wifi.svelte';
  import VerticalSlider from './VerticalSlider.svelte';

  interface Props {
    bluetooth?: boolean;
    airdrop?: boolean;
    focus?: boolean;
    stageManager?: boolean;
    screenMirror?: boolean;
    brightness?: number;
    volume?: number;
    onClose: () => void;
  }

  let {
    bluetooth = $bindable(true),
    airdrop = $bindable(false),
    focus = $bindable(false),
    stageManager = $bindable(false),
    screenMirror = $bindable(false),
    brightness = $bindable(75),
    volume = $bindable(55),
    onClose
  }: Props = $props();

  let ccEl: HTMLDivElement | null = $state(null);

  $effect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (ccEl && !ccEl.contains(event.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  });
</script>

{#snippet airdropIcon()}
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
    <circle cx="12" cy="12" r="2" />
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
      opacity="0.3"
    />
    <path
      d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
      opacity="0.5"
    />
  </svg>
{/snippet}

{#snippet focusIcon()}
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
    <circle cx="12" cy="12" r="10" opacity="0.2" />
    <circle cx="12" cy="12" r="6" opacity="0.5" />
    <circle cx="12" cy="12" r="3" />
  </svg>
{/snippet}

{#snippet stageManagerIcon()}
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
    <rect x="2" y="4" width="13" height="16" rx="2" opacity="0.5" />
    <rect x="9" y="4" width="13" height="16" rx="2" />
  </svg>
{/snippet}

{#snippet screenMirroringIcon()}
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
    <rect x="2" y="4" width="20" height="14" rx="2" />
    <path d="M8 20h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
{/snippet}

<div class="cc-panel" class:cc-panel--dark={!theme.isLightTheme} bind:this={ccEl}>
  <div class="cc-panel__context">
    <span class="cc-panel__context-icon">
      <Headphones size={12} />
    </span>
    <span class="cc-panel__context-label">Audio Routing Kit (ARK)</span>
  </div>

  <div class="cc-panel__grid">
    <section class="cc-tile cc-connectivity" aria-label="Connectivity">
      <button
        class="cc-connectivity__item"
        class:is-active={wifiState.enabled}
        type="button"
        onclick={wifiState.toggle}
      >
        <span class="cc-connectivity__icon" class:is-active={wifiState.enabled}>
          <Wifi size={14} />
        </span>
        <span class="cc-connectivity__text">
          <span class="cc-connectivity__title">Wi-Fi</span>
          <span class="cc-connectivity__subtitle">
            {wifiState.enabled ? (wifiState.connectedName ?? 'Not Connected') : 'Off'}
          </span>
        </span>
      </button>

      <button
        class="cc-connectivity__item"
        class:is-active={bluetooth}
        type="button"
        onclick={() => (bluetooth = !bluetooth)}
      >
        <span class="cc-connectivity__icon" class:is-active={bluetooth}>
          <Bluetooth size={14} />
        </span>
        <span class="cc-connectivity__text">
          <span class="cc-connectivity__title">Bluetooth</span>
          <span class="cc-connectivity__subtitle">{bluetooth ? 'On' : 'Off'}</span>
        </span>
      </button>

      <button
        class="cc-connectivity__item"
        class:is-active={airdrop}
        type="button"
        onclick={() => (airdrop = !airdrop)}
      >
        <span class="cc-connectivity__icon" class:is-active={airdrop}>
          {@render airdropIcon()}
        </span>
        <span class="cc-connectivity__text">
          <span class="cc-connectivity__title">AirDrop</span>
          <span class="cc-connectivity__subtitle">{airdrop ? 'Everyone' : 'Off'}</span>
        </span>
      </button>
    </section>

    <div class="cc-panel__side">
      <button
        class="cc-tile cc-tile--focus"
        class:is-active={focus}
        type="button"
        onclick={() => (focus = !focus)}
      >
        <span class="cc-tile__icon">
          {@render focusIcon()}
        </span>
        <span class="cc-tile__label">Focus</span>
      </button>

      <div class="cc-panel__utilities">
        <button
          class="cc-tile cc-tile--utility"
          class:is-active={stageManager}
          type="button"
          onclick={() => (stageManager = !stageManager)}
        >
          <span class="cc-tile__glyph">
            {@render stageManagerIcon()}
          </span>
          <span class="cc-tile__label">Stage Manager</span>
        </button>
        <button
          class="cc-tile cc-tile--utility"
          class:is-active={screenMirror}
          type="button"
          onclick={() => (screenMirror = !screenMirror)}
        >
          <span class="cc-tile__glyph">
            {@render screenMirroringIcon()}
          </span>
          <span class="cc-tile__label">Screen Mirroring</span>
        </button>
      </div>
    </div>
  </div>

  <div class="cc-panel__sliders">
    <section class="cc-tile cc-slider-tile">
      <div class="cc-slider-tile__header">
        <span class="cc-tile__label">Display</span>
      </div>
      <VerticalSlider value={brightness} icon={Sun} onChange={(value) => (brightness = value)} />
    </section>

    <section class="cc-tile cc-slider-tile">
      <div class="cc-slider-tile__header">
        <span class="cc-tile__label">Sound</span>
        <button class="cc-slider-tile__output" type="button" title="Output device" aria-label="Output device">
          <Radio size={14} />
        </button>
      </div>
      <VerticalSlider value={volume} icon={Headphones} onChange={(value) => (volume = value)} />
    </section>
  </div>

  <button class="cc-tile cc-recognition" type="button">
    <span class="cc-recognition__icon">
      <Activity size={16} />
    </span>
    <span class="cc-tile__label">Music Recognition</span>
  </button>

  <div class="cc-panel__quick-actions">
    <button
      class="cc-tile cc-quick-action"
      type="button"
      title={theme.isLightTheme ? 'Light Mode' : 'Dark Mode'}
      aria-label={theme.isLightTheme ? 'Light Mode' : 'Dark Mode'}
      onclick={theme.toggleTheme}
    >
      {#if theme.isLightTheme}
        <Sun size={18} />
      {:else}
        <Moon size={18} />
      {/if}
    </button>
    <button class="cc-tile cc-quick-action" type="button" title="Calculator" aria-label="Calculator" onclick={() => {}}>
      <Grid3x3 size={18} />
    </button>
    <button class="cc-tile cc-quick-action" type="button" title="Clock" aria-label="Clock" onclick={() => {}}>
      <Clock size={18} />
    </button>
    <button class="cc-tile cc-quick-action" type="button" title="Camera" aria-label="Camera" onclick={() => {}}>
      <Camera size={18} />
    </button>
  </div>
</div>

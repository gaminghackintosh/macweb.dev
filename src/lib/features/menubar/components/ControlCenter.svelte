<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

  import { windowManager } from '$lib/stores/windowManager.svelte';
  import { nowPlaying } from '$lib/stores/nowPlaying.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { wifiState } from '$lib/stores/wifi.svelte';
  import { bluetoothState } from '$lib/stores/bluetooth.svelte';
  import VerticalSlider from './VerticalSlider.svelte';

  interface Props {
    airdrop?: boolean;
    focus?: boolean;
    stageManager?: boolean;
    screenMirror?: boolean;
    brightness?: number;
    volume?: number;
    onClose: () => void;
    onOpenDisplay: () => void;
  }

  let {
    airdrop = $bindable(false),
    focus = $bindable(false),
    stageManager = $bindable(false),
    screenMirror = $bindable(false),
    brightness = $bindable(75),
    volume = $bindable(55),
    onClose,
    onOpenDisplay
  }: Props = $props();

  let ccEl: HTMLDivElement | null = $state(null);
  let previousVolume = 55;

  function toggleMute() {
    if (volume > 0) {
      previousVolume = volume;
      volume = 0;
    } else {
      volume = previousVolume;
    }
  }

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
  <div class="cc-glass-grid">
    <button class="cc-glass-button cc-glass-wifi" type="button"
      class:is-on={wifiState.enabled} aria-pressed={wifiState.enabled} onclick={wifiState.toggle}>
      <span class="cc-glass-icon"><UiIcon name="Wifi" size={19} /></span>
      <span class="cc-glass-copy"><strong>{t('Wi-Fi')}</strong>
        <small>{wifiState.enabled ? (wifiState.connectedName ?? t('Not Connected')) : t('Off')}</small>
      </span>
    </button>

    <div class="cc-glass-button cc-glass-music">
      <button class="cc-glass-music-open" type="button"
        onclick={() => { windowManager.openApp('music'); onClose(); }}>
        <span class="cc-glass-music-art">
          {#if nowPlaying.track?.artwork}
            <img src={nowPlaying.track.artwork} alt="" />
          {:else}
            <UiIcon name="EighthNote" size={24} />
          {/if}
        </span>
        <strong>{nowPlaying.track?.title ?? t('Music')}</strong>
        <small>{nowPlaying.track?.artist ?? t('Open Music')}</small>
      </button>
      {#if nowPlaying.controls}
        <div class="cc-glass-playback">
          <button type="button" aria-label={t('Previous')} onclick={nowPlaying.controls.previous}><UiIcon name="SkipBack" size={15} /></button>
          <button type="button" aria-label={nowPlaying.track?.playing ? t('Pause') : t('Play')} onclick={nowPlaying.controls.toggle}><UiIcon name={nowPlaying.track?.playing ? 'Pause' : 'Play'} size={16} /></button>
          <button type="button" aria-label={t('Next')} onclick={nowPlaying.controls.next}><UiIcon name="SkipForward" size={15} /></button>
        </div>
      {/if}
    </div>

    <button class="cc-glass-button cc-glass-round" type="button"
      class:is-on={bluetoothState.enabled} aria-label={t('Bluetooth')}
      aria-pressed={bluetoothState.enabled} onclick={bluetoothState.toggle}>
      <UiIcon name="Bluetooth" size={23} />
    </button>
    <button class="cc-glass-button cc-glass-round" type="button"
      class:is-on={airdrop} aria-label="AirDrop" aria-pressed={airdrop}
      onclick={() => (airdrop = !airdrop)}>
      {@render airdropIcon()}
    </button>

    <button class="cc-glass-button cc-glass-focus" type="button"
      class:is-on={focus} aria-pressed={focus} onclick={() => (focus = !focus)}>
      <span class="cc-glass-icon"><UiIcon name="Moon" size={18} /></span>
      <strong>{t('Focus')}</strong>
    </button>
    <button class="cc-glass-button cc-glass-round" type="button"
      class:is-on={stageManager} aria-label="Stage Manager" aria-pressed={stageManager}
      onclick={() => (stageManager = !stageManager)}>
      {@render stageManagerIcon()}
    </button>
    <button class="cc-glass-button cc-glass-round" type="button"
      class:is-on={screenMirror} aria-label="Screen Mirroring" aria-pressed={screenMirror}
      onclick={() => (screenMirror = !screenMirror)}>
      {@render screenMirroringIcon()}
    </button>
  </div>

  <div class="cc-panel__sliders">
    <section class="cc-tile cc-slider-tile cc-slider-tile--display">
      <button
        class="cc-slider-tile__header cc-slider-tile__header--action"
        type="button"
        title={t('Display settings')}
        aria-label={t('Display settings')}
        onclick={onOpenDisplay}
      >
        <span class="cc-tile__label">{t('Display')}</span>
      </button>

      <VerticalSlider value={brightness} icon="Sun" onChange={(value) => (brightness = value)} />
    </section>

    <section class="cc-tile cc-slider-tile cc-slider-tile--sound">
      <div class="cc-slider-tile__header">
        <span class="cc-tile__label">{t('Sound')}</span>
      </div>

      <div class="cc-slider__label">
        <VerticalSlider value={volume} icon="Headphones" onChange={(value) => (volume = value)} />

        <button
          class="cc-slider-tile__output"
          type="button"
          title={volume === 0 ? t('Unmute') : t('Mute')}
          aria-label={volume === 0 ? t('Unmute') : t('Mute')}
          onclick={toggleMute}
        >
          <UiIcon name={volume === 0 ? 'VolumeX' : 'Volume2'} size={14} />
        </button>
      </div>
    </section>
  </div>

  <div class="cc-glass-shortcuts">
    <button class="cc-glass-button cc-glass-round" type="button" aria-label={t('Display settings')} onclick={onOpenDisplay}><UiIcon name="Sun" size={21} /></button>
    <button class="cc-glass-button cc-glass-round" type="button" aria-label={t('Calculator')} onclick={() => { windowManager.openApp('calculator'); onClose(); }}><UiIcon name="Grid" size={21} /></button>
    <button class="cc-glass-button cc-glass-round" type="button" aria-label={t('Settings')} onclick={() => { windowManager.openApp('settings'); onClose(); }}><UiIcon name="SlidersHorizontal" size={21} /></button>
    <button class="cc-glass-button cc-glass-round" type="button" aria-label={t('Music')} onclick={() => { windowManager.openApp('music'); onClose(); }}><UiIcon name="EighthNote" size={21} /></button>
  </div>
</div>

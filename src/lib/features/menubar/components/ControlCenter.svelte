<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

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
      <UiIcon name="Headphones" size={12} />
    </span>
    <span class="cc-panel__context-label">Audio Routing Kit (ARK)</span>
  </div>

  <div class="cc-panel__grid">
    <section class="cc-tile cc-connectivity" aria-label={t('Connectivity')}>
      <button
        class="cc-connectivity__item"
        class:is-active={wifiState.enabled}
        type="button"
        onclick={wifiState.toggle}
      >
        <span class="cc-connectivity__icon" class:is-active={wifiState.enabled}>
          <UiIcon name="Wifi" size={14} />
        </span>
        <span class="cc-connectivity__text">
          <span class="cc-connectivity__title">{t("Wi-Fi")}</span>
          <span class="cc-connectivity__subtitle">
            {wifiState.enabled ? (wifiState.connectedName ?? t('Not Connected')) : t('Off')}
          </span>
        </span>
      </button>

      <button
        class="cc-connectivity__item"
        class:is-active={bluetoothState.enabled}
        type="button"
        onclick={bluetoothState.toggle}
      >
        <span class="cc-connectivity__icon" class:is-active={bluetoothState.enabled}>
          <UiIcon name="Bluetooth" size={14} />
        </span>
        <span class="cc-connectivity__text">
          <span class="cc-connectivity__title">{t("Bluetooth")}</span>
          <span class="cc-connectivity__subtitle">{bluetoothState.enabled ? t('On') : t('Off')}</span>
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
          title={t('Output device')}
          aria-label={t('Output device')}
        >
          <UiIcon name="Radio" size={28} />
        </button>
      </div>
    </section>
  </div>

  <button class="cc-tile cc-recognition" type="button">
    <span class="cc-recognition__icon">
      <UiIcon name="Activity" size={16} />
    </span>
    <span class="cc-tile__label">Music Recognition</span>
  </button>
</div>

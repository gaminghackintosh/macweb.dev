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

  // ── Close when clicking outside the panel ────────────────────────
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

<div class="cc-panel" class:dark-theme={!theme.isLightTheme} bind:this={ccEl}>
  <!-- ── ACTIVE AUDIO CONTEXT ── -->
  <div class="cc-now-context">
    <span class="cc-context-icon">
      <Headphones size={12} />
    </span>
    <span>Audio Routing Kit (ARK)</span>
  </div>

  <!-- ── CONNECTIVITY + FOCUS / STAGE MANAGER / SCREEN MIRRORING ── -->
  <div class="cc-grid-main">
    <div class="cc-card cc-card--connectivity">
      <div class="cc-conn-item" onclick={wifiState.toggle} role="presentation">
        <div class="cc-icon-circle" class:active-blue={wifiState.enabled}>
          <Wifi size={14} />
        </div>
        <div class="cc-conn-text">
          <span class="cc-label-main">Wi-Fi</span>
          <span class="cc-label-sub">
            {wifiState.enabled ? (wifiState.connectedName ?? 'Not Connected') : 'Off'}
          </span>
        </div>
      </div>

      <div class="cc-conn-item" onclick={() => (bluetooth = !bluetooth)} role="presentation">
        <div class="cc-icon-circle" class:active-blue={bluetooth}>
          <Bluetooth size={14} />
        </div>
        <div class="cc-conn-text">
          <span class="cc-label-main">Bluetooth</span>
          <span class="cc-label-sub">{bluetooth ? 'On' : 'Off'}</span>
        </div>
      </div>

      <div class="cc-conn-item" onclick={() => (airdrop = !airdrop)} role="presentation">
        <div class="cc-icon-circle" class:active-blue={airdrop}>
          {@render airdropIcon()}
        </div>
        <div class="cc-conn-text">
          <span class="cc-label-main">AirDrop</span>
          <span class="cc-label-sub">{airdrop ? 'Everyone' : 'Off'}</span>
        </div>
      </div>
    </div>

    <div class="cc-right-column">
      <button class="cc-focus-row" class:active-purple={focus} onclick={() => (focus = !focus)}>
        <div class="cc-icon-circle">
          {@render focusIcon()}
        </div>
        <span class="cc-label-main">Focus</span>
      </button>

      <div class="cc-utilities-row">
        <button
          class="cc-utility-square"
          class:active-opaque={stageManager}
          onclick={() => (stageManager = !stageManager)}
        >
          {@render stageManagerIcon()}
          <span class="cc-utility-label">Stage Manager</span>
        </button>
        <button
          class="cc-utility-square"
          class:active-opaque={screenMirror}
          onclick={() => (screenMirror = !screenMirror)}
        >
          {@render screenMirroringIcon()}
          <span class="cc-utility-label">Screen Mirroring</span>
        </button>
      </div>
    </div>
  </div>

  <!-- ── DISPLAY ── -->
  <div class="cc-card cc-card--slider-wrapper">
    <div class="cc-slider-header">
      <span class="cc-slider-title">Display</span>
    </div>
    <VerticalSlider value={brightness} icon={Sun} onChange={(value) => (brightness = value)} />
  </div>

  <!-- ── SOUND ── -->
  <div class="cc-card cc-card--slider-wrapper">
    <div class="cc-slider-header">
      <span class="cc-slider-title">Sound</span>
    </div>
    <div class="cc-sound-row">
      <VerticalSlider value={volume} icon={Headphones} onChange={(value) => (volume = value)} />
      <button class="cc-output-btn" title="Output device" aria-label="Output device">
        <Radio />
      </button>
    </div>
  </div>

  <!-- ── MUSIC RECOGNITION ── -->
  <button class="cc-shazam-row">
    <span class="cc-shazam-icon">
      <Activity size={16} />
    </span>
    <span class="cc-shazam-text">Music Recognition</span>
  </button>

  <!-- ── QUICK ACTIONS ── -->
  <div class="cc-quick-actions-shelf">
    <button
      class="cc-quick-action"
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
    <button class="cc-quick-action" title="Calculator" aria-label="Calculator" onclick={() => {}}>
      <Grid3x3 size={18} />
    </button>
    <button class="cc-quick-action" title="Clock" aria-label="Clock" onclick={() => {}}>
      <Clock size={18} />
    </button>
    <button class="cc-quick-action" title="Camera" aria-label="Camera" onclick={() => {}}>
      <Camera size={18} />
    </button>
  </div>
</div>

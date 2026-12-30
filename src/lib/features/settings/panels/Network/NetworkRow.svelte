<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

  import LockKeyholeIcon from '$lib/assets/icons/Settings_menuSections/Network_1/LockKeyhole.png';
  import PersonalHotspotIcon from '$lib/assets/icons/Settings_menuSections/Network_1/wi-fi_black.png';
  import SignalStrengthIcon from '$lib/assets/icons/menuBar/wi-fi.png'; // test ICON

  interface Props {
    name: string;
    secured: boolean;
    signal: number;
    connected: boolean;
    connecting?: boolean;
    menuOpen?: boolean;
    onMore?: (event: MouseEvent) => void;
    onConnect?: () => void;
    onDisconnect?: () => void;
    isHotspot?: boolean;
  }

  let {
    name,
    secured,
    signal,
    connected,
    connecting = false,
    menuOpen = false,
    onMore,
    onConnect,
    onDisconnect,
    isHotspot = false
  }: Props = $props();

  const signalOpacity = $derived(Math.max(0.35, Math.min(1, signal / 3)));
</script>

<div class="apple-list-row" class:is-connected={connected} class:is-menu-open={menuOpen}>
  <div class="row-left-content">
    <div class="checkmark-gutter" aria-hidden="true">
      {#if connected}
        <UiIcon name="Check" size={13} strokeWidth={2.5} />
      {/if}
    </div>
    <span class="apple-network-name">{name}</span>
  </div>

  <div class="row-right-content">
    {#if connecting}
      <span class="wifi-connecting-label">{t('Connecting…')}</span>
    {:else if !connected && onConnect}
      <button type="button" class="apple-btn-secondary apple-btn-hover-action" onclick={onConnect}>
        {t('Connect')}
      </button>
    {:else if connected && onDisconnect}
      <button
        type="button"
        class="apple-btn-secondary apple-btn-hover-action"
        onclick={onDisconnect}
      >
        {t('Disconnect')}
      </button>
    {/if}

    {#if secured}
      <span class="wifi-meta-icon" title="Secured network">
        <img src={LockKeyholeIcon} alt="" />
      </span>
    {/if}

    {#if isHotspot}
      <span class="wifi-meta-icon" title="Personal Hotspot">
        <img src={PersonalHotspotIcon} alt="" />
      </span>
    {:else}
      <span class="wifi-meta-icon" title={`Signal strength: ${signal}/3`}>
        <img src={SignalStrengthIcon} alt="" style={`opacity:${signalOpacity}`} />
      </span>
    {/if}

    {#if onMore}
      <button
        type="button"
        class="apple-icon-circle-btn"
        aria-label={`Options for ${name}`}
        aria-expanded={menuOpen}
        onclick={onMore}
      >
        <svg class="network-options-icon" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7.1" fill="none" stroke="currentColor" stroke-width="1.1" />
          <circle cx="4.7" cy="8" r="0.85" fill="currentColor" />
          <circle cx="8" cy="8" r="0.85" fill="currentColor" />
          <circle cx="11.3" cy="8" r="0.85" fill="currentColor" />
        </svg>
      </button>
    {/if}
  </div>
</div>

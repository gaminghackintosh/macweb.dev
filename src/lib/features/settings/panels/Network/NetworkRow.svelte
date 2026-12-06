<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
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
      <span class="wifi-connecting-label">Connecting…</span>
    {:else if !connected && onConnect}
      <button type="button" class="apple-btn-secondary apple-btn-hover-action" onclick={onConnect}>
        Connect
      </button>
    {:else if connected && onDisconnect}
      <button
        type="button"
        class="apple-btn-secondary apple-btn-hover-action"
        onclick={onDisconnect}
      >
        Disconnect
      </button>
    {/if}

    {#if secured}
      <span class="wifi-meta-icon" title="Secured network">
        <UiIcon name="LockKeyhole" size={13} strokeWidth={2} />
      </span>
    {/if}

    {#if isHotspot}
      <span class="wifi-meta-icon" title="Personal Hotspot">
        <UiIcon name="Link2" size={14} strokeWidth={2} />
      </span>
    {:else}
      <span class="wifi-meta-icon" title={`Signal strength: ${signal}/3`}>
        <UiIcon name="Wifi" size={15} strokeWidth={2} style={`opacity:${signalOpacity}`} />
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
        <UiIcon name="Ellipsis" size={13} strokeWidth={2.1} />
      </button>
    {/if}
  </div>
</div>


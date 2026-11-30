<script lang="ts">
  import UiIcon from '$lib/components/UiIcon.svelte';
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

<style>
  .apple-list-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 36px;
    padding: 6px 14px 6px 12px;
    transition: background-color 0.12s ease;
  }

  .apple-list-row:hover,
  .apple-list-row.is-menu-open {
    background: rgba(255, 255, 255, 0.035);
  }

  .row-left-content {
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
  }

  .checkmark-gutter {
    width: 24px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    color: rgba(255, 255, 255, 0.92);
  }

  .apple-network-name {
    font-size: 13px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.92);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .row-right-content {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .wifi-meta-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.84);
  }

  .wifi-connecting-label {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.55);
  }

  .apple-btn-hover-action {
    opacity: 0;
    pointer-events: none;
    padding: 2px 10px;
    height: 21px;
    font-size: 12px;
    border-radius: 5px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.92);
    cursor: pointer;
    transition:
      opacity 0.12s ease,
      background-color 0.12s ease;
  }

  .apple-list-row:hover .apple-btn-hover-action,
  .apple-list-row:focus-within .apple-btn-hover-action {
    opacity: 1;
    pointer-events: auto;
  }

  .apple-btn-hover-action:hover {
    background: rgba(255, 255, 255, 0.22);
  }

  .apple-icon-circle-btn {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 1.25px solid rgba(255, 255, 255, 0.52);
    background: transparent;
    color: rgba(255, 255, 255, 0.85);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;
    transition:
      background-color 0.12s ease,
      border-color 0.12s ease;
  }

  .apple-icon-circle-btn:hover,
  .apple-list-row.is-menu-open .apple-icon-circle-btn {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.85);
    color: #fff;
  }

  :global(.light-theme) .apple-list-row:hover,
  :global(.light-theme) .apple-list-row.is-menu-open {
    background: rgba(0, 0, 0, 0.035);
  }
</style>

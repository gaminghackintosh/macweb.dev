<script lang="ts">
  import CheckmarkIcon from '../../SettingsIcons/CheckmarkIcon.svelte';
  import HotspotLinkIcon from '../../SettingsIcons/HotspotLinkIcon.svelte';
  import LockIcon from '../../SettingsIcons/LockIcon.svelte';
  import MoreIcon from '../../SettingsIcons/MoreIcon.svelte';
  import WifiSignalIcon from '../../SettingsIcons/WifiSignalIcon.svelte';

  interface Props {
    name: string;
    secured: boolean;
    signal: number;
    connected: boolean;
    onMore?: () => void;
    onConnect?: () => void;
    isHotspot?: boolean;
  }

  let { name, secured, signal, connected, onMore, onConnect, isHotspot = false }: Props = $props();
</script>

<div class="apple-list-row">
  <div class="row-left-content">
    <div class="checkmark-gutter">
      {#if connected}<CheckmarkIcon />{/if}
    </div>
    <span class="apple-network-name">{name}</span>
  </div>
  <div class="row-right-content">
    {#if onConnect}
      <button class="apple-btn-secondary" onclick={onConnect}>Connect</button>
    {/if}
    {#if secured}<LockIcon />{/if}
    {#if isHotspot}
      <HotspotLinkIcon />
    {:else}
      <WifiSignalIcon level={signal} />
    {/if}
    {#if onMore}
      <button class="apple-icon-circle-btn" onclick={onMore}>
        <MoreIcon />
      </button>
    {/if}
  </div>
</div>

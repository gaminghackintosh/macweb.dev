<script lang="ts">
  import CheckmarkIcon from './SettingsIcons/CheckmarkIcon.svelte';
  import DisconnectedIcon from './SettingsIcons/DisconnectedIcon.svelte';
  import HotspotLinkIcon from './SettingsIcons/HotspotLinkIcon.svelte';
  import LockIcon from './SettingsIcons/LockIcon.svelte';
  import MoreIcon from './SettingsIcons/MoreIcon.svelte';
  import SpinnerIcon from './SettingsIcons/SpinnerIcon.svelte';
  import WifiSignalIcon from './SettingsIcons/WifiSignalIcon.svelte';

  type IconName = 'lock' | 'checkmark' | 'more' | 'wifi' | 'spinner' | 'hotspot' | 'disconnected';

  interface Props {
    name: IconName;
    level?: number;
  }

  let { name, level = 0 }: Props = $props();
</script>

{#if name === 'lock'}
  <LockIcon />
{:else if name === 'checkmark'}
  <CheckmarkIcon />
{:else if name === 'more'}
  <MoreIcon />
{:else if name === 'wifi'}
  <WifiSignalIcon {level} />
{:else if name === 'spinner'}
  <SpinnerIcon />
{:else if name === 'hotspot'}
  <HotspotLinkIcon />
{:else if name === 'disconnected'}
  <DisconnectedIcon />
{/if}

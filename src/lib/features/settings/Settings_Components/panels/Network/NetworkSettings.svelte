<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import PageHeading from '../../PageHeading.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
</script>

{#snippet wifiIcon()}
  <UiIcon name="Wifi" size={15} strokeWidth={2.3} />
{/snippet}

{#snippet vpnIcon()}
  <UiIcon name="LockKeyhole" size={15} strokeWidth={2.1} />
{/snippet}

{#snippet firewallIcon()}
  <UiIcon name="ShieldCheck" size={15} strokeWidth={2.1} />
{/snippet}

{#snippet ethernetIcon()}
  <UiIcon name="Globe" size={15} strokeWidth={2.1} />
{/snippet}

{#snippet bridgeIcon()}
  <UiIcon name="Columns3" size={15} strokeWidth={2.1} />
{/snippet}

{#snippet connected()}
  <span class="ms-status ms-status--on">Connected</span>
{/snippet}

{#snippet inactive()}
  <span class="ms-status">Not Connected</span>
{/snippet}

<SettingsPanel title="Network" icon="network">
  <div class="network-settings-wrapper system-settings-page">
    <PageHeading title="Network" />

    <SettingsGroup class="ms-group">
      <SettingsRow label="Wi-Fi" chevron icon={wifiIcon} iconBg="#0a84ff">
        {@render connected()}
      </SettingsRow>
      <div class="sg-divider"></div>
      <SettingsRow label="VPN" chevron icon={vpnIcon} iconBg="#5e5ce6">
        {@render inactive()}
      </SettingsRow>
      <div class="sg-divider"></div>
      <SettingsRow label="Firewall" chevron icon={firewallIcon} iconBg="#ff453a">
        {@render inactive()}
      </SettingsRow>
    </SettingsGroup>

    <SettingsGroup label="Other Services" class="ms-group">
      <SettingsRow label="Ethernet" chevron icon={ethernetIcon} iconBg="#8e8e93">
        {@render inactive()}
      </SettingsRow>
      <div class="sg-divider"></div>
      <SettingsRow label="Thunderbolt Bridge" chevron icon={bridgeIcon} iconBg="#8e8e93">
        {@render inactive()}
      </SettingsRow>
    </SettingsGroup>
  </div>
</SettingsPanel>

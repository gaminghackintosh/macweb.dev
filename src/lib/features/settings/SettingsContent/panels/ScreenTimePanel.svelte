<script lang="ts">
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/Settings_Components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/Settings_Components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/Settings_Components/ToggleSwitch.svelte';
  import PageHeading from '$lib/features/settings/Settings_Components/PageHeading.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  let limitUsage = $state(false);
  let shareAcrossDevices = $state(true);
  let lockSettings = $state(false);

  const sections: { label: string; rows: { label: string; icon: IconName; color: string }[] }[] = [
    {
      label: 'Activity',
      rows: [
        { label: 'Activity in Apps & Websites', icon: 'Columns3', color: '#0a84ff' },
        { label: 'Distance from Screen', icon: 'Monitor', color: '#ff9f0a' }
      ]
    },
    {
      label: 'Communication',
      rows: [
        { label: 'Communication Limits', icon: 'UsersRound', color: '#5e5ce6' },
        { label: 'Communication Safety', icon: 'ShieldCheck', color: '#ff453a' }
      ]
    },
    {
      label: 'Restrictions',
      rows: [{ label: 'Content & Privacy', icon: 'LockKeyhole', color: '#30d158' }]
    }
  ];
</script>

<SettingsPanel title="Screen Time" icon="screentime">
  <div class="system-settings-page">
    <PageHeading title="Screen Time" />

    <p class="ms-intro">
      Get statistics about your screen time and set limits as needed. Adults can also set up
      parental controls.
    </p>

    <SettingsGroup class="ms-group">
      <ToggleSwitch
        label="Limit Usage"
        checked={limitUsage}
        onChange={() => (limitUsage = !limitUsage)}
      />
    </SettingsGroup>

    {#each sections as section (section.label)}
      <SettingsGroup label={section.label} class="ms-group">
        {#each section.rows as row, index (row.label)}
          <SettingsRow label={row.label} chevron onClick={() => {}} iconBg={row.color}>
            {#snippet icon()}
              <UiIcon name={row.icon} size={15} strokeWidth={2.1} />
            {/snippet}
          </SettingsRow>
          {#if index < section.rows.length - 1}
            <div class="sg-divider"></div>
          {/if}
        {/each}
      </SettingsGroup>
    {/each}

    <SettingsGroup class="ms-group">
      <ToggleSwitch
        label="Share Across Devices"
        description="You can turn this on on any device signed in to iCloud to sync your Screen Time settings."
        checked={shareAcrossDevices}
        onChange={() => (shareAcrossDevices = !shareAcrossDevices)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Lock Screen Time Settings"
        description="Use a passcode to secure your Screen Time settings."
        checked={lockSettings}
        onChange={() => (lockSettings = !lockSettings)}
      />
    </SettingsGroup>
  </div>
</SettingsPanel>

<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/components/ToggleSwitch.svelte';

  let items = $state([
    { name: 'Finder', kind: 'Open at Login', enabled: true },
    { name: 'ControlCenter', kind: 'Background Item', enabled: false }
  ]);
</script>

<SettingsPanel title="Login Items & Extensions" icon="loginitems" description="Manage apps that open automatically and system extensions.">
  <SettingsGroup label="Open at Login" class="ms-group">
    {#each items as item, index (item.name)}
      {#if index > 0}<div class="sg-divider"></div>{/if}
      <SettingsRow label={item.name} description={item.kind}>
        <ToggleSwitch checked={item.enabled} onChange={() => (item.enabled = !item.enabled)} />
      </SettingsRow>
    {/each}
  </SettingsGroup>
  <SettingsGroup label="Extensions" class="ms-group">
    <SettingsRow label="Quick Actions" value="On" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="File Providers" value="None" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

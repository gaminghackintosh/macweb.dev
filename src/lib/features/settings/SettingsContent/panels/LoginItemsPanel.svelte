<script lang="ts">
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/Settings_Components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/Settings_Components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/Settings_Components/ToggleSwitch.svelte';

  let items = $state([
    { name: 'Finder', kind: 'Open at login', enabled: true },
    { name: 'ControlCenter', kind: 'Background item', enabled: false }
  ]);
  let extensions = $state([
    { name: 'Quick Actions', kind: 'Finder extension', enabled: true },
    { name: 'Share Menu', kind: 'Sharing extension', enabled: true }
  ]);
</script>

<SettingsPanel
  title="Login Items & Extensions"
  description="Set apps and documents to open automatically when you log in, and manage extensions."
  icon="loginitems"
>
  <SettingsGroup label="Login Items">
    {#each items as item, index (item.name)}
      {#if index > 0}<div class="sg-divider"></div>{/if}
      <SettingsRow label={item.name} description={item.kind}>
        <ToggleSwitch
          label=""
          checked={item.enabled}
          onChange={() => (item.enabled = !item.enabled)}
        />
      </SettingsRow>
    {/each}
  </SettingsGroup>

  <SettingsGroup label="Extensions">
    {#each extensions as item, index (item.name)}
      {#if index > 0}<div class="sg-divider"></div>{/if}
      <SettingsRow label={item.name} description={item.kind}>
        <ToggleSwitch
          label=""
          checked={item.enabled}
          onChange={() => (item.enabled = !item.enabled)}
        />
      </SettingsRow>
    {/each}
  </SettingsGroup>
</SettingsPanel>

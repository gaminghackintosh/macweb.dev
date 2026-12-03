<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/components/ToggleSwitch.svelte';

  let suggestions = $state(true);
  let webSearch = $state(true);
</script>

<SettingsPanel
  title="Spotlight"
  description="Spotlight searches your Mac and the web. Choose what appears in search results."
  icon="spotlight"
>
  <SettingsGroup label="Search Results" class="ms-group">
    <SettingsRow label="Applications" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Documents" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Spotlight Suggestions"
      description="Show suggestions from the internet"
      checked={suggestions}
      onChange={() => (suggestions = !suggestions)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Allow Web Search"
      checked={webSearch}
      onChange={() => (webSearch = !webSearch)}
    />
  </SettingsGroup>
</SettingsPanel>

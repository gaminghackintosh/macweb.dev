<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let language = $state('English');
  let timezone = $state('UTC');
  let autoTZ = $state(true);
</script>

<SettingsPanel
  title="General"
  description="Manage your overall setup and preferences for Mac, such as software updates, device language, AirDrop, and more."
  icon="settings"
>
  <SettingsGroup label="Language & Region">
    <SettingsRow label="Language">
      <select class="ctrl-select" bind:value={language}>
        <option>English</option>
        <option>Русский</option>
        <option>Español</option>
        <option>Deutsch</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Time Zone">
      <select class="ctrl-select" bind:value={timezone}>
        <option>UTC</option>
        <option>America/New_York</option>
        <option>Europe/Moscow</option>
        <option>Asia/Tokyo</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Set Time Zone Automatically"
      description="Uses your current location"
      checked={autoTZ}
      onChange={() => (autoTZ = !autoTZ)}
    />
  </SettingsGroup>

  <SettingsGroup label="System">
    <SettingsRow label="Software Update" chevron onClick={() => {}}>
      <span class="sr-badge sr-badge--blue">Up to Date</span>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Date & Time" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Storage" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

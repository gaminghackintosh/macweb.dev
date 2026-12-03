<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let askSiri = $state(true);
  let language = $state('English');
</script>

<SettingsPanel
  title="Apple Intelligence & Siri"
  description="Ask Siri to open apps, find files, send messages, and more. Use Apple Intelligence to write and edit."
  icon="appleintelligence"
>
  <SettingsGroup label="Siri" class="ms-group">
    <ToggleSwitch
      label="Ask Siri"
      description="Enable Siri assistant"
      checked={askSiri}
      onChange={() => (askSiri = !askSiri)}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Language">
      <select class="ctrl-select ms-select" bind:value={language}>
        <option>English</option>
        <option>Русский</option>
        <option>Español</option>
        <option>Deutsch</option>
        <option>Français</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Siri Voice">
      <select class="ctrl-select ms-select">
        <option>Voice 1</option>
        <option>Voice 2</option>
        <option>Voice 3</option>
        <option>Voice 4</option>
      </select>
    </SettingsRow>
  </SettingsGroup>

  <SettingsGroup label="Spotlight" class="ms-group">
    <SettingsRow label="Spotlight Suggestions" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Search Results" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

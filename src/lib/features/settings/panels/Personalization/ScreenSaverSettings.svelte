<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Screen Saver" icon="screensaver" description="Choose a screen saver and when it starts.">
  <SettingsGroup label="Screen Saver" class="ms-group">
    <SettingsRow label="Screen Saver" value="Flurry" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Start after" value="5 minutes" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Show with clock" checked={true} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>

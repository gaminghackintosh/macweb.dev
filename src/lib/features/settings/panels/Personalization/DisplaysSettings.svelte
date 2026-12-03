<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';

  let brightness = $state(75);
</script>

<SettingsPanel title="Displays" icon="display" description="Adjust display brightness, resolution, and refresh rate.">
  <SettingsGroup label="Display" class="ms-group">
    <SettingsRow label="Brightness">
      <input type="range" class="ms-slider ms-slider--inline" min="0" max="100" bind:value={brightness} style={`--ms-volume:${brightness}%`} />
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Resolution" value="Default" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Refresh Rate" value="60 Hz" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

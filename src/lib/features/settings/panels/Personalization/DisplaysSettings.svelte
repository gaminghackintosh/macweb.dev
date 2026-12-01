<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';

  let brightness = $state(75);
  let resolution = $state('default');
</script>

<SettingsPanel title="Displays" icon="display">
  <SettingsGroup label="Settings">
    <SettingsRow label="Brightness">
      <input type="range" class="ctrl-range" min="0" max="100" bind:value={brightness} />
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Resolution">
      <select class="ctrl-select" bind:value={resolution}>
        <option value="default">Default</option>
        <option value="scaled">Scaled</option>
        <option value="low">Low Resolution</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Refresh Rate">
      <select class="ctrl-select">
        <option>60Hz</option>
        <option>120Hz</option>
        <option>144Hz</option>
      </select>
    </SettingsRow>
  </SettingsGroup>
</SettingsPanel>

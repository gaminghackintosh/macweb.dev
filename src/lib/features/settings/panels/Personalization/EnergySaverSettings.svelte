<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel
  title="Battery"
  description="Monitor battery health and optimize charging to extend battery life."
  icon="battery"
>
  <SettingsGroup label="Battery" class="ms-group">
    <ToggleSwitch label="Low Power Mode" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Turn display off after">
      <select class="ctrl-select ms-select">
        <option>1 minute</option>
        <option>5 minutes</option>
        <option>10 minutes</option>
        <option>15 minutes</option>
        <option>Never</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Optimized Charging" checked={false} onChange={() => {}} />
  </SettingsGroup>

  <SettingsGroup label="Battery Health" class="ms-group">
    <SettingsRow label="Maximum Capacity" value="Normal" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

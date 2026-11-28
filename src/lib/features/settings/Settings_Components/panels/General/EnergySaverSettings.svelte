<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Energy Saver" icon="energysaver">
  <SettingsGroup label="Power Saving">
    <ToggleSwitch label="Low Power Mode" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Turn display off after">
      <select class="ctrl-select">
        <option>1 minute</option>
        <option>5 minutes</option>
        <option>10 minutes</option>
        <option>15 minutes</option>
        <option>Never</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Power nap" checked={false} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>

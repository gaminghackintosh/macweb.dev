<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Lock Screen" icon="lockscreen">
  <SettingsGroup label="Lock Screen" class="ms-group">
    <SettingsRow label="Turn display off on battery after">
      <select class="ctrl-select ms-select">
        <option>1 minute</option>
        <option>5 minutes</option>
        <option>10 minutes</option>
        <option>15 minutes</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Turn display off on power adapter after">
      <select class="ctrl-select ms-select">
        <option>1 minute</option>
        <option>5 minutes</option>
        <option>10 minutes</option>
        <option>15 minutes</option>
        <option>Never</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show lock screen after sleep or screen saver"
      checked={true}
      onChange={() => {}}
    />
  </SettingsGroup>
</SettingsPanel>

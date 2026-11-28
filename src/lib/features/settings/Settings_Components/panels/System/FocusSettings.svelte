<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Focus" icon="focus">
  <SettingsGroup label="Focus Modes">
    <ToggleSwitch label="Do Not Disturb" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Personal" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Work" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Sleep" checked={false} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>

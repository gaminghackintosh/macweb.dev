<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let btMode = $state(false);
  let vibration = $state(true);
  let notifs = $state(true);
</script>

<SettingsPanel
  title="Game Controllers"
  description="Configure connected game controllers and settings"
  icon="trackpad"
>
  <SettingsGroup label="Connected Controllers">
    <SettingsRow label="No controllers detected" value="—" />
  </SettingsGroup>
  <SettingsGroup label="Settings">
    <ToggleSwitch
      label="Bluetooth Gaming Mode"
      checked={btMode}
      onChange={() => (btMode = !btMode)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Controller Vibrations"
      checked={vibration}
      onChange={() => (vibration = !vibration)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show Controller Notifications"
      checked={notifs}
      onChange={() => (notifs = !notifs)}
    />
  </SettingsGroup>
</SettingsPanel>

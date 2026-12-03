<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let btMode = $state(false);
  let vibration = $state(true);
  let notifs = $state(true);
</script>

<SettingsPanel
  title="Game Controllers"
  description="Configure connected game controllers and settings"
  icon="trackpad"
>
  <SettingsGroup label="Connected Controllers" class="ms-group">
    <SettingsRow label="No controllers detected" value="—" />
  </SettingsGroup>
  <SettingsGroup label="Settings" class="ms-group">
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

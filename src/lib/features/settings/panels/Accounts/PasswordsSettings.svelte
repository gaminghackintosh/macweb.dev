<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let autoFill = $state(true);
  let faceId = $state(false);
  let strong = $state(true);
  let monitor = $state(true);
</script>

<SettingsPanel
  title="Passwords"
  description="Manage saved passwords and password security settings"
  icon="passwords"
>
  <SettingsGroup class="ms-group">
    <SettingsRow label="Saved Passwords" chevron onClick={() => {}}>
      <span class="sr-badge sr-badge--gray">View All</span>
    </SettingsRow>
  </SettingsGroup>
  <SettingsGroup label="AutoFill & Security" class="ms-group">
    <ToggleSwitch
      label="AutoFill Passwords"
      checked={autoFill}
      onChange={() => (autoFill = !autoFill)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Use Face ID for Passwords"
      checked={faceId}
      onChange={() => (faceId = !faceId)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Generate Strong Passwords"
      checked={strong}
      onChange={() => (strong = !strong)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Detect Leaked Passwords"
      description="Notifies you if your passwords appear in data leaks"
      checked={monitor}
      onChange={() => (monitor = !monitor)}
    />
  </SettingsGroup>
</SettingsPanel>

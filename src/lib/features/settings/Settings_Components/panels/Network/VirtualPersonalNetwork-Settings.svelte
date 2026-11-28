<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let vpn = $state(false);
</script>

<SettingsPanel title="VPN" icon="vpn">
  <SettingsGroup>
    <ToggleSwitch
      label="VPN"
      description={vpn ? 'Connected' : 'Disconnected'}
      checked={vpn}
      onChange={() => (vpn = !vpn)}
    />
  </SettingsGroup>
  <SettingsGroup label="Configuration">
    <SettingsRow label="Server" value="Not configured" />
    <div class="sg-divider"></div>
    <SettingsRow label="Encryption" value="AES-256" />
    <div class="sg-divider"></div>
    <SettingsRow label="Configure VPN" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

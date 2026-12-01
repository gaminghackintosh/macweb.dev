<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Game Center" icon="gamecenter">
  <SettingsGroup label="Game Center">
    <ToggleSwitch label="Enable Game Center" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <div class="settings-info" style="padding: 20px; text-align: center">
      <div style="font-size: 48px; margin-bottom: 10px">🎮</div>
      <p style="color: #666">Sign in to Game Center to play games with friends</p>
    </div>
  </SettingsGroup>
</SettingsPanel>

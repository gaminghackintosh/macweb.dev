<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let dockSize = $state(50);
  let magnification = $state(false);
  let autoHide = $state(false);
  let showStacks = $state(true);
</script>

<SettingsPanel title="Desktop & Dock" icon="desktopdock" description="Control Dock behavior and desktop organization.">
  <SettingsGroup label="Dock" class="ms-group">
    <SettingsRow label="Size">
      <input type="range" class="ms-slider ms-slider--inline" min="1" max="100" bind:value={dockSize} style={`--ms-volume:${dockSize}%`} />
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Magnification" checked={magnification} onChange={() => (magnification = !magnification)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Automatically hide and show the Dock" checked={autoHide} onChange={() => (autoHide = !autoHide)} />
  </SettingsGroup>

  <SettingsGroup label="Desktop" class="ms-group">
    <ToggleSwitch label="Show Stacks" checked={showStacks} onChange={() => (showStacks = !showStacks)} />
    <div class="sg-divider"></div>
    <SettingsRow label="Sort by" value="Name" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

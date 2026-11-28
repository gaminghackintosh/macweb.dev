<script lang="ts">
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/Settings_Components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/Settings_Components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/Settings_Components/ToggleSwitch.svelte';

  let tapToClick = $state(true);
  let natural = $state(true);
  let threeFinger = $state(false);
</script>

<SettingsPanel
  title="Trackpad"
  description="Configure gestures, tapping, and scrolling for your trackpad."
  icon="trackpad"
>
  <SettingsGroup label="Point & Click">
    <ToggleSwitch
      label="Tap to click"
      checked={tapToClick}
      onChange={() => (tapToClick = !tapToClick)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Three-finger drag"
      checked={threeFinger}
      onChange={() => (threeFinger = !threeFinger)}
    />
  </SettingsGroup>

  <SettingsGroup label="Scroll & Zoom">
    <ToggleSwitch
      label="Natural scrolling"
      description="Content moves in the direction of your fingers"
      checked={natural}
      onChange={() => (natural = !natural)}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Scrolling speed" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

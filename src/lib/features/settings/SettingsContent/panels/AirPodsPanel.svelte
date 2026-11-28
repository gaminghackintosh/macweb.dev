<script lang="ts">
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/Settings_Components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/Settings_Components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/Settings_Components/ToggleSwitch.svelte';

  let noiseCancellation = $state(true);
  let automaticEarDetection = $state(true);
</script>

<SettingsPanel
  title="AirPods Pro"
  description="Manage sound, controls, and battery for your AirPods Pro."
  icon="airpods"
>
  <SettingsGroup label="AirPods Pro">
    <SettingsRow label="Battery" value="84%" />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Noise Cancellation"
      checked={noiseCancellation}
      onChange={() => (noiseCancellation = !noiseCancellation)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Automatic Ear Detection"
      checked={automaticEarDetection}
      onChange={() => (automaticEarDetection = !automaticEarDetection)}
    />
  </SettingsGroup>

  <SettingsGroup label="Microphone">
    <SettingsRow label="Microphone" value="Automatic" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

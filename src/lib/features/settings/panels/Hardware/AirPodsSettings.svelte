<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/components/ToggleSwitch.svelte';

  let noiseCancellation = $state(true);
  let automaticEarDetection = $state(true);
</script>

<SettingsPanel
  title="AirPods Pro"
  description="Manage sound, controls, and battery for your AirPods Pro."
  icon="airpods"
>
  <SettingsGroup label="AirPods Pro" class="ms-group">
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

  <SettingsGroup label="Microphone" class="ms-group">
    <SettingsRow label="Microphone" value="Automatic" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

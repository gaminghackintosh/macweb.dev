<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let speed = $state(50);
  let natural = $state(true);
  let secondary = $state(true);
  let acceleration = $state(true);
</script>

<SettingsPanel
  title="Mouse"
  description="Adjust tracking speed, scrolling, and click options"
  icon="mouse"
>
  <SettingsGroup label="Tracking" class="ms-group">
    <SettingsRow label="Tracking Speed">
      <input type="range" min="1" max="100" bind:value={speed} class="ctrl-slider" />
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Mouse Acceleration"
      checked={acceleration}
      onChange={() => (acceleration = !acceleration)}
    />
  </SettingsGroup>
  <SettingsGroup label="Scrolling" class="ms-group">
    <ToggleSwitch
      label="Natural Scroll Direction"
      description="Scroll content in the direction of finger movement"
      checked={natural}
      onChange={() => (natural = !natural)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Secondary Click"
      checked={secondary}
      onChange={() => (secondary = !secondary)}
    />
  </SettingsGroup>
</SettingsPanel>

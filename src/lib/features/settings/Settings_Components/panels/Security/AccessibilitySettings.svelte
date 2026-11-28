<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let voiceOver = $state(false);
  let zoom = $state(false);
  let contrast = $state(false);
  let reduceMotion = $state(true);
  let stickyKeys = $state(false);
</script>

<SettingsPanel title="Accessibility" description="Vision, motor, hearing, and other assistive features" icon="accessibility">
  <SettingsGroup label="Vision">
    <ToggleSwitch label="VoiceOver" description="Use spoken descriptions of interface elements" checked={voiceOver} onChange={() => (voiceOver = !voiceOver)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Zoom" description="Use keyboard shortcuts or scroll gestures to zoom" checked={zoom} onChange={() => (zoom = !zoom)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Increase Contrast" description="Increase contrast for better visibility" checked={contrast} onChange={() => (contrast = !contrast)} />
  </SettingsGroup>
  <SettingsGroup label="Motor">
    <ToggleSwitch label="Reduce Motion" description="Limit motion effects throughout the system" checked={reduceMotion} onChange={() => (reduceMotion = !reduceMotion)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Sticky Keys" description="Press modifier keys one at a time" checked={stickyKeys} onChange={() => (stickyKeys = !stickyKeys)} />
  </SettingsGroup>
</SettingsPanel>

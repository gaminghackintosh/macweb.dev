<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let screenSaver = $state('flurry');
  let delay = $state('5');
</script>

<SettingsPanel
  title="Screen Saver"
  description="Choose a screen saver and when to activate it."
  icon="screensaver"
>
  <SettingsGroup label="Screen Saver">
    <SettingsRow label="Screen Saver">
      <select class="ctrl-select" bind:value={screenSaver}>
        <option value="flurry">Flurry</option>
        <option value="arabesque">Arabesque</option>
        <option value="message">Message</option>
        <option value="photos">Photos</option>
        <option value="none">None</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Start after">
      <select class="ctrl-select" bind:value={delay}>
        <option value="1">1 minute</option>
        <option value="5">5 minutes</option>
        <option value="10">10 minutes</option>
        <option value="15">15 minutes</option>
        <option value="30">30 minutes</option>
        <option value="60">1 hour</option>
        <option value="never">Never</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show with clock"
      description="Display clock over screen saver"
      checked={true}
      onChange={() => {}}
    />
  </SettingsGroup>
</SettingsPanel>

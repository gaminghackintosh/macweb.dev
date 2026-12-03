<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let keyRepeat = $state('fast');
  let delay = $state('short');
</script>

<SettingsPanel
  title="Keyboard"
  description="Adjust keyboard settings including key repeat, delay, and text input."
  icon="keyboard"
>
  <SettingsGroup label="Keyboard" class="ms-group">
    <SettingsRow label="Key Repeat">
      <select class="ctrl-select ms-select" bind:value={keyRepeat}>
        <option value="fast">Fast</option>
        <option value="medium-fast">Medium Fast</option>
        <option value="medium">Medium</option>
        <option value="slow">Slow</option>
        <option value="off">Off</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Delay Until Repeat">
      <select class="ctrl-select ms-select" bind:value={delay}>
        <option value="short">Short</option>
        <option value="medium-short">Medium Short</option>
        <option value="medium">Medium</option>
        <option value="long">Long</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Show Input menu in menu bar" checked={true} onChange={() => {}} />
  </SettingsGroup>

  <SettingsGroup label="Text Input" class="ms-group">
    <SettingsRow label="Edit..." chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Input Sources" chevron onClick={() => {}} />
  </SettingsGroup>

  <SettingsGroup label="Shortcuts" class="ms-group">
    <SettingsRow label="Keyboard Shortcuts..." chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

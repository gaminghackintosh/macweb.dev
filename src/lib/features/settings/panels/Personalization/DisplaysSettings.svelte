<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let resolution = $state('Default');
  let brightness = $state(75);
  let autoBrightness = $state(true);
  let trueTone = $state(true);
  let colorProfile = $state('Color LCD');
  let connectedTV = $state('Ask What to Show');
</script>

<SettingsPanel title="Displays" class="displays-settings-page">
  <div class="tahoe-card display-preview-card">
    <div class="display-preview-surface">
      <span class="display-preview-glow"></span>
    </div>
    <span class="display-preview-stand"></span>
    <span class="display-preview-name">Built-in Display</span>
  </div>

  <div class="tahoe-card display-resolution-card">
    <div class="display-resolution-row" role="group" aria-label="Display resolution">
      {#each ['Larger Text', 'Default', 'More Space'] as option, i (option)}
        <button
          type="button"
          class="display-resolution-option{resolution === option ? ' is-selected' : ''}"
          onclick={() => (resolution = option)}
        >
          <span class="display-resolution-thumb display-resolution-thumb--{i}"></span>
          <span class="display-resolution-label">{option}</span>
        </button>
      {/each}
    </div>
  </div>

  <div class="tahoe-card">
    <div class="appearance-row">
      <span class="appearance-row__title">Brightness</span>
      <input
        type="range"
        class="ms-slider ms-slider--inline"
        min="0"
        max="100"
        bind:value={brightness}
        style={`--ms-volume:${brightness}%`}
      />
    </div>
    <div class="tahoe-divider"></div>
    <ToggleSwitch
      label="Automatically adjust brightness"
      checked={autoBrightness}
      onChange={() => (autoBrightness = !autoBrightness)}
    />
    <div class="tahoe-divider"></div>
    <ToggleSwitch
      label="True Tone"
      description="Automatically adapt display to make colors appear consistent in different ambient lighting conditions."
      checked={trueTone}
      onChange={() => (trueTone = !trueTone)}
    />
  </div>

  <div class="tahoe-card">
    <SettingsRow label="Color profile">
      <select class="ctrl-select ms-select" bind:value={colorProfile}>
        <option>Color LCD</option>
        <option>Apple RGB</option>
        <option>sRGB IEC61966-2.1</option>
        <option>Display P3</option>
      </select>
    </SettingsRow>
  </div>

  <div class="tahoe-card">
    <SettingsRow label="When connected to TV">
      <select class="ctrl-select ms-select" bind:value={connectedTV}>
        <option>Ask What to Show</option>
        <option>Mirror Built-in Display</option>
        <option>Extend Display</option>
      </select>
    </SettingsRow>
    <div class="tahoe-divider"></div>
    <div class="display-arrange-row">
      <button type="button" class="tahoe-link-button">Arrange...</button>
      <button type="button" class="display-add-button" aria-label="Add display">+</button>
    </div>
  </div>
</SettingsPanel>

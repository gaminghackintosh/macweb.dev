<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import PageHeading from '../../PageHeading.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';

  const outputDevices = ['Mac mini Speakers', 'LG ULTRAWIDE', 'BoomAudio'];
  const inputDevices = ['Built-in', 'HDMI', 'Virtual'];

  let alertSound = $state('Crystal');
  let playOnStartup = $state(true);
  let playInterfaceSounds = $state(true);
  let playOnVolumeChange = $state(true);
  let outputDevice = $state('Mac mini Speakers');
  let inputDevice = $state('Built-in');
  let outputVolume = $state(75);
</script>

<SettingsPanel title="Sound" icon="sound">
  <div class="system-settings-page">
    <PageHeading title="Sound" />

    <SettingsGroup label="Sound Effects" class="ms-group">
      <div class="ms-field-row">
        <label class="ms-field-row__label" for="alert-sound">Alert sound</label>
        <select id="alert-sound" class="ctrl-select ms-select" bind:value={alertSound}>
          <option value="Crystal">Crystal</option>
          <option value="BoomAudio">BoomAudio</option>
          <option value="Ping">Ping</option>
        </select>
      </div>
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Play sound on startup"
        checked={playOnStartup}
        onChange={() => (playOnStartup = !playOnStartup)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Play user interface sound effects"
        checked={playInterfaceSounds}
        onChange={() => (playInterfaceSounds = !playInterfaceSounds)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Play sound when volume changes"
        checked={playOnVolumeChange}
        onChange={() => (playOnVolumeChange = !playOnVolumeChange)}
      />
    </SettingsGroup>

    <SettingsGroup label="Output & Input" class="ms-group">
      <div class="ms-device-columns">
        <div class="ms-device-column">
          <div class="ms-device-column__title">Output</div>
          <div class="sg-card">
            {#each outputDevices as device (device)}
              <button
                type="button"
                class="ms-device-option"
                aria-pressed={outputDevice === device}
                onclick={() => (outputDevice = device)}
              >
                <span
                  class="ms-device-option__check{outputDevice === device
                    ? ''
                    : ' ms-device-option__check--empty'}"
                >
                  <UiIcon name="Check" size={13} strokeWidth={2.4} />
                </span>
                <span>{device}</span>
              </button>
            {/each}
          </div>
        </div>

        <div class="ms-device-column">
          <div class="ms-device-column__title">Input</div>
          <div class="sg-card">
            {#each inputDevices as device (device)}
              <button
                type="button"
                class="ms-device-option"
                aria-pressed={inputDevice === device}
                onclick={() => (inputDevice = device)}
              >
                <span
                  class="ms-device-option__check{inputDevice === device
                    ? ''
                    : ' ms-device-option__check--empty'}"
                >
                  <UiIcon name="Check" size={13} strokeWidth={2.4} />
                </span>
                <span>{device}</span>
              </button>
            {/each}
          </div>
        </div>
      </div>
    </SettingsGroup>

    <SettingsGroup label="Output Volume" class="ms-group">
      <div class="ms-volume-row">
        <span class="ms-volume-row__icon">
          <UiIcon name="VolumeX" size={16} strokeWidth={1.9} />
        </span>
        <input
          id="output-volume"
          class="ms-slider"
          type="range"
          min="0"
          max="100"
          aria-label="Output volume"
          bind:value={outputVolume}
          style={`--ms-volume: ${outputVolume}%`}
        />
        <span class="ms-volume-row__icon">
          <UiIcon name="Volume2" size={16} strokeWidth={1.9} />
        </span>
      </div>
    </SettingsGroup>
  </div>
</SettingsPanel>

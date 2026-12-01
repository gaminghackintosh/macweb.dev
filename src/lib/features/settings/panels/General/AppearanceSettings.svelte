<script lang="ts">
  import { theme } from '$lib/stores/theme.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  const ACCENT_COLORS = [
    { id: 'blue', hex: '#007aff', label: 'Blue' },
    { id: 'purple', hex: '#af52de', label: 'Purple' },
    { id: 'pink', hex: '#ff375f', label: 'Pink' },
    { id: 'red', hex: '#ff3b30', label: 'Red' },
    { id: 'orange', hex: '#ff9500', label: 'Orange' },
    { id: 'yellow', hex: '#ffcc00', label: 'Yellow' },
    { id: 'green', hex: '#34c759', label: 'Green' },
    { id: 'gray', hex: '#8e8e93', label: 'Graphite' }
  ];

  let appearance = $state(theme.isLightTheme ? 'light' : 'dark');
  let accent = $state('blue');
  let autoSwitch = $state(false);
  let reduceMotion = $state(false);
  let showScrollbars = $state('automatic');

  function selectMode(mode: string) {
    appearance = mode;
    if (mode === 'light') theme.setTheme(true);
    if (mode === 'dark') theme.setTheme(false);
  }
</script>

<SettingsPanel
  title="Appearance"
  description="Customize your Mac's visual style and accent color"
  icon="appearance"
>
  <SettingsGroup label="Appearance">
    <SettingsRow label="Mode">
      <div class="appearance-mode-picker">
        {#each ['light', 'dark', 'auto'] as mode (mode)}
          <button
            class="mode-btn{appearance === mode ? ' mode-btn--active' : ''}"
            onclick={() => selectMode(mode)}
          >
            <span class="mode-icon mode-icon--{mode}"></span>
            <span class="mode-label">{mode.charAt(0).toUpperCase() + mode.slice(1)}</span>
          </button>
        {/each}
      </div>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Auto Switch"
      description="Switch between Light and Dark based on time of day"
      checked={autoSwitch}
      onChange={() => (autoSwitch = !autoSwitch)}
    />
  </SettingsGroup>

  <SettingsGroup label="Accent Color">
    <SettingsRow label="Highlight Color">
      <div class="accent-palette">
        {#each ACCENT_COLORS as c (c.id)}
          <button
            title={c.label}
            class="accent-swatch{accent === c.id ? ' accent-swatch--active' : ''}"
            style="background: {c.hex}"
            onclick={() => (accent = c.id)}
          ></button>
        {/each}
      </div>
    </SettingsRow>
  </SettingsGroup>

  <SettingsGroup label="Accessibility">
    <ToggleSwitch
      label="Reduce Motion"
      description="Limits the use of motion effects"
      checked={reduceMotion}
      onChange={() => (reduceMotion = !reduceMotion)}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Show Scroll Bars">
      <select class="ctrl-select" bind:value={showScrollbars}>
        <option value="automatic">Automatically</option>
        <option value="scrolling">When Scrolling</option>
        <option value="always">Always</option>
      </select>
    </SettingsRow>
  </SettingsGroup>
</SettingsPanel>

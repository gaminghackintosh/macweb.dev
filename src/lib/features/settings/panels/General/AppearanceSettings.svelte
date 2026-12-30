<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let appearance = $state<'auto' | 'light' | 'dark'>(theme.isLightTheme ? 'light' : 'dark');
  let accent = $state('Multicolor');
  let highlight = $state('Automatic');
  let iconStyle = $state('Default');
  let folderColor = $state('Automatic');
  let sidebarSize = $state('Medium');
  let tintWindow = $state(false);
  let scrollbars = $state('Automatically based on mouse or trackpad');

  let scrollbarOptions = [
    'Automatically based on mouse or trackpad',
    'When scrolling',
    'Always'
  ];

  const ACCENTS = [
    { label: 'Multicolor', css: 'conic-gradient(#ff453a, #ff9f0a, #ffd60a, #30d158, #0a84ff, #5e5ce6, #bf5af2, #ff453a)' },
    { label: 'Blue', css: '#3478f6' },
    { label: 'Purple', css: '#8b4392' },
    { label: 'Pink', css: '#e45c9c' },
    { label: 'Red', css: '#cf4745' },
    { label: 'Orange', css: '#e8883a' },
    { label: 'Yellow', css: '#f7c94e' },
    { label: 'Green', css: '#77b856' },
    { label: 'Graphite', css: '#989898' }
  ];

  let accentIndex = $derived(Math.max(0, ACCENTS.findIndex((swatch) => swatch.label === accent)));

  function selectMode(mode: 'auto' | 'light' | 'dark') {
    appearance = mode;
    if (mode === 'light') theme.setTheme(true);
    if (mode === 'dark') theme.setTheme(false);
  }

  const ICON_STYLES = ['Default', 'Dark', 'Clear', 'Tinted'];
</script>

<SettingsPanel title="Appearance" class="appearance-settings-page">
  <div class="tahoe-card appearance-header-card">
    <span class="appearance-header-title">{t("Appearance")}</span>
    <div class="theme-choices appearance-header-themes">
      {#each [{ id: 'auto', label: 'Auto' }, { id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }] as choice (choice.id)}
        <button
          type="button"
          class="theme-choice{appearance === choice.id ? ' is-selected' : ''}"
          onclick={() => selectMode(choice.id as 'auto' | 'light' | 'dark')}
        >
          <span class="theme-thumb theme-thumb--{choice.id}">
            <span class="theme-thumb__bar"></span>
            <span class="theme-thumb__dock"></span>
          </span>
          <span class="theme-choice__label">{choice.label}</span>
        </button>
      {/each}
    </div>
  </div>

  <SettingsGroup label="Theme" class="ms-group">
    <div class="appearance-color-row">
      <span class="appearance-row__title">Color</span>
      <div class="appearance-color-picker" style={`--accent-index:${accentIndex}`}>
        <div class="appearance-color-swatches" role="group" aria-label="Accent color">
          {#each ACCENTS as swatch (swatch.label)}
            <button
              type="button"
              class="appearance-swatch{accent === swatch.label ? ' is-selected' : ''}"
              style={`--swatch:${swatch.css}`}
              aria-label={swatch.label}
              onclick={() => (accent = swatch.label)}
            ></button>
          {/each}
        </div>
        <span class="appearance-color-caption">{accent}</span>
      </div>
    </div>
    <div class="sg-divider"></div>
    <div class="appearance-row">
      <span class="appearance-row__title">Text highlight color</span>
      <select class="ctrl-select ms-select" bind:value={highlight}>
        <option>{t("Automatic")}</option>
        <option>Blue</option>
        <option>Purple</option>
        <option>Pink</option>
        <option>Red</option>
        <option>Orange</option>
        <option>Yellow</option>
        <option>Green</option>
        <option>Graphite</option>
      </select>
    </div>
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <div class="appearance-style-row">
      <span class="appearance-row__title">Icon &amp; widget style</span>
      <div class="appearance-style-choices" role="group" aria-label="Icon and widget style">
        {#each ICON_STYLES as style (style)}
          <button
            type="button"
            class="appearance-style-choice{iconStyle === style ? ' is-selected' : ''}"
            onclick={() => (iconStyle = style)}
          >
            <span class="appearance-style-preview appearance-style-preview--{style.toLowerCase()}">
              <i></i><i></i><i></i><i></i>
            </span>
            <span class="appearance-style-label">{style}</span>
          </button>
        {/each}
      </div>
    </div>
    <div class="sg-divider"></div>
    <div class="appearance-row">
      <span class="appearance-row__title">Folder color</span>
      <select class="ctrl-select ms-select" bind:value={folderColor}>
        <option>{t("Automatic")}</option>
        <option>Blue</option>
        <option>Purple</option>
        <option>Pink</option>
        <option>Red</option>
        <option>Orange</option>
        <option>Yellow</option>
        <option>Green</option>
        <option>Graphite</option>
      </select>
    </div>
  </SettingsGroup>

  <SettingsGroup label="Windows" class="ms-group">
    <div class="appearance-row">
      <span class="appearance-row__title">Sidebar icon size</span>
      <select class="ctrl-select ms-select" bind:value={sidebarSize}>
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>
    </div>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Tint window background with wallpaper color"
      checked={tintWindow}
      onChange={() => (tintWindow = !tintWindow)}
    />
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <div class="appearance-row appearance-row--stacked">
      <span class="appearance-row__title">Show scroll bars</span>
      <div class="tahoe-radio-group">
        {#each scrollbarOptions as option (option)}
          <label class="tahoe-radio">
            <input
              type="radio"
              name="scrollbars"
              value={option}
              checked={scrollbars === option}
              onchange={() => (scrollbars = option)}
            />
            <span class="tahoe-radio__dot" aria-hidden="true"></span>
            <span>{option}</span>
          </label>
        {/each}
      </div>
    </div>
  </SettingsGroup>
</SettingsPanel>

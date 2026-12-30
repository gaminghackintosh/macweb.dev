<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  let dockSize = $state(50);
  let magnification = $state(30);
  let dockPosition = $state('Bottom');
  let minimizeAnimation = $state('Genie Effect');
  let doubleClick = $state('Zoom');
  let minimizeIntoIcon = $state(false);
  let autoHide = $state(false);
  let animateOpen = $state(true);
  let showIndicators = $state(true);
  let showRecent = $state(true);
  let onDesktop = $state(true);
  let inStageManager = $state(true);
  let showDesktop = $state('Only in Stage Manager on Click');
</script>

<SettingsPanel title="Desktop &amp; Dock" class="desktopdock-settings-page">
  <SettingsGroup class="ms-group">
    <div class="dock-card-title">Dock</div>
    <div class="dock-slider-row">
      <div class="dock-slider-col">
        <span class="dock-slider-label">Size</span>
        <input
          type="range"
          class="ms-slider ms-slider--inline"
          min="16"
          max="100"
          bind:value={dockSize}
          style={`--ms-volume:${dockSize}%`}
        />
        <span class="dock-slider-scale"><span>Small</span><span>Large</span></span>
      </div>
      <div class="dock-slider-col">
        <span class="dock-slider-label">Magnification</span>
        <input
          type="range"
          class="ms-slider ms-slider--inline"
          min="0"
          max="100"
          bind:value={magnification}
          style={`--ms-volume:${magnification}%`}
        />
        <span class="dock-slider-scale"><span>Off</span><span>Large</span></span>
      </div>
    </div>
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <SettingsRow label="Dock position on screen">
      <select class="ctrl-select ms-select" bind:value={dockPosition}>
        <option>Bottom</option>
        <option>Left</option>
        <option>Right</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Minimized window animation">
      <select class="ctrl-select ms-select" bind:value={minimizeAnimation}>
        <option>Genie Effect</option>
        <option>Scale Effect</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Window title bar double-click action">
      <select class="ctrl-select ms-select" bind:value={doubleClick}>
        <option>{t("Zoom")}</option>
        <option>{t("Minimize")}</option>
        <option>Do Nothing</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Minimize windows into application icon"
      checked={minimizeIntoIcon}
      onChange={() => (minimizeIntoIcon = !minimizeIntoIcon)}
    />
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <ToggleSwitch
      label="Automatically hide and show the Dock"
      checked={autoHide}
      onChange={() => (autoHide = !autoHide)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Animate opening applications"
      checked={animateOpen}
      onChange={() => (animateOpen = !animateOpen)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show indicators for open applications"
      checked={showIndicators}
      onChange={() => (showIndicators = !showIndicators)}
    />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show suggested and recent apps in Dock"
      checked={showRecent}
      onChange={() => (showRecent = !showRecent)}
    />
  </SettingsGroup>

  <SettingsGroup
    label="Desktop &amp; Stage Manager"
    class="ms-group"
    footer="Click wallpaper to move windows out of the way, revealing your desktop."
  >
    <SettingsRow label="Show Items">
      <span class="tahoe-check-group">
        <label class="tahoe-check">
          <input type="checkbox" bind:checked={onDesktop} />
          <span class="tahoe-check__box" aria-hidden="true"></span>
          On Desktop
        </label>
        <label class="tahoe-check">
          <input type="checkbox" bind:checked={inStageManager} />
          <span class="tahoe-check__box" aria-hidden="true"></span>
          In Stage Manager
        </label>
      </span>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Show Desktop">
      <select class="ctrl-select ms-select" bind:value={showDesktop}>
        <option>Only in Stage Manager on Click</option>
        <option>Always</option>
        <option>Never</option>
      </select>
    </SettingsRow>
  </SettingsGroup>
</SettingsPanel>

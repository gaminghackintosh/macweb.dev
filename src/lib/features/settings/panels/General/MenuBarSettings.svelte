<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

  let autoHide = $state('In Full Screen Only');
  let showBackground = $state(true);
  let recentCount = $state(10);
  let focusMode = $state('Show When Active');
</script>

<SettingsPanel title="Menu Bar" class="menubar-settings-page">
  <SettingsGroup class="ms-group">
    <SettingsRow label="Automatically hide and show the menu bar">
      <select class="ctrl-select ms-select" bind:value={autoHide}>
        <option>In Full Screen Only</option>
        <option>Never</option>
        <option>Always</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Show menu bar background"
      checked={showBackground}
      onChange={() => (showBackground = !showBackground)}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Recent documents, applications, and servers">
      <input class="ctrl-number" type="number" min="0" max="50" bind:value={recentCount} />
    </SettingsRow>
  </SettingsGroup>

  <SettingsGroup label="Menu Bar Controls" class="ms-group">
    <p class="menubar-controls-desc">
      System and app controls can be configured to appear in both Control Center and the menu bar.
    </p>

    <button type="button" class="menubar-add-controls">Add Controls...</button>

    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Clock" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">Clock</span>
      <button type="button" class="menubar-control-action">Clock Options...</button>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="MicVocal" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">Siri</span>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Search" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">{t("Spotlight")}</span>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Wifi" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">{t("Wi-Fi")}</span>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Bluetooth" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">{t("Bluetooth")}</span>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Battery" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">Battery</span>
      <button type="button" class="menubar-control-action">Battery Options...</button>
    </div>
    <div class="sg-divider"></div>

    <div class="menubar-control-row">
      <span class="menubar-control-icon"><UiIcon name="Moon" size={17} strokeWidth={1.8} /></span>
      <span class="menubar-control-label">Focus</span>
      <select class="ctrl-select ms-select" bind:value={focusMode}>
        <option>Show When Active</option>
        <option>Always Show</option>
        <option>Never Show</option>
      </select>
    </div>
  </SettingsGroup>
</SettingsPanel>

<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import appleIntelligenceIcon from '$lib/assets/icons/Settings_menuSections/General_2/Apple_Intelligence_AI.webp';

  let intelligence = $state(true);
  let askSiri = $state(true);
  let listenFor = $state('Off');
  let shortcut = $state('Press Either Command Key Twice');
  let pressToType = $state(false);
  let language = $state('English (United States)');
  let voice = $state('American (Voice 4)');
  let responses = $state('Prefer Silent Responses');
</script>

{#snippet intelligenceToggle()}
  <ToggleSwitch
    label="Apple Intelligence"
    checked={intelligence}
    onChange={() => (intelligence = !intelligence)}
  />
{/snippet}

<SettingsPanel
  title="Apple Intelligence & Siri"
  class="siri-settings-page"
  iconSrc={appleIntelligenceIcon}
  description="BETA A personal intelligence system integrated deeply into your Mac, apps, and Siri. Learn more..."
  headerExtra={intelligenceToggle}
>
  <SettingsGroup label="Siri Requests" class="ms-group">
    <ToggleSwitch label="Siri" checked={askSiri} onChange={() => (askSiri = !askSiri)} />
    <div class="sg-divider"></div>
    <SettingsRow label="Listen for">
      <select class="ctrl-select ms-select" bind:value={listenFor}>
        <option>Off</option>
        <option>Siri</option>
        <option>“Hey Siri”</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Keyboard shortcut">
      <select class="ctrl-select ms-select" bind:value={shortcut}>
        <option>Press Either Command Key Twice</option>
        <option>Press Right Command Key Twice</option>
        <option>Press Option-Space</option>
        <option>Off</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Press to type to Siri"
      checked={pressToType}
      onChange={() => (pressToType = !pressToType)}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Language">
      <select class="ctrl-select ms-select" bind:value={language}>
        <option>English (United States)</option>
        <option>English (United Kingdom)</option>
        <option>Español</option>
        <option>Deutsch</option>
        <option>Français</option>
        <option>Русский</option>
      </select>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Voice">
      <select class="ctrl-select ms-select" bind:value={voice}>
        <option>American (Voice 1)</option>
        <option>American (Voice 2)</option>
        <option>American (Voice 3)</option>
        <option>American (Voice 4)</option>
      </select>
      <button type="button" class="tahoe-link-button">Select...</button>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Siri history">
      <button type="button" class="tahoe-link-button">
        Delete Siri &amp; Dictation History...
      </button>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Siri responses">
      <select class="ctrl-select ms-select" bind:value={responses}>
        <option>Prefer Silent Responses</option>
        <option>Prefer Voice Responses</option>
        <option>{t("Automatic")}</option>
      </select>
    </SettingsRow>
    <div class="sg-footer">
      Voice recordings and transcripts are sent to Apple for improvement purposes. About Improve
      Siri and Dictation &amp; Privacy...
    </div>
  </SettingsGroup>

  <p class="tahoe-footnote">
    Apple Intelligence is built for privacy. Your data is not shared with Apple.
  </p>
</SettingsPanel>

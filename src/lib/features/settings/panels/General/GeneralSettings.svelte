<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import GeneralSectionIcon from '../../components/GeneralSectionIcon.svelte';
  import generalIcon from '$lib/assets/icons/apps/Light_Themes/settings_1.webp';
  import InformationSettings from './InformationSettings.svelte';
  import { settingsNavigation } from '$lib/stores/settingsNavigation.svelte';

  import { locale, t, type Locale } from '$lib/i18n/locale.svelte';
  let timezone = $state('UTC');
  let autoTZ = $state(true);
  let view = $state<'overview' | 'information' | 'language' | 'system'>('overview');

  $effect(() => {
    const request = settingsNavigation.request;
    if (request?.section === 'general') {
      view = request.page;
      settingsNavigation.consume(request.id);
    }
  });

  function backToOverview() {
    view = 'overview';
  }
</script>

{#if view === 'overview'}
  {#snippet aboutIcon()}<GeneralSectionIcon name="about" />{/snippet}
  {#snippet updateIcon()}<GeneralSectionIcon name="update" />{/snippet}
  {#snippet storageIcon()}<GeneralSectionIcon name="storage" />{/snippet}
  {#snippet careIcon()}<GeneralSectionIcon name="applecare" />{/snippet}
  {#snippet airdropIcon()}<GeneralSectionIcon name="airdrop" />{/snippet}
  {#snippet autofillIcon()}<GeneralSectionIcon name="autofill" />{/snippet}
  {#snippet clockIcon()}<GeneralSectionIcon name="datetime" />{/snippet}
  {#snippet globeIcon()}<GeneralSectionIcon name="language" />{/snippet}
  {#snippet listIcon()}<GeneralSectionIcon name="loginitems" />{/snippet}

  <SettingsPanel
    title={t("General")}
    headingTitle=""
    class="general-settings-page"
    iconSrc={generalIcon}
    description={t("Manage your overall setup and preferences for Mac, such as software updates, device language, AirDrop, and more.")}
  >
    <SettingsGroup class="ms-group">
      <SettingsRow
        label={t("About")}
        chevron
        icon={aboutIcon}
        iconBg="transparent"
        onClick={() => (view = 'information')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label={t("Software Update")}
        chevron
        icon={updateIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label={t("Storage")}
        chevron
        icon={storageIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label={t("AppleCare & Warranty")}
        chevron
        icon={careIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label={t("AirDrop & Handoff")}
        chevron
        icon={airdropIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label={t("AutoFill & Passwords")}
        chevron
        icon={autofillIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label={t("Date & Time")}
        chevron
        icon={clockIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label={t("Language & Region")}
        chevron
        icon={globeIcon}
        iconBg="transparent"
        onClick={() => (view = 'language')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label={t("Login Items & Extensions")}
        chevron
        icon={listIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>
  </SettingsPanel>
{:else if view === 'information'}
  <SettingsPanel title={t("Information")} onBack={backToOverview} class="settings-pane--compact">
    <InformationSettings />
  </SettingsPanel>
{:else if view === 'language'}
  <SettingsPanel
    title={t("Language & Region")}
    onBack={backToOverview}
    class="settings-pane--compact"
  >
    <SettingsGroup label={t("Language & Region")} class="ms-group">
      <SettingsRow label={t("Language")}>
        <select class="ctrl-select ms-select" aria-label={t('Language')} value={locale.current} onchange={(event) => locale.set(event.currentTarget.value as Locale)}>
          <option value="en-US">English (United States)</option>
          <option value="fr-FR">Français (France)</option>
        </select>
      </SettingsRow>
      <div class="sg-divider"></div>
      <SettingsRow label={t("Time Zone")}>
        <select class="ctrl-select ms-select" bind:value={timezone}>
          <option>UTC</option>
          <option>America/New_York</option>
          <option>Europe/Moscow</option>
          <option>Asia/Tokyo</option>
        </select>
      </SettingsRow>
      <div class="sg-divider"></div>
      <ToggleSwitch
        label={t("Set Time Zone Automatically")}
        description={t("Uses your current location")}
        checked={autoTZ}
        onChange={() => (autoTZ = !autoTZ)}
      />
    </SettingsGroup>
  </SettingsPanel>
{:else}
  <SettingsPanel title={t("System")} onBack={backToOverview} class="settings-pane--compact">
    <SettingsGroup label={t("Software Update")} class="ms-group">
      <SettingsRow label={t("Software Update")} chevron onClick={() => {}}>
        <span class="sr-badge sr-badge--blue">{t('Up to Date')}</span>
      </SettingsRow>
    </SettingsGroup>
    <SettingsGroup label={t("Date & Time")} class="ms-group">
      <SettingsRow label={t("Date & Time")} chevron onClick={() => {}} />
    </SettingsGroup>
    <SettingsGroup label={t("Storage")} class="ms-group">
      <SettingsRow label={t("Storage")} chevron onClick={() => {}} />
    </SettingsGroup>
  </SettingsPanel>
{/if}

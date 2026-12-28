<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import GeneralSectionIcon from '../../components/GeneralSectionIcon.svelte';
  import generalIcon from '$lib/assets/icons/apps/Light_Themes/settings_1.webp';
  import InformationSettings from './InformationSettings.svelte';
  import { settingsNavigation } from '$lib/stores/settingsNavigation.svelte';

  let language = $state('English');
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
    title="General"
    headingTitle=""
    class="general-settings-page"
    iconSrc={generalIcon}
    description="Manage your overall setup and preferences for Mac, such as software updates, device language, AirDrop, and more."
  >
    <SettingsGroup class="ms-group">
      <SettingsRow
        label="About"
        chevron
        icon={aboutIcon}
        iconBg="transparent"
        onClick={() => (view = 'information')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label="Software Update"
        chevron
        icon={updateIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label="Storage"
        chevron
        icon={storageIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label="AppleCare & Warranty"
        chevron
        icon={careIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label="AirDrop & Handoff"
        chevron
        icon={airdropIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow
        label="AutoFill & Passwords"
        chevron
        icon={autofillIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label="Date & Time"
        chevron
        icon={clockIcon}
        iconBg="transparent"
        onClick={() => (view = 'system')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label="Language & Region"
        chevron
        icon={globeIcon}
        iconBg="transparent"
        onClick={() => (view = 'language')}
      />
      <div class="sg-divider"></div>
      <SettingsRow
        label="Login Items & Extensions"
        chevron
        icon={listIcon}
        iconBg="transparent"
        onClick={() => {}}
      />
    </SettingsGroup>
  </SettingsPanel>
{:else if view === 'information'}
  <SettingsPanel title="Information" onBack={backToOverview} class="settings-pane--compact">
    <InformationSettings />
  </SettingsPanel>
{:else if view === 'language'}
  <SettingsPanel
    title="Language &amp; Region"
    onBack={backToOverview}
    class="settings-pane--compact"
  >
    <SettingsGroup label="Language &amp; Region" class="ms-group">
      <SettingsRow label="Language">
        <select class="ctrl-select ms-select" bind:value={language}>
          <option>English</option>
          <option>Español</option>
          <option>Deutsch</option>
          <option>Français</option>
        </select>
      </SettingsRow>
      <div class="sg-divider"></div>
      <SettingsRow label="Time Zone">
        <select class="ctrl-select ms-select" bind:value={timezone}>
          <option>UTC</option>
          <option>America/New_York</option>
          <option>Europe/Moscow</option>
          <option>Asia/Tokyo</option>
        </select>
      </SettingsRow>
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Set Time Zone Automatically"
        description="Uses your current location"
        checked={autoTZ}
        onChange={() => (autoTZ = !autoTZ)}
      />
    </SettingsGroup>
  </SettingsPanel>
{:else}
  <SettingsPanel title="System" onBack={backToOverview} class="settings-pane--compact">
    <SettingsGroup label="Software Update" class="ms-group">
      <SettingsRow label="Software Update" chevron onClick={() => {}}>
        <span class="sr-badge sr-badge--blue">Up to Date</span>
      </SettingsRow>
    </SettingsGroup>
    <SettingsGroup label="Date &amp; Time" class="ms-group">
      <SettingsRow label="Date &amp; Time" chevron onClick={() => {}} />
    </SettingsGroup>
    <SettingsGroup label="Storage" class="ms-group">
      <SettingsRow label="Storage" chevron onClick={() => {}} />
    </SettingsGroup>
  </SettingsPanel>
{/if}

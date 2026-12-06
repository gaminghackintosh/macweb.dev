<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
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
  <SettingsPanel title="General" class="settings-pane--compact">
    <SettingsGroup class="ms-group">
      <SettingsRow label="Information" chevron onClick={() => (view = 'information')} />
      <div class="sg-divider"></div>
      <SettingsRow label="Software Update" chevron onClick={() => (view = 'system')} />
      <div class="sg-divider"></div>
      <SettingsRow label="Storage" chevron onClick={() => (view = 'system')} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="AirDrop &amp; Handoff" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Login Items &amp; Extensions" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="AppleCare &amp; Warranty" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Language &amp; Region" chevron onClick={() => (view = 'language')} />
      <div class="sg-divider"></div>
      <SettingsRow label="Date &amp; Time" chevron onClick={() => (view = 'system')} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Sharing" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Time Machine" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Transfer or Reset" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Startup Disk" chevron onClick={() => {}} />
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

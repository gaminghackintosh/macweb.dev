<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let location = $state(true);
  let analytics = $state(false);
  let ads = $state(false);
  let personalized = $state(true);

  const locationApps = [
    { name: 'Maps', allowed: true },
    { name: 'Weather', allowed: true },
    { name: 'Photos', allowed: false },
    { name: 'Safari', allowed: true }
  ];
</script>

<SettingsPanel title="Privacy & Security" description="Location services, analytics, and security settings" icon="privacy">
  <SettingsGroup label="Location Services">
    <ToggleSwitch label="Location Services" description="Allow apps to access your location" checked={location} onChange={() => (location = !location)} />
    {#if location}
      <div class="sg-divider"></div>
      <div class="privacy-apps-list">
        {#each locationApps as app, idx (idx)}
          <div class="privacy-app-row">
            <span class="privacy-app-name">{app.name}</span>
            <span class="privacy-app-status {app.allowed ? 'allowed' : 'denied'}">
              {app.allowed ? 'Allowed' : 'Denied'}
            </span>
          </div>
        {/each}
      </div>
    {/if}
  </SettingsGroup>

  <SettingsGroup label="Analytics & Improvements">
    <ToggleSwitch label="Share Mac Analytics" description="Help improve macOS by sharing usage data" checked={analytics} onChange={() => (analytics = !analytics)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Allow Advertising Tracking" description="Let advertisers show you personalized ads" checked={ads} onChange={() => (ads = !ads)} />
  </SettingsGroup>

  <SettingsGroup label="Personalization">
    <ToggleSwitch label="Personalized Recommendations" description="Get personalized suggestions based on your usage" checked={personalized} onChange={() => (personalized = !personalized)} />
  </SettingsGroup>

  <SettingsGroup label="Security">
    <SettingsRow label="Firewall" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="FileVault" value="On" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Find My Mac" value="Enabled" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

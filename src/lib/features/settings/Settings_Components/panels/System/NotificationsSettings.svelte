<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import PageHeading from '../../PageHeading.svelte';

  interface AppNotification {
    name: string;
    style: string;
    color: string;
  }

  let showPreviews = $state('Always');
  let allowWhenSleeping = $state(true);
  let allowWhenLocked = $state(true);
  let allowWhenSharing = $state(true);

  let apps = $state<AppNotification[]>([
    { name: 'App Store', style: 'None', color: '#0a84ff' },
    { name: 'Calendar', style: 'Alerts', color: '#ff453a' },
    { name: 'Maps', style: 'Badges, Sounds, Urgent', color: '#30d158' },
    { name: 'Messages', style: 'Badges, Sounds, Banners', color: '#34c759' },
    { name: 'Mail', style: 'Badges, Sounds, Banners', color: '#0a84ff' },
    { name: 'Safari', style: 'None', color: '#0a84ff' }
  ]);
</script>

<SettingsPanel title="Notifications" icon="notifications">
  <div class="system-settings-page">
    <PageHeading title="Notifications" />

    <p class="ms-intro">
      Notification Center displays your notifications in the top-right corner of your screen. You
      can show and hide Notification Center by clicking the date or time in the menu bar.
    </p>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Show Previews">
        <select
          id="notification-previews"
          class="ctrl-select ms-select"
          aria-label="Show Previews"
          bind:value={showPreviews}
        >
          <option value="Always">Always</option>
          <option value="When Unlocked">When Unlocked</option>
          <option value="Never">Never</option>
        </select>
      </SettingsRow>
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Allow notifications when the display is sleeping"
        checked={allowWhenSleeping}
        onChange={() => (allowWhenSleeping = !allowWhenSleeping)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Allow notifications when the screen is locked"
        checked={allowWhenLocked}
        onChange={() => (allowWhenLocked = !allowWhenLocked)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Allow notifications when screen mirroring or sharing"
        checked={allowWhenSharing}
        onChange={() => (allowWhenSharing = !allowWhenSharing)}
      />
    </SettingsGroup>

    <SettingsGroup label="App Notifications" class="ms-group">
      {#each apps as app, index (app.name)}
        <button type="button" class="ms-app-row" onclick={() => {}}>
          <span class="ms-app-badge" style:background-color={app.color} aria-hidden="true">
            {app.name.charAt(0)}
          </span>
          <span class="ms-app-row__text">
            <span class="ms-app-row__name">{app.name}</span>
            <span class="ms-app-row__style">{app.style}</span>
          </span>
          <span class="ms-action-row__chevron" aria-hidden="true">›</span>
        </button>
        {#if index < apps.length - 1}
          <div class="sg-divider"></div>
        {/if}
      {/each}
    </SettingsGroup>
  </div>
</SettingsPanel>

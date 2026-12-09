<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/components/SettingsRow.svelte';
  import ToggleSwitch from '$lib/features/settings/components/ToggleSwitch.svelte';
  import spotlightIcon from '$lib/assets/icons/Settings_menuSections/General_2/spotlight-tahoe-icon.png';

  let related = $state(true);
  let improve = $state(true);
  let apps = $state(true);

  const APP_NAMES = [
    'App Store',
    'Books',
    'Calculator',
    'Calendar',
    'Contacts',
    'Mail',
    'Maps',
    'Messages',
    'Music',
    'Notes',
    'Photos',
    'Reminders',
    'Safari',
    'System Settings'
  ];
</script>

<SettingsPanel
  title="Spotlight"
  class="spotlight-settings-page"
  iconSrc={spotlightIcon}
  description="Spotlight helps you quickly find things on your computer and shows suggestions from the Internet, Music, App Store, movie showtimes, locations nearby, and more."
>
  <SettingsGroup
    class="ms-group"
    footer="Allow content from Apple partners to be shown when searching or when looking up text or objects in photos. About Search & Privacy..."
    footerInside
  >
    <ToggleSwitch
      label="Show Related Content"
      checked={related}
      onChange={() => (related = !related)}
    />
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <SettingsRow
      label="Reset Quick Keys"
      description="Restore Spotlight Quick Keys to their default settings."
    >
      <button type="button" class="tahoe-link-button">Reset Quick Keys...</button>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Spotlight Search History">
      <button type="button" class="tahoe-link-button">Delete Search History...</button>
    </SettingsRow>
  </SettingsGroup>

  <SettingsGroup
    class="ms-group"
    footer="Help improve Search by allowing Apple to store your Safari, Siri, Spotlight, Lookup, and #images search queries. The information collected is stored in a way that does not identify you and is used to improve search results. Searches include general knowledge queries and requests to do things like play music and get directions. About Search & Privacy..."
    footerInside
  >
    <ToggleSwitch
      label="Help Apple Improve Search"
      checked={improve}
      onChange={() => (improve = !improve)}
    />
  </SettingsGroup>

  <SettingsGroup
    label="Results from Apps"
    class="ms-group"
    footer="Allows content from apps to appear in Spotlight."
    footerInside
  >
    <ToggleSwitch label="Results from Apps" checked={apps} onChange={() => (apps = !apps)} />
    <div class="sg-divider"></div>
    {#each APP_NAMES as name, index (name)}
      <SettingsRow label={name} />
      {#if index < APP_NAMES.length - 1}<div class="sg-divider"></div>{/if}
    {/each}
  </SettingsGroup>
</SettingsPanel>

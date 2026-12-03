<script lang="ts">
  import SettingsPlaceholderPanel from '../../components/SettingsPlaceholderPanel.svelte';
</script>

<SettingsPlaceholderPanel
  title="Game Center"
  icon="gamecenter"
  description="Sign in with your Apple Account to play with friends and track achievements."
  groups={[
    {
      rows: [
        { label: 'Sign In', description: 'Use your Apple Account for Game Center', chevron: true }
      ]
    },
    {
      label: 'Profile',
      rows: [
        { label: 'Nickname', value: 'Player', chevron: true },
        { label: 'Avatar', value: 'Default', chevron: true }
      ]
    },
    {
      label: 'Friends',
      rows: [
        { label: 'Nearby Players', value: 'On', chevron: true },
        { label: 'Friend Requests', value: 'Contacts Only', chevron: true }
      ]
    }
  ]}
/>

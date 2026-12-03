<script lang="ts">
  import SettingsPlaceholderPanel from '../../components/SettingsPlaceholderPanel.svelte';
</script>

<SettingsPlaceholderPanel
  title="Internet Accounts"
  icon="internetaccounts"
  description="Add accounts to use with Mail, Contacts, Calendar, and other apps."
  groups={[
    {
      label: 'Accounts',
      rows: [
        { label: 'iCloud', description: 'user@example.com', chevron: true },
        { label: 'Add Account', description: 'Google, Exchange, or other account', chevron: true }
      ]
    }
  ]}
/>

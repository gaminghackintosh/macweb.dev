<script lang="ts">
  import SettingsPlaceholderPanel from '../../components/SettingsPlaceholderPanel.svelte';
</script>

<SettingsPlaceholderPanel
  title="Wallet & Apple Pay"
  icon="wallet"
  description="Manage cards and payment settings for Apple Pay."
  groups={[
    {
      rows: [
        { label: 'Add Card', description: 'Set up a card for Apple Pay', chevron: true }
      ]
    },
    {
      label: 'Payment Details',
      rows: [
        { label: 'Shipping Address', value: 'Not Set', chevron: true },
        { label: 'Email', value: 'Not Set', chevron: true },
        { label: 'Phone', value: 'Not Set', chevron: true }
      ]
    }
  ]}
/>

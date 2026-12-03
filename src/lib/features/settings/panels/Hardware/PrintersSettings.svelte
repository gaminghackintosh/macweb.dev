<script lang="ts">
  import SettingsPlaceholderPanel from '../../components/SettingsPlaceholderPanel.svelte';
</script>

<SettingsPlaceholderPanel
  title="Printers & Scanners"
  icon="printer"
  description="Add printers and scanners and manage print jobs."
  groups={[
    {
      label: 'Printers',
      rows: [
        { label: 'Office Printer', description: 'HP LaserJet · Idle', chevron: true },
        { label: 'Home Printer', description: 'Canon PIXMA · Offline', chevron: true }
      ]
    },
    {
      rows: [
        { label: 'Add Printer, Scanner, or Fax', chevron: true }
      ]
    }
  ]}
/>

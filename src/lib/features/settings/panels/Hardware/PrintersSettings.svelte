<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';

  const printers = [
    { name: 'HP LaserJet Pro', status: 'Idle', location: 'Office' },
    { name: 'Canon PIXMA', status: 'Ready', location: 'Home' }
  ];
</script>

<SettingsPanel
  title="Printers & Scanners"
  description="Manage printers and scanners connected to your Mac."
  icon="printer"
>
  <SettingsGroup label="Printers">
    <div class="printers-list" style="padding: 10px">
      {#each printers as printer, idx (idx)}
        <div
          class="printer-item"
          style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid rgba(0,0,0,0.1); cursor: pointer"
        >
          <div>
            <div style="font-weight: 600">{printer.name}</div>
            <div style="font-size: 12px; color: #666">{printer.location}</div>
          </div>
          <span
            style="padding: 4px 8px; border-radius: 12px; font-size: 12px; background: {printer.status ===
            'Ready'
              ? '#d4edda'
              : '#f8f9fa'}; color: {printer.status === 'Ready' ? '#155724' : '#666'}"
          >
            {printer.status}
          </span>
        </div>
      {/each}
    </div>
    <div class="sg-divider"></div>
    <button
      class="ctrl-btn ctrl-btn--primary"
      style="margin: 10px; padding: 8px 16px"
      onclick={() => {}}
    >
      Add Printer, Scanner, or Fax...
    </button>
  </SettingsGroup>
</SettingsPanel>

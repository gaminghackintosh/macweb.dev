<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import SpinnerIcon from '../../SettingsIcons/SpinnerIcon.svelte';
  import DeviceRow from './DeviceRow.svelte';
  import bluetoothIcon from '$lib/assets/icons/Settings_menuSections/Network/Bluetooth.png';

  let enabled = $state(true);
  const devices = [
    { id: 1, name: 'AirPods Pro', type: 'headphones', connected: false },
    { id: 2, name: 'UGREEN KB 3.0', type: 'keyboard', connected: true }
  ];
</script>

<SettingsPanel
  title="Bluetooth"
  description="Connect and manage Bluetooth devices like AirPods, keyboards, and mice"
  icon="bluetooth"
>
  <div class="bluetooth-settings-wrapper">
    <SettingsGroup>
      <div class="bt-header-card">
        <div class="bt-header-left">
          <div class="bt-icon-square">
            <img src={bluetoothIcon} alt="Bluetooth" />
          </div>
          <div class="bt-header-text">
            <span class="bt-header-title">Bluetooth</span>
            <span class="bt-header-desc">
              This Mac is discoverable as "Mac mini" while Bluetooth Settings is open.
            </span>
          </div>
        </div>
        <ToggleSwitch checked={enabled} onChange={() => (enabled = !enabled)} />
      </div>
    </SettingsGroup>

    {#if enabled}
      <div class="bt-section-header">My Devices</div>
      <SettingsGroup>
        {#each devices as device, idx (device.id)}
          <DeviceRow {device} onInfo={(d) => console.log('Info:', d.name)} />
          {#if idx < devices.length - 1}<div class="sg-divider"></div>{/if}
        {/each}
      </SettingsGroup>

      <div class="bt-help-row">
        <button class="bt-help-btn" aria-label="Help">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
          </svg>
        </button>
      </div>

      <div class="bt-section-header">Nearby Devices</div>
      <SettingsGroup>
        <div class="bt-searching-row">
          <div class="bt-searching-icon">
            <SpinnerIcon />
          </div>
          <span class="bt-searching-text">Searching…</span>
        </div>
      </SettingsGroup>
    {/if}
  </div>
</SettingsPanel>

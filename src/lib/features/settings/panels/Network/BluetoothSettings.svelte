<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import SpinnerIcon from '../../components/SettingsIcons/SpinnerIcon.svelte';
  import DeviceRow, { type BluetoothDevice } from './DeviceRow.svelte';
  import bluetoothIcon from '$lib/assets/icons/Settings_menuSections/Network/Bluetooth.png';
  import { bluetoothState } from '$lib/stores/bluetooth.svelte';

  interface NearbyDevice {
    id: number;
    name: string;
    type: 'headphones' | 'keyboard' | 'mouse' | 'generic';
    battery?: number;
  }

  let enabled = $derived(bluetoothState.enabled);
  let devices = $state<BluetoothDevice[]>([
    { id: 1, name: 'AirPods Pro', type: 'headphones', connected: false, battery: 40 },
    { id: 2, name: 'UGREEN KB 3.0', type: 'keyboard', connected: true }
  ]);
  let nearbyDevices = $state<NearbyDevice[]>([
    { id: 101, name: 'Car Stereo', type: 'generic' },
    { id: 102, name: 'Living Room TV', type: 'generic' }
  ]);
  let selectedDevice = $state<BluetoothDevice | null>(null);
  let statusMessage = $state('');

  function toggleDeviceConnection(target: BluetoothDevice) {
    if (!enabled) return;
    const nextConnected = !target.connected;
    devices = devices.map((d) => (d.id === target.id ? { ...d, connected: nextConnected } : d));
    if (selectedDevice?.id === target.id) {
      selectedDevice = { ...target, connected: nextConnected };
    }
    statusMessage = nextConnected
      ? `Connected to "${target.name}"`
      : `Disconnected from "${target.name}"`;
  }

  function pairNearbyDevice(nearby: NearbyDevice) {
    if (!enabled) return;
    const paired: BluetoothDevice = {
      id: nearby.id,
      name: nearby.name,
      type: nearby.type,
      connected: true,
      battery: nearby.battery
    };
    devices = [...devices, paired];
    nearbyDevices = nearbyDevices.filter((item) => item.id !== nearby.id);
    statusMessage = `Connected to "${nearby.name}"`;
  }

  function forgetDevice(deviceId: number) {
    const target = devices.find((d) => d.id === deviceId);
    devices = devices.filter((d) => d.id !== deviceId);
    if (target) {
      nearbyDevices = [...nearbyDevices, { id: target.id, name: target.name, type: 'generic' }];
      statusMessage = `Forgot "${target.name}"`;
    }
    if (selectedDevice?.id === deviceId) {
      selectedDevice = null;
    }
  }
</script>

<SettingsPanel
  title="Bluetooth"
  description="Connect and manage Bluetooth devices like AirPods, keyboards, and mice"
  icon="bluetooth"
>
  <div class="bluetooth-settings-wrapper">
    <SettingsGroup class="ms-group">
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
        <ToggleSwitch
          checked={enabled}
          onChange={() => {
            bluetoothState.toggle();
            if (!bluetoothState.enabled) selectedDevice = null;
          }}
        />
      </div>
    </SettingsGroup>

    {#if enabled}
      <div class="bt-section-header">My Devices</div>
      <SettingsGroup class="ms-group">
        {#if devices.length === 0}
          <div class="bt-searching-row">
            <span class="bt-searching-text">No Paired Devices</span>
          </div>
        {:else}
          {#each devices as device, idx (device.id)}
            <DeviceRow
              {device}
              onToggleConnect={toggleDeviceConnection}
              onInfo={(d) => (selectedDevice = d)}
            />
            {#if idx < devices.length - 1}
              <div class="sg-divider"></div>
            {/if}
          {/each}
        {/if}
      </SettingsGroup>

      <div class="bt-help-row">
        <button
          type="button"
          class="bt-help-btn"
          aria-label="Bluetooth Help"
          onclick={() =>
            (statusMessage = 'Click Connect to pair or switch devices, or click (i) for options.')}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
          </svg>
        </button>
      </div>

      <div class="bt-section-header-row">
        <div class="bt-section-header">Nearby Devices</div>
        <div class="bt-searching-icon" aria-label="Searching for nearby devices">
          <SpinnerIcon />
        </div>
      </div>

      <SettingsGroup class="ms-group">
        {#each nearbyDevices as nearby, idx (nearby.id)}
          <div class="bt-device-row">
            <div class="bt-device-left">
              <span class="bt-device-icon bt-bt-badge" aria-hidden="true">B</span>
              <div class="bt-device-info">
                <span class="bt-device-name">{nearby.name}</span>
              </div>
            </div>
            <div class="bt-device-right">
              <button
                type="button"
                class="apple-btn-secondary apple-btn-compact"
                onclick={() => pairNearbyDevice(nearby)}
              >
                Connect
              </button>
            </div>
          </div>
          {#if idx < nearbyDevices.length - 1}
            <div class="sg-divider"></div>
          {/if}
        {/each}
      </SettingsGroup>
    {/if}

    {#if statusMessage}
      <p class="bt-feedback" role="status">{statusMessage}</p>
    {/if}
  </div>
</SettingsPanel>

{#if selectedDevice}
  <div
    class="wifi-dialog-backdrop"
    role="presentation"
    onclick={(event) => {
      if (event.target === event.currentTarget) selectedDevice = null;
    }}
  >
    <div
      class="wifi-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bt-dialog-title"
      tabindex="-1"
    >
      <button
        type="button"
        class="wifi-dialog-close"
        aria-label="Close"
        onclick={() => (selectedDevice = null)}
      >
        ×
      </button>
      <h2 id="bt-dialog-title">{selectedDevice.name}</h2>
      <p class="wifi-dialog-subtitle">
        {selectedDevice.connected ? 'Connected' : 'Not Connected'}
      </p>
      <dl class="wifi-details-grid">
        <dt>Type</dt>
        <dd>{selectedDevice.type}</dd>
        {#if typeof selectedDevice.battery === 'number'}
          <dt>Battery</dt>
          <dd>{selectedDevice.battery}%</dd>
        {/if}
      </dl>
      <div class="wifi-dialog-actions">
        <button
          type="button"
          class="apple-btn-secondary"
          onclick={() => forgetDevice(selectedDevice!.id)}
        >
          Forget This Device
        </button>
        <button
          type="button"
          class="apple-btn-secondary"
          onclick={() => toggleDeviceConnection(selectedDevice!)}
        >
          {selectedDevice.connected ? 'Disconnect' : 'Connect'}
        </button>
        <button type="button" class="apple-btn-secondary" onclick={() => (selectedDevice = null)}>
          Done
        </button>
      </div>
    </div>
  </div>
{/if}

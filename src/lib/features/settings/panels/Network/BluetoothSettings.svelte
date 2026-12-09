<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import DeviceRow, { type BluetoothDevice } from './DeviceRow.svelte';
  import bluetoothIcon from '$lib/assets/icons/Settings_menuSections/Network_1/Bluetooth.png';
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

<SettingsPanel title="Bluetooth" class="bt-settings-page">
  <div class="bluetooth-settings-wrapper">
    <div class="apple-settings-block bt-header-block">
      <SettingsGroup class="ms-group">
        <div class="bt-header-card">
          <div class="bt-header-left">
            <div class="bt-icon-square">
              <img src={bluetoothIcon} alt="Bluetooth" />
            </div>
            <div class="bt-header-text">
              <span class="bt-header-title">Bluetooth</span>
              <span class="bt-header-desc">
                Connect to accessories you can use for activities such as streaming music, typing,
                and gaming. <button
                  type="button"
                  class="bt-learn-more"
                  onclick={() =>
                    (statusMessage =
                      'Bluetooth lets you connect wireless accessories to your Mac.')}
                >
                  Learn more...
                </button>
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
        {#if enabled}
          <div class="sg-divider"></div>
          <div class="bt-discoverable-row">
            <span class="bt-discoverable-text">
              This Mac is discoverable as “Mac mini” while Bluetooth Settings is open.
            </span>
          </div>
        {/if}
      </SettingsGroup>
    </div>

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

      <div class="bt-section-header">Nearby Devices</div>

      <SettingsGroup class="ms-group">
        {#each nearbyDevices as nearby, idx (nearby.id)}
          <div class="bt-device-row bt-nearby-row">
            <div class="bt-device-left">
              <span class="bt-device-icon" aria-hidden="true">
                <UiIcon name="Bluetooth" size={20} strokeWidth={1.8} />
              </span>
              <div class="bt-device-info">
                <span class="bt-device-name">{nearby.name}</span>
              </div>
            </div>
            <div class="bt-device-right">
              <button
                type="button"
                class="apple-btn-secondary apple-btn-compact bt-connect-btn"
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
      <p class="bt-feedback" role="status">
        <span class="bt-feedback__dot" aria-hidden="true"></span>
        <span class="bt-feedback__text">{statusMessage}</span>
      </p>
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

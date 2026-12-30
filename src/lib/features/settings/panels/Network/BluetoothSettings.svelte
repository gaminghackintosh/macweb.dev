<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import DeviceRow from './DeviceRow.svelte';
  import type { BluetoothDevice } from './bluetooth.types';
  import bluetoothIcon from '$lib/assets/icons/Settings_menuSections/Network_1/Bluetooth.png';
  import { bluetoothState } from '$lib/stores/bluetooth.svelte';

  let enabled = $derived(bluetoothState.enabled);
  let devices = $derived(bluetoothState.devices);
  let nearbyDevices = $derived(bluetoothState.nearby);
  let selectedId = $state<number | null>(null);
  let selectedDevice = $derived(devices.find((device) => device.id === selectedId) ?? null);
  let statusMessage = $state('');

  $effect(() => {
    if (!enabled) selectedId = null;
  });

  function toggleDeviceConnection(target: BluetoothDevice) {
    bluetoothState.toggleConnection(target.id);
    statusMessage = enabled ? (target.connected ? t('Disconnected from') : t('Connected to')) + ' ' + target.name : '';
  }

  function pairNearbyDevice(nearby: BluetoothDevice) {
    bluetoothState.pair(nearby.id);
    statusMessage = t('Connected to') + ' ' + nearby.name;
  }

  function forgetDevice(id: number) {
    bluetoothState.forget(id);
    selectedId = null;
  }
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') selectedId = null; }} />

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
              <span class="bt-header-title">{t("Bluetooth")}</span>
              <span class="bt-header-desc">
                {t('Connect to accessories you can use for activities such as streaming music, typing, and gaming.')} <button
                  type="button"
                  class="bt-learn-more"
                  onclick={() =>
                    (statusMessage =
                      t('Bluetooth lets you connect wireless accessories to your Mac.'))}
                >
                  {t('Learn more')}
                </button>
              </span>
            </div>
          </div>
          <ToggleSwitch
            checked={enabled}
            onChange={() => {
              bluetoothState.toggle();
              if (!bluetoothState.enabled) selectedId = null;
            }}
          />
        </div>
        {#if enabled}
          <div class="sg-divider"></div>
          <div class="bt-discoverable-row">
            <span class="bt-discoverable-text">
              {t('This Mac is discoverable as "Mac mini" while Bluetooth Settings is open.')}
            </span>
          </div>
        {/if}
      </SettingsGroup>
    </div>

    {#if enabled}
      <div class="bt-section-header">{t('My Devices')}</div>
      <SettingsGroup class="ms-group">
        {#if devices.length === 0}
          <div class="bt-searching-row">
            <span class="bt-searching-text">{t('No Paired Devices')}</span>
          </div>
        {:else}
          {#each devices as device, idx (device.id)}
            <DeviceRow
              {device}
              onToggleConnect={toggleDeviceConnection}
              onInfo={(d) => (selectedId = d.id)}
            />
            {#if idx < devices.length - 1}
              <div class="sg-divider"></div>
            {/if}
          {/each}
        {/if}
      </SettingsGroup>

      <div class="bt-section-header">{t('Nearby Devices')}</div>

      <SettingsGroup class="ms-group">
        {#if nearbyDevices.length === 0}
          <div class="bt-searching-row"><span class="bt-searching-text">{t('No Nearby Devices')}</span></div>
        {/if}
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
                {t('Connect')}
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
    class="bt-dialog-backdrop"
    role="presentation"
    onclick={(event) => {
      if (event.target === event.currentTarget) selectedId = null;
    }}
  >
    <div class="bt-device-dialog" role="dialog" aria-modal="true" aria-label={t('Device Details')} tabindex="-1">
      <div class="bt-dialog-body">
        <div class="bt-dialog-card">
          <label class="bt-dialog-field">
            <span>{t('Name')}</span>
            <input
              value={selectedDevice.name}
              onfocus={(event) => event.currentTarget.select()}
              onchange={(event) => {
                const name = event.currentTarget.value.trim();
                if (name && selectedDevice) bluetoothState.update(selectedDevice.id, { name });
                else event.currentTarget.value = selectedDevice?.name ?? '';
              }}
            />
          </label>
        </div>
        <div class="bt-dialog-card">
          {#each [
            { label: 'Model Name', value: selectedDevice.model ?? t(selectedDevice.type) },
            { label: 'Model Number', value: selectedDevice.modelNumber },
            { label: 'Serial Number', value: selectedDevice.serial },
            { label: 'Version', value: selectedDevice.firmware },
            { label: 'Battery', value: selectedDevice.battery === undefined ? undefined : selectedDevice.battery + '%' }
          ] as field (field.label)}
            {#if field.value}
              <div class="bt-dialog-field"><span>{t(field.label)}</span><span class="bt-field-value">{field.value}</span></div>
            {/if}
          {/each}
        </div>
        <div class="bt-dialog-card bt-connection-options">
          <div class="bt-options-title">{t('Connect to This Mac')}</div>
          {#each [{ id: 'automatic', label: 'Automatically' }, { id: 'last-used', label: 'When Last Connected to This Mac' }] as option (option.id)}
            <label>
              <input type="radio" name="bt-connection-mode" checked={(selectedDevice.connectionMode ?? 'automatic') === option.id}
                onchange={() => bluetoothState.update(selectedDevice!.id, { connectionMode: option.id as 'automatic' | 'last-used' })} />
              {t(option.label)}
            </label>
          {/each}
        </div>
      </div>
      <footer class="bt-dialog-footer">
        <button type="button" onclick={() => forgetDevice(selectedDevice!.id)}>{t('Forget This Device')}</button>
        <button type="button" onclick={() => toggleDeviceConnection(selectedDevice!)}>
          {selectedDevice.connected ? t('Disconnect') : t('Connect')}
        </button>
        <button type="button" class="bt-dialog-done" onclick={() => (selectedId = null)}>{t('Done')}</button>
      </footer>
    </div>
  </div>
{/if}

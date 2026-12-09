<script lang="ts">
  export interface BluetoothDevice {
    id: number;
    name: string;
    type: 'headphones' | 'keyboard' | 'mouse' | 'generic' | string;
    connected: boolean;
    battery?: number;
  }

  interface Props {
    device: BluetoothDevice;
    onInfo?: (device: BluetoothDevice) => void;
    onToggleConnect?: (device: BluetoothDevice) => void;
  }

  let { device, onInfo, onToggleConnect }: Props = $props();
</script>

<div class="bt-device-row" class:is-connected={device.connected}>
  <div class="bt-device-left">
    <span class="bt-device-icon" aria-hidden="true">
      {#if device.type === 'keyboard'}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path
            d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M6 16h8"
          />
        </svg>
      {:else if device.type === 'mouse'}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <rect x="5" y="2" width="14" height="20" rx="7" />
          <path d="M12 6v4" />
        </svg>
      {:else}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
          <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      {/if}
    </span>
    <div class="bt-device-info">
      <span class="bt-device-name">{device.name}</span>
      <span class="bt-device-status">
        {#if device.connected}
          Connected{typeof device.battery === 'number' ? ` · ${device.battery}%` : ''}
        {:else}
          Not Connected
        {/if}
      </span>
    </div>
  </div>
  <div class="bt-device-right">
    {#if onToggleConnect}
      <button
        type="button"
        class="apple-btn-secondary apple-btn-compact bt-connect-btn"
        onclick={() => onToggleConnect(device)}
      >
        {device.connected ? 'Disconnect' : 'Connect'}
      </button>
    {/if}
    <button
      type="button"
      class="bt-info-btn"
      onclick={() => onInfo?.(device)}
      aria-label={`Info for ${device.name}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    </button>
  </div>
</div>

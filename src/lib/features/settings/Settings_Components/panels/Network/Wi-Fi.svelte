<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import { LockKeyhole, Wifi } from '@lucide/svelte';
  import NetworkRow from './NetworkRow.svelte';
  import ToggleRow from './ToggleRow.svelte';

  interface Network {
    id: number;
    name: string;
    secured: boolean;
    signal: number;
    connected: boolean;
  }

  let wifiEnabled = $state(true);
  let askToJoin = $state(false);
  let askToJoinHotspots = $state(false);
  let networks = $state<Network[]>([
    { id: 1, name: 'Keenetic-3620', secured: true, signal: 3, connected: false },
    { id: 2, name: 'MERCUSYS_5G', secured: true, signal: 3, connected: true },
    { id: 3, name: 'MERCUSYS_B939', secured: true, signal: 2, connected: false }
  ]);
  let dialog = $state<'details' | 'other' | 'advanced' | null>(null);
  let customNetwork = $state('');
  let message = $state('');

  const connectedNetwork = $derived(networks.find((net) => net.connected) ?? networks[0]);

  function connectTo(id: number) {
    networks = networks.map((net) => ({ ...net, connected: net.id === id }));
    message = `Connected to ${networks.find((net) => net.id === id)?.name ?? 'network'}`;
  }

  function addNetwork() {
    const name = customNetwork.trim();
    if (!name) return;
    const existing = networks.find((net) => net.name.toLowerCase() === name.toLowerCase());
    if (existing) connectTo(existing.id);
    else {
      networks = [...networks, { id: Date.now(), name, secured: true, signal: 3, connected: true }]
        .map((net) => ({ ...net, connected: net.name === name }));
      message = `Connected to ${name}`;
    }
    customNetwork = '';
    dialog = null;
  }
</script>

<SettingsPanel
  title="Wi-Fi"
  description="Connect to wireless networks and manage your Wi-Fi settings"
  icon="wifi"
>
  <div class="wifi-settings-wrapper">
    <div class="wifi-page-heading">
      <div class="wifi-page-navigation" aria-hidden="true"><span>‹</span><span>›</span></div>
      <h1>Wi-Fi</h1>
    </div>
    <!-- БЛОК ТЕКУЩЕГО СТАТУСА И ВКЛЮЧЕНИЯ -->
    <div class="apple-settings-block">
      <SettingsGroup>
        <div class="apple-wifi-header-row">
          <div class="wifi-title-wrapper">
            <div class="wifi-status-icon-blue{!wifiEnabled ? ' disabled' : ''}">
              <Wifi size={21} strokeWidth={2.4} aria-label="Wi-Fi" />
            </div>
            <span class="apple-label-main">Wi-Fi</span>
          </div>
          <ToggleSwitch
            checked={wifiEnabled}
            onChange={() => (wifiEnabled = !wifiEnabled)}
          />
        </div>

        {#if wifiEnabled}
          <div class="sg-divider"></div>
          <div class="apple-wifi-connected-card">
            <div class="connected-card-left">
              <span class="apple-status-dot-green"></span>
              <div class="connected-meta">
                <span class="network-title-bold">{connectedNetwork.name}</span>
                <span class="network-subtitle-status">Connected</span>
              </div>
            </div>
            <div class="connected-card-right">
              <LockKeyhole size={13} strokeWidth={2} />
              <Wifi size={15} strokeWidth={2} />
              <button class="apple-btn-secondary" onclick={() => (dialog = 'details')}>Details…</button>
            </div>
          </div>
        {/if}
      </SettingsGroup>
    </div>

    {#if wifiEnabled}
      <div class="apple-section-container">
        <div class="apple-section-header">Personal Hotspots</div>
        <SettingsGroup>
          <NetworkRow name="iPhone" secured={true} signal={3} connected={false} isHotspot={true} />
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <div class="apple-section-header">Known Networks</div>
        <SettingsGroup>
          {#each networks as net (net.id)}
            <NetworkRow
              name={net.name}
              secured={net.secured}
              signal={net.signal}
              connected={net.connected}
              onConnect={net.connected ? undefined : () => connectTo(net.id)}
              onMore={() => (dialog = 'advanced')}
            />
          {/each}
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <div class="apple-section-header">Other Networks</div>
        <SettingsGroup>
          <div class="apple-other-networks-box">
            <span class="searching-text">No Networks</span>
            <button class="apple-btn-secondary" onclick={() => (dialog = 'other')}>Other…</button>
          </div>
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <SettingsGroup>
          <ToggleRow
            label="Ask to join networks"
            description="Known networks will be joined automatically. If no known networks are available, you will have to manually select a network."
            checked={askToJoin}
            onChange={() => (askToJoin = !askToJoin)}
          />
          <ToggleRow
            label="Ask to join hotspots"
            description="Allow this Mac to automatically discover nearby personal hotspots when no Wi-Fi network is available."
            checked={askToJoinHotspots}
            onChange={() => (askToJoinHotspots = !askToJoinHotspots)}
          />
        </SettingsGroup>
      </div>

      <div class="apple-footer-controls">
        <button class="apple-btn-action-panel" onclick={() => (dialog = 'advanced')}>Advanced…</button>
        <button class="apple-btn-help-circle" aria-label="Help">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
          </svg>
        </button>
      </div>
    {/if}
    {#if message}<p class="wifi-feedback" role="status">{message}</p>{/if}
  </div>
</SettingsPanel>

{#if dialog}
  <div class="wifi-dialog-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) dialog = null; }}>
    <div class="wifi-dialog" role="dialog" aria-modal="true" aria-labelledby="wifi-dialog-title" tabindex="-1">
      <button class="wifi-dialog-close" aria-label="Close" onclick={() => (dialog = null)}>×</button>
      {#if dialog === 'details'}
        <h2 id="wifi-dialog-title">{connectedNetwork.name}</h2>
        <p>Connected</p>
        <dl><dt>IP Address</dt><dd>192.168.1.42</dd><dt>Router</dt><dd>192.168.1.1</dd><dt>Security</dt><dd>WPA2 Personal</dd></dl>
        <button class="apple-btn-secondary" onclick={() => (dialog = null)}>Done</button>
      {:else if dialog === 'other'}
        <h2 id="wifi-dialog-title">Join Other Network</h2>
        <label for="network-name">Network Name</label>
        <input id="network-name" bind:value={customNetwork} onkeydown={(event) => event.key === 'Enter' && addNetwork()} />
        <label for="network-security">Security</label>
        <select id="network-security"><option>WPA2 Personal</option><option>WPA3 Personal</option><option>None</option></select>
        <div class="wifi-dialog-actions"><button class="apple-btn-secondary" onclick={() => (dialog = null)}>Cancel</button><button class="apple-btn-secondary" onclick={addNetwork} disabled={!customNetwork.trim()}>Join</button></div>
      {:else}
        <h2 id="wifi-dialog-title">Advanced Wi-Fi Settings</h2>
        <p>Known networks connect automatically when they are available.</p>
        <div class="wifi-advanced-list">{#each networks as net (net.id)}<div><span>{net.name}</span><button class="apple-btn-secondary" onclick={() => { networks = networks.filter((item) => item.id !== net.id); if (net.connected && networks.length) networks[0].connected = true; }}>Forget</button></div>{/each}</div>
        <button class="apple-btn-secondary" onclick={() => (dialog = null)}>Done</button>
      {/if}
    </div>
  </div>
{/if}

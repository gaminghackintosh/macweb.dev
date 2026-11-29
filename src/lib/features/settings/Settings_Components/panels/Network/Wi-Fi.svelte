<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import { Check, LockKeyhole, Wifi } from '@lucide/svelte';
  import NetworkRow from './NetworkRow.svelte';
  import ToggleRow from './ToggleRow.svelte';
  import { wifiState } from '$lib/stores/wifi.svelte';

  type PrivateAddressMode = 'Off' | 'Fixed' | 'Rotating';
  type SecurityType = 'WPA2 Personal' | 'WPA3 Personal' | 'None';

  interface Network {
    id: number;
    name: string;
    secured: boolean;
    signal: number;
    connected: boolean;
    autoJoin: boolean;
    privateAddress: PrivateAddressMode;
    limitIpTracking: boolean;
    securityType: SecurityType;
    ipAddress: string;
    router: string;
    password?: string;
    isHotspot?: boolean;
  }

  let wifiEnabled = $derived(wifiState.enabled);
  let askToJoin = $state(false);
  let askToJoinHotspots = $state(false);

  let requireAdminChange = $state(false);
  let requireAdminToggle = $state(false);
  let showLegacyNetworks = $state(false);

  let hotspots = $state<Network[]>([
    {
      id: 101,
      name: 'iPhone',
      secured: true,
      signal: 3,
      connected: false,
      autoJoin: false,
      privateAddress: 'Fixed',
      limitIpTracking: true,
      securityType: 'WPA3 Personal',
      ipAddress: '172.20.10.2',
      router: '172.20.10.1',
      isHotspot: true
    }
  ]);

  let networks = $state<Network[]>([
    {
      id: 1,
      name: 'Keenetic-3620',
      secured: true,
      signal: 3,
      connected: false,
      autoJoin: true,
      privateAddress: 'Fixed',
      limitIpTracking: true,
      securityType: 'WPA2 Personal',
      ipAddress: '192.168.1.24',
      router: '192.168.1.1',
      password: 'keenetic-demo-password'
    },
    {
      id: 2,
      name: 'Kernel Panic Network',
      secured: true,
      signal: 3,
      connected: false,
      autoJoin: true,
      privateAddress: 'Fixed',
      limitIpTracking: true,
      securityType: 'WPA2 Personal',
      ipAddress: '192.168.1.42',
      router: '192.168.1.1',
      password: 'Kernel-Panic-Network-password'
    },
    {
      id: 3,
      name: 'MERCUSYS_B939',
      secured: true,
      signal: 2,
      connected: false,
      autoJoin: false,
      privateAddress: 'Rotating',
      limitIpTracking: true,
      securityType: 'WPA2 Personal',
      ipAddress: '192.168.1.88',
      router: '192.168.1.1',
      password: 'mercusys-b939-password'
    }
  ]);

  let connectingId = $state<number | null>(null);
  let activeMenuId = $state<number | null>(null);
  let dialog = $state<'details' | 'other' | 'advanced' | 'help' | null>(null);
  let inspectedNetworkId = $state<number | null>(null);

  let customNetwork = $state('');
  let customSecurity = $state<SecurityType>('WPA2 Personal');
  let customPassword = $state('');
  let message = $state('');

  const connectedNetwork = $derived(
    networks.find((net) => net.connected) ?? hotspots.find((spot) => spot.connected) ?? null
  );

  const inspectedNetwork = $derived.by(() => {
    if (inspectedNetworkId !== null) {
      return (
        networks.find((net) => net.id === inspectedNetworkId) ??
        hotspots.find((spot) => spot.id === inspectedNetworkId) ??
        connectedNetwork
      );
    }
    return connectedNetwork;
  });

  function showFeedback(text: string) {
    message = text;
  }

  function connectTo(id: number, fromHotspot = false) {
    if (!wifiEnabled) return;
    activeMenuId = null;
    connectingId = id;

    setTimeout(() => {
      networks = networks.map((net) => ({
        ...net,
        connected: !fromHotspot && net.id === id
      }));
      hotspots = hotspots.map((spot) => ({
        ...spot,
        connected: fromHotspot && spot.id === id
      }));
      connectingId = null;
      const target = (fromHotspot ? hotspots : networks).find((item) => item.id === id);
      wifiState.setConnected(target?.name ?? null);
      if (target) showFeedback(`Connected to ${target.name}`);
    }, 180);
  }

  function disconnectFrom(id: number, fromHotspot = false) {
    activeMenuId = null;
    if (fromHotspot) {
      hotspots = hotspots.map((spot) => (spot.id === id ? { ...spot, connected: false } : spot));
    } else {
      networks = networks.map((net) => (net.id === id ? { ...net, connected: false } : net));
    }
    const stillConnected =
      networks.find((net) => net.connected) ?? hotspots.find((spot) => spot.connected);
    wifiState.setConnected(stillConnected?.name ?? null);
    const target = (fromHotspot ? hotspots : networks).find((item) => item.id === id);
    if (target) showFeedback(`Disconnected from ${target.name}`);
  }

  function toggleWifi() {
    wifiState.toggle();
    activeMenuId = null;
    connectingId = null;
    if (!wifiEnabled) {
      dialog = null;
      showFeedback('Wi-Fi turned off');
    } else {
      wifiState.setConnected(connectedNetwork?.name ?? null);
      showFeedback(connectedNetwork ? `Connected to ${connectedNetwork.name}` : 'Wi-Fi turned on');
    }
  }

  function openDetails(networkId?: number) {
    activeMenuId = null;
    inspectedNetworkId = networkId ?? connectedNetwork?.id ?? null;
    dialog = 'details';
  }

  function updateNetworkField<K extends keyof Network>(id: number, key: K, value: Network[K]) {
    networks = networks.map((net) => (net.id === id ? { ...net, [key]: value } : net));
    hotspots = hotspots.map((spot) => (spot.id === id ? { ...spot, [key]: value } : spot));
  }

  function forgetNetwork(id: number) {
    activeMenuId = null;
    const target = networks.find((item) => item.id === id);
    const wasConnected = Boolean(target?.connected);
    networks = networks.filter((item) => item.id !== id);

    if (wasConnected && networks.length > 0) {
      networks = networks.map((item, idx) => ({ ...item, connected: idx === 0 }));
    }
    wifiState.setConnected(networks.find((net) => net.connected)?.name ?? null);

    if (inspectedNetworkId === id) {
      inspectedNetworkId = null;
      if (dialog === 'details') dialog = null;
    }

    if (target) showFeedback(`Forgot ${target.name}`);
  }

  async function copyPassword(net: Network) {
    activeMenuId = null;
    const pwd = net.password ?? '';
    if (!net.secured || !pwd) {
      showFeedback(`No password stored for ${net.name}`);
      return;
    }
    try {
      await navigator.clipboard?.writeText(pwd);
      showFeedback(`Copied password for ${net.name}`);
    } catch {
      showFeedback(`Password for ${net.name} ready`);
    }
  }

  function addNetwork() {
    const name = customNetwork.trim();
    if (!name) return;

    const secured = customSecurity !== 'None';
    const existing = networks.find((net) => net.name.toLowerCase() === name.toLowerCase());

    if (existing) {
      networks = networks.map((net) => ({
        ...net,
        connected: net.id === existing.id,
        secured,
        securityType: customSecurity,
        password: customPassword || net.password
      }));
      hotspots = hotspots.map((spot) => ({ ...spot, connected: false }));
    } else {
      const nextNet: Network = {
        id: Date.now(),
        name,
        secured,
        signal: 3,
        connected: true,
        autoJoin: true,
        privateAddress: 'Fixed',
        limitIpTracking: true,
        securityType: customSecurity,
        ipAddress: `192.168.1.${Math.floor(50 + Math.random() * 140)}`,
        router: '192.168.1.1',
        password: customPassword || undefined
      };
      networks = [...networks.map((net) => ({ ...net, connected: false })), nextNet];
      hotspots = hotspots.map((spot) => ({ ...spot, connected: false }));
    }

    wifiState.setConnected(name);
    customNetwork = '';
    customPassword = '';
    customSecurity = 'WPA2 Personal';
    dialog = null;
    showFeedback(`Connected to ${name}`);
  }
</script>

<svelte:window
  onclick={() => {
    if (activeMenuId !== null) activeMenuId = null;
  }}
  onkeydown={(event) => {
    if (event.key === 'Escape') {
      activeMenuId = null;
      dialog = null;
    }
  }}
/>

<SettingsPanel
  title="Wi-Fi"
  description="Connect to wireless networks and manage your Wi-Fi settings"
  icon="wifi"
>
  <div class="wifi-settings-wrapper">
    <div class="wifi-page-heading">
      <div class="wifi-page-navigation" aria-hidden="true">
        <span class="nav-chevron">‹</span>
        <span class="nav-chevron disabled">›</span>
      </div>
      <h1>Wi-Fi</h1>
    </div>

    <div class="apple-settings-block">
      <SettingsGroup>
        <div class="apple-wifi-header-row">
          <div class="wifi-title-wrapper">
            <div class="wifi-status-icon-blue{!wifiEnabled ? ' disabled' : ''}">
              <Wifi size={18} strokeWidth={2.3} aria-label="Wi-Fi" />
            </div>
            <span class="apple-label-main">Wi-Fi</span>
          </div>
          <ToggleSwitch checked={wifiEnabled} onChange={toggleWifi} />
        </div>

        {#if wifiEnabled}
          <div class="sg-divider"></div>
          <div class="apple-wifi-connected-card">
            {#if connectedNetwork}
              <div class="connected-meta">
                <span class="network-title-bold">{connectedNetwork.name}</span>
                <span class="connected-status-line">
                  <span class="apple-status-dot-green"></span>
                  <span class="network-subtitle-status">Connected</span>
                </span>
              </div>
              <div class="connected-card-right">
                {#if connectedNetwork.secured}
                  <LockKeyhole size={13} strokeWidth={2} />
                {/if}
                <Wifi size={15} strokeWidth={2} />
                <button
                  type="button"
                  class="apple-btn-secondary"
                  onclick={() => openDetails(connectedNetwork.id)}
                >
                  Details…
                </button>
              </div>
            {:else}
              <div class="connected-meta">
                <span class="network-title-bold">Not Connected</span>
                <span class="connected-status-line">
                  <span class="apple-status-dot-muted"></span>
                  <span class="network-subtitle-status">Select a network to connect</span>
                </span>
              </div>
            {/if}
          </div>
        {/if}
      </SettingsGroup>
    </div>

    {#if wifiEnabled}
      <div class="apple-section-container">
        <div class="apple-section-header">Personal Hotspots</div>
        <SettingsGroup>
          {#each hotspots as spot, index (spot.id)}
            {#if index > 0}<div class="sg-divider"></div>{/if}
            <NetworkRow
              name={spot.name}
              secured={spot.secured}
              signal={spot.signal}
              connected={spot.connected}
              connecting={connectingId === spot.id}
              isHotspot={true}
              onConnect={() => connectTo(spot.id, true)}
              onDisconnect={() => disconnectFrom(spot.id, true)}
            />
          {/each}
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <div class="apple-section-header">Known Networks</div>
        <SettingsGroup>
          {#if networks.length === 0}
            <div class="apple-other-empty-row">
              <span class="searching-text">No Known Networks</span>
            </div>
          {:else}
            {#each networks as net, index (net.id)}
              {#if index > 0}<div class="sg-divider"></div>{/if}
              <div class="network-row-anchor">
                <NetworkRow
                  name={net.name}
                  secured={net.secured}
                  signal={net.signal}
                  connected={net.connected}
                  connecting={connectingId === net.id}
                  menuOpen={activeMenuId === net.id}
                  onConnect={() => connectTo(net.id, false)}
                  onDisconnect={() => disconnectFrom(net.id, false)}
                  onMore={(event) => {
                    event.stopPropagation();
                    activeMenuId = activeMenuId === net.id ? null : net.id;
                  }}
                />

                {#if activeMenuId === net.id}
                  <div
                    class="mac-context-menu"
                    role="menu"
                    tabindex="-1"
                    onclick={(event) => event.stopPropagation()}
                    onkeydown={(event) => {
                      if (event.key === 'Escape') activeMenuId = null;
                    }}
                  >
                    {#if net.connected}
                      <button
                        type="button"
                        class="mac-menu-item"
                        role="menuitem"
                        onclick={() => disconnectFrom(net.id, false)}
                      >
                        <span class="menu-check-slot"></span>
                        <span>Disconnect</span>
                      </button>
                    {:else}
                      <button
                        type="button"
                        class="mac-menu-item"
                        role="menuitem"
                        onclick={() => connectTo(net.id, false)}
                      >
                        <span class="menu-check-slot"></span>
                        <span>Connect</span>
                      </button>
                    {/if}

                    <button
                      type="button"
                      class="mac-menu-item"
                      role="menuitemcheckbox"
                      aria-checked={net.autoJoin}
                      onclick={() => {
                        updateNetworkField(net.id, 'autoJoin', !net.autoJoin);
                        activeMenuId = null;
                      }}
                    >
                      <span class="menu-check-slot">
                        {#if net.autoJoin}<Check size={12} strokeWidth={2.5} />{/if}
                      </span>
                      <span>Auto-Join</span>
                    </button>

                    <button
                      type="button"
                      class="mac-menu-item"
                      role="menuitem"
                      onclick={() => copyPassword(net)}
                    >
                      <span class="menu-check-slot"></span>
                      <span>Copy Password</span>
                    </button>

                    <button
                      type="button"
                      class="mac-menu-item"
                      role="menuitem"
                      onclick={() => openDetails(net.id)}
                    >
                      <span class="menu-check-slot"></span>
                      <span>Network Settings…</span>
                    </button>

                    <div class="mac-menu-divider"></div>

                    <button
                      type="button"
                      class="mac-menu-item destructive"
                      role="menuitem"
                      onclick={() => forgetNetwork(net.id)}
                    >
                      <span class="menu-check-slot"></span>
                      <span>Forget This Network</span>
                    </button>
                  </div>
                {/if}
              </div>
            {/each}
          {/if}
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <div class="apple-section-header">Other Networks</div>
        <SettingsGroup>
          <div class="apple-other-empty-row">
            <span class="searching-text">No Networks</span>
          </div>
          <div class="sg-divider"></div>
          <div class="apple-other-action-row">
            <button
              type="button"
              class="apple-btn-secondary"
              onclick={() => {
                customNetwork = '';
                customPassword = '';
                customSecurity = 'WPA2 Personal';
                dialog = 'other';
              }}
            >
              Other…
            </button>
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
          <div class="sg-divider"></div>
          <ToggleRow
            label="Ask to join hotspots"
            description="Allow this Mac to automatically discover nearby personal hotspots when no Wi-Fi network is available."
            checked={askToJoinHotspots}
            onChange={() => (askToJoinHotspots = !askToJoinHotspots)}
          />
        </SettingsGroup>
      </div>

      <div class="apple-footer-controls">
        <button type="button" class="apple-btn-action-panel" onclick={() => (dialog = 'advanced')}>
          Advanced…
        </button>
        <button
          type="button"
          class="apple-btn-help-circle"
          aria-label="Help"
          onclick={() => (dialog = 'help')}
        >
          ?
        </button>
      </div>
    {/if}

    {#if message}
      <p class="wifi-feedback" role="status">{message}</p>
    {/if}
  </div>
</SettingsPanel>

{#if dialog}
  <div
    class="wifi-dialog-backdrop"
    role="presentation"
    onclick={(event) => {
      if (event.target === event.currentTarget) dialog = null;
    }}
  >
    <div
      class="wifi-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wifi-dialog-title"
      tabindex="-1"
    >
      {#if dialog === 'details' && inspectedNetwork}
        <div class="wifi-dialog-header">
          <div class="wifi-status-icon-blue">
            <Wifi size={18} strokeWidth={2.3} />
          </div>
          <div>
            <h2 id="wifi-dialog-title">{inspectedNetwork.name}</h2>
            <p class="wifi-dialog-subtitle">
              {inspectedNetwork.connected ? 'Connected' : 'Known Network'}
            </p>
          </div>
        </div>

        <div class="wifi-sheet-group">
          <div class="wifi-sheet-row">
            <span>Automatically join this network</span>
            <ToggleSwitch
              checked={inspectedNetwork.autoJoin}
              onChange={() =>
                updateNetworkField(inspectedNetwork.id, 'autoJoin', !inspectedNetwork.autoJoin)}
            />
          </div>
          <div class="sg-divider"></div>
          <div class="wifi-sheet-row">
            <label for="private-wifi-mode">Private Wi-Fi address</label>
            <select
              id="private-wifi-mode"
              class="mac-select"
              value={inspectedNetwork.privateAddress}
              onchange={(event) =>
                updateNetworkField(
                  inspectedNetwork.id,
                  'privateAddress',
                  (event.currentTarget as HTMLSelectElement).value as PrivateAddressMode
                )}
            >
              <option value="Off">Off</option>
              <option value="Fixed">Fixed</option>
              <option value="Rotating">Rotating</option>
            </select>
          </div>
          <div class="sg-divider"></div>
          <div class="wifi-sheet-row">
            <span>Limit IP address tracking</span>
            <ToggleSwitch
              checked={inspectedNetwork.limitIpTracking}
              onChange={() =>
                updateNetworkField(
                  inspectedNetwork.id,
                  'limitIpTracking',
                  !inspectedNetwork.limitIpTracking
                )}
            />
          </div>
        </div>

        <dl class="wifi-details-dl">
          <div>
            <dt>IP Address</dt>
            <dd>{inspectedNetwork.ipAddress}</dd>
          </div>
          <div>
            <dt>Router</dt>
            <dd>{inspectedNetwork.router}</dd>
          </div>
          <div>
            <dt>Security</dt>
            <dd>{inspectedNetwork.securityType}</dd>
          </div>
        </dl>

        <div class="wifi-dialog-actions between">
          {#if !inspectedNetwork.isHotspot}
            <button
              type="button"
              class="apple-btn-secondary danger-text"
              onclick={() => forgetNetwork(inspectedNetwork.id)}
            >
              Forget This Network…
            </button>
          {:else}
            <span></span>
          {/if}
          <button type="button" class="apple-btn-primary" onclick={() => (dialog = null)}>
            OK
          </button>
        </div>
      {:else if dialog === 'other'}
        <h2 id="wifi-dialog-title">Find and join a Wi-Fi network</h2>
        <p class="wifi-dialog-subtitle">
          Enter the name and security type of the network you want to join.
        </p>

        <div class="wifi-form-grid">
          <label for="network-name">Network Name</label>
          <input
            id="network-name"
            class="mac-input"
            type="text"
            bind:value={customNetwork}
            onkeydown={(event) => event.key === 'Enter' && addNetwork()}
          />

          <label for="network-security">Security</label>
          <select id="network-security" class="mac-select" bind:value={customSecurity}>
            <option value="WPA2 Personal">WPA2 Personal</option>
            <option value="WPA3 Personal">WPA3 Personal</option>
            <option value="None">None</option>
          </select>

          {#if customSecurity !== 'None'}
            <label for="network-password">Password</label>
            <input
              id="network-password"
              class="mac-input"
              type="password"
              bind:value={customPassword}
              onkeydown={(event) => event.key === 'Enter' && addNetwork()}
            />
          {/if}
        </div>

        <div class="wifi-dialog-actions">
          <button type="button" class="apple-btn-secondary" onclick={() => (dialog = null)}>
            Cancel
          </button>
          <button
            type="button"
            class="apple-btn-primary"
            onclick={addNetwork}
            disabled={!customNetwork.trim()}
          >
            Join
          </button>
        </div>
      {:else if dialog === 'advanced'}
        <h2 id="wifi-dialog-title">Advanced Wi-Fi Settings</h2>

        <div class="wifi-sheet-group">
          <div class="wifi-sheet-row">
            <span>Require admin authorization to change networks</span>
            <ToggleSwitch
              checked={requireAdminChange}
              onChange={() => (requireAdminChange = !requireAdminChange)}
            />
          </div>
          <div class="sg-divider"></div>
          <div class="wifi-sheet-row">
            <span>Require admin authorization to turn Wi-Fi on or off</span>
            <ToggleSwitch
              checked={requireAdminToggle}
              onChange={() => (requireAdminToggle = !requireAdminToggle)}
            />
          </div>
          <div class="sg-divider"></div>
          <div class="wifi-sheet-row">
            <span>Show legacy networks and options</span>
            <ToggleSwitch
              checked={showLegacyNetworks}
              onChange={() => (showLegacyNetworks = !showLegacyNetworks)}
            />
          </div>
        </div>

        <div class="wifi-mac-row">
          <span>Wi-Fi MAC address</span>
          <code>3C:22:FB:90:14:D8</code>
        </div>

        <div class="wifi-advanced-header">Known Networks</div>
        <div class="wifi-advanced-list">
          {#each networks as net (net.id)}
            <div class="wifi-advanced-item">
              <span>{net.name}</span>
              <button
                type="button"
                class="apple-btn-secondary"
                onclick={() => forgetNetwork(net.id)}
              >
                Forget
              </button>
            </div>
          {/each}
        </div>

        <div class="wifi-dialog-actions">
          <button type="button" class="apple-btn-primary" onclick={() => (dialog = null)}>
            OK
          </button>
        </div>
      {:else if dialog === 'help'}
        <h2 id="wifi-dialog-title">Wi-Fi Settings Help</h2>
        <p class="wifi-dialog-subtitle">
          Hover over a network in Known Networks or Personal Hotspots to connect, or click the
          ellipsis button for Auto-Join, Copy Password, and Forget options.
        </p>
        <div class="wifi-dialog-actions">
          <button type="button" class="apple-btn-primary" onclick={() => (dialog = null)}>
            Done
          </button>
        </div>
      {/if}
    </div>
  </div>
{/if}

<style>
  .wifi-settings-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0 20px 28px;
    color: rgba(255, 255, 255, 0.92);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif;
  }

  .wifi-settings-wrapper :global(.sg-divider) {
    height: 1px;
    margin: 0 14px;
    background: rgba(255, 255, 255, 0.08);
  }

  .wifi-page-heading {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 0 4px;
  }

  .wifi-page-navigation {
    display: flex;
    align-items: center;
    gap: 18px;
    font-size: 22px;
    line-height: 1;
    user-select: none;
  }

  .nav-chevron {
    color: rgba(255, 255, 255, 0.55);
    font-weight: 300;
  }

  .nav-chevron.disabled {
    color: rgba(255, 255, 255, 0.22);
  }

  .wifi-page-heading h1 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: rgba(255, 255, 255, 0.95);
  }

  .apple-settings-block,
  .apple-section-container {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .apple-section-header {
    padding-left: 10px;
    font-size: 13px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
  }

  .apple-wifi-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
  }

  .wifi-title-wrapper {
    display: flex;
    align-items: center;
    gap: 11px;
  }

  .wifi-status-icon-blue {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background: linear-gradient(180deg, #3294ff 0%, #007aff 100%);
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
    flex-shrink: 0;
  }

  .wifi-status-icon-blue.disabled {
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.45);
    box-shadow: none;
  }

  .apple-label-main {
    font-size: 13.5px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.94);
  }

  .apple-wifi-connected-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 14px;
  }

  .connected-meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .network-title-bold {
    font-size: 13px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.95);
    line-height: 1.3;
  }

  .connected-status-line {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .apple-status-dot-green {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: var(--sys-success);
    box-shadow: 0 0 0 1px rgba(48, 209, 88, 0.25);
    flex-shrink: 0;
  }

  .apple-status-dot-muted {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.3);
    flex-shrink: 0;
  }

  .network-subtitle-status {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.58);
    line-height: 1.25;
  }

  .connected-card-right {
    display: flex;
    align-items: center;
    gap: 11px;
    color: rgba(255, 255, 255, 0.85);
    flex-shrink: 0;
  }

  .network-row-anchor {
    position: relative;
  }

  .apple-other-empty-row {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 8px 14px;
  }

  .searching-text {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.45);
  }

  .apple-other-action-row {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 8px 14px;
  }

  .apple-footer-controls {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
  }

  .apple-btn-secondary,
  .apple-btn-action-panel {
    height: 23px;
    padding: 0 11px;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.92);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.12s ease;
  }

  .apple-btn-secondary:hover,
  .apple-btn-action-panel:hover {
    background: rgba(255, 255, 255, 0.22);
  }

  .apple-btn-secondary:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .apple-btn-primary {
    height: 24px;
    padding: 0 14px;
    border-radius: 6px;
    border: none;
    background: var(--sys-accent);
    color: #fff;
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
  }

  .apple-btn-primary:hover {
    background: #2b95ff;
  }

  .apple-btn-primary:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .apple-btn-help-circle {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.85);
    font-size: 13px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
  }

  .apple-btn-help-circle:hover {
    background: rgba(255, 255, 255, 0.22);
  }

  .mac-context-menu {
    position: absolute;
    top: calc(100% - 4px);
    right: 12px;
    z-index: 30;
    min-width: 190px;
    padding: 5px;
    border-radius: 8px;
    background: rgba(40, 40, 44, 0.96);
    border: 1px solid rgba(255, 255, 255, 0.16);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(20px);
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .mac-menu-item {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 5px 8px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: rgba(255, 255, 255, 0.92);
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
  }

  .mac-menu-item:hover {
    background: var(--sys-accent);
    color: #fff;
  }

  .mac-menu-item.destructive:hover {
    background: var(--sys-danger);
    color: #fff;
  }

  .menu-check-slot {
    width: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .mac-menu-divider {
    height: 1px;
    margin: 4px 6px;
    background: rgba(255, 255, 255, 0.12);
  }

  .wifi-feedback {
    margin: 0;
    text-align: right;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.52);
  }

  .wifi-dialog-backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .wifi-dialog {
    width: 100%;
    max-width: 420px;
    padding: 18px 20px;
    border-radius: 12px;
    background: #2b2b2e;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55);
    color: rgba(255, 255, 255, 0.92);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .wifi-dialog-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .wifi-dialog h2 {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  }

  .wifi-dialog-subtitle {
    margin: 2px 0 0;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.58);
  }

  .wifi-sheet-group {
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .wifi-sheet-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 12px;
    font-size: 12.5px;
  }

  .wifi-details-dl {
    margin: 0;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12.5px;
  }

  .wifi-details-dl > div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  .wifi-details-dl dt {
    color: rgba(255, 255, 255, 0.55);
  }

  .wifi-details-dl dd {
    margin: 0;
    color: rgba(255, 255, 255, 0.9);
  }

  .wifi-form-grid {
    display: grid;
    grid-template-columns: 110px 1fr;
    align-items: center;
    gap: 10px 12px;
    font-size: 12.5px;
  }

  .mac-input,
  .mac-select {
    height: 26px;
    padding: 0 8px;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    font-size: 12.5px;
  }

  .mac-select :global(option) {
    background: #2b2b2e;
    color: #fff;
  }

  .wifi-mac-row {
    display: flex;
    justify-content: space-between;
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.72);
  }

  .wifi-advanced-header {
    font-size: 12.5px;
    font-weight: 600;
  }

  .wifi-advanced-list {
    max-height: 150px;
    overflow-y: auto;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.04);
    padding: 6px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .wifi-advanced-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12.5px;
  }

  .wifi-dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .wifi-dialog-actions.between {
    justify-content: space-between;
  }

  .danger-text {
    color: #ff6961;
  }

  :global(.light-theme) .wifi-settings-wrapper {
    color: rgba(29, 29, 31, 0.92);
  }

  :global(.light-theme) .wifi-settings-wrapper .wifi-page-heading h1 {
    color: rgba(29, 29, 31, 0.95);
  }

  :global(.light-theme) .wifi-settings-wrapper .nav-chevron {
    color: rgba(29, 29, 31, 0.55);
  }

  :global(.light-theme) .wifi-settings-wrapper .nav-chevron.disabled {
    color: rgba(29, 29, 31, 0.22);
  }

  :global(.light-theme) .wifi-settings-wrapper .apple-section-header,
  :global(.light-theme) .wifi-settings-wrapper .apple-label-main,
  :global(.light-theme) .wifi-settings-wrapper .network-title-bold {
    color: rgba(29, 29, 31, 0.88);
  }

  :global(.light-theme) .wifi-settings-wrapper .network-subtitle-status,
  :global(.light-theme) .wifi-settings-wrapper .searching-text,
  :global(.light-theme) .wifi-settings-wrapper .wifi-feedback,
  :global(.light-theme) .wifi-settings-wrapper .wifi-dialog-subtitle,
  :global(.light-theme) .wifi-settings-wrapper .wifi-mac-row,
  :global(.light-theme) .wifi-settings-wrapper .wifi-details-dl dt {
    color: rgba(29, 29, 31, 0.58);
  }

  :global(.light-theme) .wifi-settings-wrapper .connected-card-right,
  :global(.light-theme) .wifi-settings-wrapper .wifi-status-icon-blue.disabled {
    color: rgba(29, 29, 31, 0.68);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.apple-network-name),
  :global(.light-theme) .wifi-settings-wrapper :global(.checkmark-gutter),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-meta-icon),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-connecting-label),
  :global(.light-theme) .wifi-settings-wrapper :global(.toggle-main-label),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-sheet-row),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-advanced-header),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-advanced-item),
  :global(.light-theme) .wifi-settings-wrapper :global(.wifi-details-dl dd) {
    color: rgba(29, 29, 31, 0.92);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.toggle-hint-desc) {
    color: rgba(29, 29, 31, 0.58);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.apple-icon-circle-btn) {
    border-color: rgba(29, 29, 31, 0.38);
    color: rgba(29, 29, 31, 0.68);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.apple-icon-circle-btn:hover),
  :global(.light-theme)
    .wifi-settings-wrapper
    :global(.apple-list-row.is-menu-open .apple-icon-circle-btn) {
    background: rgba(0, 0, 0, 0.08);
    border-color: rgba(29, 29, 31, 0.55);
    color: rgba(29, 29, 31, 0.9);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-hover-action),
  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-secondary),
  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-action-panel) {
    border-color: rgba(0, 0, 0, 0.1);
    background: rgba(0, 0, 0, 0.06);
    color: rgba(29, 29, 31, 0.92);
  }

  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-hover-action:hover),
  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-secondary:hover),
  :global(.light-theme) .wifi-settings-wrapper :global(.apple-btn-action-panel:hover) {
    background: rgba(0, 0, 0, 0.1);
  }
</style>

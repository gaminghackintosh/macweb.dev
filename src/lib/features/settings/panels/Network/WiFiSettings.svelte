<script lang="ts">
  import { onDestroy } from 'svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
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

  const connectTimers = new Set<ReturnType<typeof setTimeout>>();

  onDestroy(() => {
    for (const timer of connectTimers) clearTimeout(timer);
    connectTimers.clear();
  });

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

    const timer = setTimeout(() => {
      connectTimers.delete(timer);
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
    connectTimers.add(timer);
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
    <div class="apple-settings-block">
      <SettingsGroup class="ms-group">
        <div class="apple-wifi-header-row">
          <div class="wifi-title-wrapper">
            <div class="wifi-status-icon-blue{!wifiEnabled ? ' disabled' : ''}">
              <UiIcon name="Wifi" size={18} strokeWidth={2.3} aria-label="Wi-Fi" />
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
                  <UiIcon name="LockKeyhole" size={13} strokeWidth={2} />
                {/if}
                <UiIcon name="Wifi" size={15} strokeWidth={2} />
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
        <SettingsGroup class="ms-group">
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
        <SettingsGroup class="ms-group">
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
                        {#if net.autoJoin}<UiIcon name="Check" size={12} strokeWidth={2.5} />{/if}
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
        <SettingsGroup class="ms-group">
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
        <SettingsGroup class="ms-group">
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
            <UiIcon name="Wifi" size={18} strokeWidth={2.3} />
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


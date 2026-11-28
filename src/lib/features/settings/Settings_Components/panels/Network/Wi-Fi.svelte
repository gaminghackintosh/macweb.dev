<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import LockIcon from '../../SettingsIcons/LockIcon.svelte';
  import WifiSignalIcon from '../../SettingsIcons/WifiSignalIcon.svelte';
  import NetworkRow from './NetworkRow.svelte';
  import ToggleRow from './ToggleRow.svelte';
  import wifiIcon from '$lib/assets/icons/Settings_menuSections/Network/Wi-Fi.png';

  interface Network {
    id: number;
    name: string;
    secured: boolean;
    signal: number;
    connected: boolean;
  }

  const NAME_PREFIXES = ['Nova', 'Aurora', 'Orbit', 'Lumen', 'Zephyr', 'Nimbus', 'Vega', 'Quasar', 'Cobalt', 'Krypton'];
  const NAME_SUFFIXES = ['Link', 'Wave', 'Net', 'Hub', 'Node', 'Sphere'];
  const NAME_BANDS = ['2.4G', '5G'];

  const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

  const randomNetworkName = () => `${pick(NAME_PREFIXES)}${pick(NAME_SUFFIXES)}_${pick(NAME_BANDS)}`;

  // Каждое имя генерируется случайно, но без дублей внутри списка
  function createNetworks(): Network[] {
    const used = new Set<string>();

    const nextName = () => {
      let name = randomNetworkName();
      while (used.has(name)) name = randomNetworkName();
      used.add(name);
      return name;
    };

    // Как в macOS: подключённая сеть стоит в середине списка
    return [0, 1, 2].map((index) => ({
      id: index + 1,
      name: nextName(),
      secured: true,
      signal: index === 1 ? 3 : pick([1, 2, 3]),
      connected: index === 1
    }));
  }

  let wifiEnabled = $state(true);
  let askToJoin = $state(false);
  let askToJoinHotspots = $state(false);
  let networks = $state<Network[]>(createNetworks());

  const connectedNetwork = $derived(networks.find((net) => net.connected) ?? networks[0]);

  function connectTo(id: number) {
    networks = networks.map((net) => ({ ...net, connected: net.id === id }));
  }
</script>

<SettingsPanel
  title="Wi-Fi"
  description="Connect to wireless networks and manage your Wi-Fi settings"
  icon="wifi"
>
  <div class="wifi-settings-wrapper">
    <!-- БЛОК ТЕКУЩЕГО СТАТУСА И ВКЛЮЧЕНИЯ -->
    <div class="apple-settings-block">
      <SettingsGroup>
        <div class="apple-wifi-header-row">
          <div class="wifi-title-wrapper">
            <div class="wifi-status-icon-blue{!wifiEnabled ? ' disabled' : ''}">
              <img src={wifiIcon} alt="Wi-Fi" />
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
              <LockIcon />
              <WifiSignalIcon level={connectedNetwork.signal} />
              <button class="apple-btn-secondary">Details…</button>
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
              onMore={() => console.log('Options for:', net.name)}
            />
          {/each}
        </SettingsGroup>
      </div>

      <div class="apple-section-container">
        <div class="apple-section-header">Other Networks</div>
        <SettingsGroup>
          <div class="apple-other-networks-box">
            <span class="searching-text">No Networks</span>
            <button class="apple-btn-secondary">Other…</button>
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
        <button class="apple-btn-action-panel">Advanced…</button>
        <button class="apple-btn-help-circle" aria-label="Help">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
          </svg>
        </button>
      </div>
    {/if}
  </div>
</SettingsPanel>

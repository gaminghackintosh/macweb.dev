<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import PageHeading from '../../PageHeading.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';

  interface VpnConfiguration {
    id: number;
    name: string;
    server: string;
    connected: boolean;
  }

  let configurations = $state<VpnConfiguration[]>([
    { id: 1, name: 'Corporate VPN', server: 'vpn.example.com', connected: false },
    { id: 2, name: 'Home VPN', server: 'home.example.net', connected: false }
  ]);
  let addOpen = $state(false);
  let draftName = $state('');
  let draftServer = $state('');

  function toggleConfiguration(configuration: VpnConfiguration) {
    configurations = configurations.map((item) =>
      item.id === configuration.id ? { ...item, connected: !item.connected } : item
    );
  }

  function openAddConfiguration() {
    draftName = '';
    draftServer = '';
    addOpen = true;
  }

  function saveConfiguration() {
    const name = draftName.trim();
    if (!name) return;
    configurations = [
      ...configurations,
      {
        id: Date.now(),
        name,
        server: draftServer.trim() || 'Not configured',
        connected: false
      }
    ];
    addOpen = false;
  }
</script>

<SettingsPanel title="VPN" icon="vpn">
  <div class="system-settings-page">
    <PageHeading title="VPN" />

    <SettingsGroup class="ms-group">
      {#each configurations as configuration, index (configuration.id)}
        <div class="ms-mode-row">
          <div class="ms-mode-row__left">
            <div class="ms-mode-row__icon ms-mode-row__icon--purple">
              <UiIcon name="LockKeyhole" size={15} strokeWidth={2.1} />
            </div>
            <div class="ms-mode-row__text">
              <span class="ms-mode-row__name">{configuration.name}</span>
              <span class="ms-mode-row__state">
                {configuration.connected ? 'Connected' : 'Not Connected'}
              </span>
            </div>
          </div>
          <ToggleSwitch
            checked={configuration.connected}
            aria-label={`${configuration.name} VPN`}
            onChange={() => toggleConfiguration(configuration)}
          />
        </div>
        {#if index < configurations.length - 1}
          <div class="sg-divider"></div>
        {/if}
      {/each}
    </SettingsGroup>

    <button type="button" class="ms-action-row" onclick={() => {}}>
      <span class="ms-action-row__inner">
        <span>VPN &amp; Privacy…</span>
        <span class="ms-action-row__chevron" aria-hidden="true">›</span>
      </span>
    </button>

    <button type="button" class="apple-btn-secondary" onclick={openAddConfiguration}>
      Add VPN Configuration…
    </button>
  </div>
</SettingsPanel>

{#if addOpen}
  <div
    class="ms-dialog-backdrop"
    role="presentation"
    onclick={(event) => {
      if (event.target === event.currentTarget) addOpen = false;
    }}
  >
    <div
      class="ms-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vpn-dialog-title"
      tabindex="-1"
    >
      <h2 id="vpn-dialog-title">Add VPN Configuration</h2>
      <p class="ms-dialog__subtitle">Enter the details for the VPN connection.</p>
      <div class="ms-form-field">
        <label for="vpn-name">Description</label>
        <input
          id="vpn-name"
          type="text"
          placeholder="VPN name"
          bind:value={draftName}
          onkeydown={(event) => event.key === 'Enter' && saveConfiguration()}
        />
      </div>
      <div class="ms-form-field">
        <label for="vpn-server">Server Address</label>
        <input
          id="vpn-server"
          type="text"
          placeholder="vpn.example.com"
          bind:value={draftServer}
          onkeydown={(event) => event.key === 'Enter' && saveConfiguration()}
        />
      </div>
      <div class="ms-dialog__actions">
        <button type="button" class="apple-btn-secondary" onclick={() => (addOpen = false)}>
          Cancel
        </button>
        <button type="button" class="apple-btn-secondary" onclick={saveConfiguration}>Add</button>
      </div>
    </div>
  </div>
{/if}

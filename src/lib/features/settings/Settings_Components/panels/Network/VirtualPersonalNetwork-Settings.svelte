<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let vpn = $state(false);
  let server = $state('Not configured');
  let encryption = $state('AES-256');
  let configOpen = $state(false);
  let draftServer = $state('');
  let draftEncryption = $state('AES-256');

  function openConfig() {
    draftServer = server === 'Not configured' ? '' : server;
    draftEncryption = encryption;
    configOpen = true;
  }

  function saveConfig() {
    server = draftServer.trim() || 'Not configured';
    encryption = draftEncryption;
    configOpen = false;
  }
</script>

<SettingsPanel title="VPN" icon="vpn">
  <SettingsGroup>
    <ToggleSwitch
      label="VPN"
      description={vpn ? 'Connected' : 'Disconnected'}
      checked={vpn}
      onChange={() => (vpn = !vpn)}
    />
  </SettingsGroup>

  <SettingsGroup label="Configuration">
    <SettingsRow label="Server" value={server} />
    <div class="sg-divider"></div>
    <SettingsRow label="Encryption" value={encryption} />
    <div class="sg-divider"></div>
    <SettingsRow label="Configure VPN" chevron onClick={openConfig} />
  </SettingsGroup>
</SettingsPanel>

{#if configOpen}
  <div
    class="wifi-dialog-backdrop"
    role="presentation"
    onclick={(event) => {
      if (event.target === event.currentTarget) configOpen = false;
    }}
  >
    <div
      class="wifi-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vpn-dialog-title"
      tabindex="-1"
    >
      <button
        type="button"
        class="wifi-dialog-close"
        aria-label="Close"
        onclick={() => (configOpen = false)}
      >
        ×
      </button>
      <h2 id="vpn-dialog-title">Configure VPN</h2>
      <div class="wifi-form-field">
        <label for="vpn-server">Server Address</label>
        <input
          id="vpn-server"
          type="text"
          placeholder="vpn.example.com"
          bind:value={draftServer}
          onkeydown={(event) => event.key === 'Enter' && saveConfig()}
        />
      </div>
      <div class="wifi-form-field">
        <label for="vpn-encryption">Encryption</label>
        <select id="vpn-encryption" bind:value={draftEncryption}>
          <option value="AES-256">AES-256</option>
          <option value="ChaCha20-Poly1305">ChaCha20-Poly1305</option>
          <option value="AES-128">AES-128</option>
        </select>
      </div>
      <div class="wifi-dialog-actions">
        <button type="button" class="apple-btn-secondary" onclick={() => (configOpen = false)}>
          Cancel
        </button>
        <button type="button" class="apple-btn-secondary" onclick={saveConfig}> Save </button>
      </div>
    </div>
  </div>
{/if}

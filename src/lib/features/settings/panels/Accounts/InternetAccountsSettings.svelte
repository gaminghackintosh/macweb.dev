<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
</script>

<SettingsPanel title="Internet Accounts" icon="internetaccounts">
  <SettingsGroup label="Accounts">
    <SettingsRow label="Add Account..." chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <div class="accounts-list" style="padding: 10px">
      <div class="account-item" style="padding: 12px; border-bottom: 1px solid rgba(0,0,0,0.1)">
        <div style="font-weight: 600">iCloud</div>
        <div style="font-size: 12px; color: #666">user@example.com</div>
      </div>
    </div>
  </SettingsGroup>
</SettingsPanel>

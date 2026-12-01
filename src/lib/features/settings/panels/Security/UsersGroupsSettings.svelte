<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
</script>

<SettingsPanel title="Users & Groups" icon="users">
  <SettingsGroup label="Current User">
    <div class="user-info" style="display: flex; align-items: center; gap: 12px; padding: 12px">
      <div
        class="user-avatar"
        style="width: 50px; height: 50px; border-radius: 50%; background: #007AFF"
      ></div>
      <div>
        <div style="font-weight: 600">User</div>
        <div style="font-size: 12px; color: #666">Administrator</div>
      </div>
    </div>
    <div class="sg-divider"></div>
    <SettingsRow label="Change Account Type..." chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Delete Account..." chevron onClick={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Other Users">
    <SettingsRow label="Guest User" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

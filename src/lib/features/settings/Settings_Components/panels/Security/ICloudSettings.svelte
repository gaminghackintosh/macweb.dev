<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  let icloudDrive = $state(true);
  let icloudPhotos = $state(true);
  let icloudBackup = $state(false);
  let findMyMac = $state(true);

  const storageUsed = 12;
  const storageTotal = 50;
  const storagePercent = (storageUsed / storageTotal) * 100;
</script>

<SettingsPanel title="iCloud">
  <SettingsGroup>
    <div class="apple-id-card">
      <div class="apple-id-avatar-large">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#007AFF">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      </div>
      <div class="apple-id-info-card">
        <span class="apple-id-name">ghost</span>
        <span class="apple-id-email">ghost@icloud.com</span>
      </div>
    </div>
  </SettingsGroup>

  <SettingsGroup label="Storage">
    <div class="storage-card">
      <div class="storage-bar-container">
        <div class="storage-bar" style="width: {storagePercent}%"></div>
      </div>
      <div class="storage-info">
        <span class="storage-used">{storageUsed} GB of {storageTotal} GB used</span>
        <button class="manage-storage-btn">Manage...</button>
      </div>
    </div>
  </SettingsGroup>

  <SettingsGroup label="Apps Using iCloud">
    <ToggleSwitch label="iCloud Drive" description="Access your files from any device" checked={icloudDrive} onChange={() => (icloudDrive = !icloudDrive)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Photos" description="Sync your photos across all devices" checked={icloudPhotos} onChange={() => (icloudPhotos = !icloudPhotos)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="iCloud Backup" description="Automatically backup your Mac" checked={icloudBackup} onChange={() => (icloudBackup = !icloudBackup)} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Find My Mac" description="Locate your Mac if it's lost or stolen" checked={findMyMac} onChange={() => (findMyMac = !findMyMac)} />
  </SettingsGroup>

  <SettingsGroup>
    <SettingsRow label="iCloud Keychain" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Mail" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Notes" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Reminders" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Safari" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>

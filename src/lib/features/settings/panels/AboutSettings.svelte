<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SettingsGroup from '$lib/features/settings/components/SettingsGroup.svelte';
  import SettingsRow from '$lib/features/settings/components/SettingsRow.svelte';
  import AccountDeviceRow from './AccountDeviceRow.svelte';
  import appleIdAvatar from '$lib/assets/images/logo/logo_marivessence.jpg';
</script>

<SettingsPanel title="Apple Account">
  <div class="apple-account">
    <header class="apple-account-hero">
      <div class="apple-account-avatar">
        <img src={appleIdAvatar} alt="Mari Vessence" />
      </div>
      <div class="apple-account-identity">
        <h2 class="apple-account-name">Mari Vessence</h2>
        <p class="apple-account-email">mari@macweb.dev</p>
      </div>
    </header>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Personal Information" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Sign-In & Security" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Payment & Shipping" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="iCloud" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Media & Purchases" chevron onClick={() => {}} />
      <div class="sg-divider"></div>
      <SettingsRow label="Family Sharing" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup label="Devices" class="ms-group">
      <AccountDeviceRow kind="macmini" name="Mac mini" meta="This Mac · macOS Tahoe 26.0.1" />
      <div class="sg-divider"></div>
      <AccountDeviceRow kind="macbook" name="MacBook Pro 14″" meta="macOS Tahoe 26.0.1" />
      <div class="sg-divider"></div>
      <AccountDeviceRow kind="iphone" name="iPhone 15 Pro" meta="iOS 18.2" />
      <div class="sg-divider"></div>
      <AccountDeviceRow kind="ipad" name="iPad Pro 11″" meta="iPadOS 18.2" />
      <div class="sg-divider"></div>
      <AccountDeviceRow kind="watch" name="Apple Watch Series 9" meta="watchOS 11.2" />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <SettingsRow label="Contact Key Verification" chevron onClick={() => {}} />
    </SettingsGroup>

    <SettingsGroup class="ms-group">
      <button type="button" class="apple-account-signout">
        <span>Sign Out…</span>
      </button>
    </SettingsGroup>

    <footer class="apple-account-footer">
      <a
        class="apple-account-privacy"
        href="https://account.apple.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Apple Account &amp; Privacy…
      </a>
    </footer>
  </div>
</SettingsPanel>

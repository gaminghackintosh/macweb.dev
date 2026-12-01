<script lang="ts">
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';
  import SpecRow from './SpecRow.svelte';
  import macOS26Tahoe from '$lib/assets/images/logo/MacOS_Tahoe_Logo.png';

  function handleSerialClick() {
    navigator.clipboard?.writeText('HACKW192K98X');
  }
</script>

<SettingsPanel title="About" hideHeader={true} padded={false}>
  <div class="about-panel">
    <!-- ── Hero ── -->
    <div class="about-hero">
      <div class="about-icon-bg">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-.8 1.94-.8s.16 1.06-.59 1.91c-.7.81-1.87.76-1.87.76s-.21-1.02.52-1.87z"
          />
        </svg>
      </div>
      <div class="about-hero-text">
        <h1 class="about-title">macweb.dev</h1>
        <p class="about-subtitle">Virtual Mac · Browser Edition</p>
      </div>
    </div>

    <!-- ── Specifications ── -->
    <div class="sg-wrapper">
      <div class="sg-card">
        <SpecRow label="Chip" value="Apple M3 Max (Virtual 16-Core)" />
        <div class="sg-divider"></div>
        <SpecRow label="Memory" value="16 GB LPDDR5X" />
        <div class="sg-divider"></div>
        <SpecRow label="Startup Disk" value="Macintosh HD" />
        <div class="sg-divider"></div>
        <SpecRow
          label="Serial Number"
          value="HACKW192K98X"
          actionable={true}
          onClick={handleSerialClick}
        />
      </div>
    </div>

    <!-- ── macOS Version ── -->
    <div class="sg-wrapper">
      <div class="sg-label">Operating System</div>
      <div class="sg-card">
        <div class="os-row">
          <div class="os-row-left">
            <div class="os-icon">
              <img src={macOS26Tahoe} alt="macOS Tahoe" class="os-icon-img" />
            </div>
            <div class="os-info">
              <div class="os-name-row">
                <span class="os-name">macOS Tahoe</span>
                <span class="os-version">Version 26.0.1</span>
              </div>
              <span class="os-build">Build 23A344</span>
            </div>
          </div>
          <button class="apple-btn-secondary">Software Update…</button>
        </div>
      </div>
    </div>

    <!-- ── Storage ── -->
    <div class="sg-wrapper">
      <div class="sg-label">Storage</div>
      <div class="sg-card">
        <div class="storage-row">
          <div class="storage-header">
            <span class="storage-name">Macintosh HD</span>
            <span class="storage-capacity">342 GB available of 512 GB</span>
          </div>
          <div class="storage-bar">
            <div class="storage-bar-fill" style="width: 33%"></div>
          </div>
          <div class="storage-legend">
            <div class="legend-item">
              <span class="legend-dot system"></span>
              <span>System</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot available"></span>
              <span>Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Footer ── -->
    <div class="about-footer">
      <div class="footer-links">
        <button class="footer-link">System Report…</button>
        <span class="footer-divider"></span>
        <button class="footer-link">License Agreement</button>
      </div>
      <p class="footer-copyright">™ &amp; © 1983–2026 Apple Inc. All rights reserved.</p>
      <p class="footer-disclaimer">
        macweb.dev is a fan project and is not affiliated with Apple Inc.
      </p>
    </div>
  </div>
</SettingsPanel>

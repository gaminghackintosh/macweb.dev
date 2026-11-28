<script lang="ts">
  import AssetIcon from '$components/AssetIcon.svelte';
  import { APP_ICONS } from '$lib/constants/paths';

  interface Props {
    onClose: () => void;
  }

  let { onClose }: Props = $props();

  // Close only when the backdrop itself is clicked, not the window.
  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }
</script>

<div class="about-mac-backdrop" onclick={handleBackdropClick} role="presentation">
  <div class="about-mac-window">
    <div class="about-mac-titlebar">
      <div class="about-mac-traffic">
        <div class="tl tl-close" onclick={onClose} role="presentation"></div>
        <div class="tl tl-min"></div>
        <div class="tl tl-max"></div>
      </div>
      <span class="about-mac-title">About This Mac</span>
    </div>

    <div class="about-mac-content">
      <div class="about-mac-left">
        <div class="about-mac-icon">
          <AssetIcon path={APP_ICONS.logotype} size={80} />
        </div>
        <div class="about-mac-version">
          <span class="about-mac-os-name">macOS</span>
          <span class="about-mac-os-version">Tahoe</span>
          <span class="about-mac-os-build">Version 26.0.1</span>
        </div>
        <div class="about-mac-disclaimer">
          <span>™ &amp; © 1983–2026 Apple Inc.</span>
          <span>All rights reserved.</span>
        </div>
      </div>

      <div class="about-mac-right">
        <div class="about-mac-specs">
          <div class="about-mac-spec-row">
            <span class="spec-label">Chip</span>
            <span class="spec-value">Apple M3 Max</span>
          </div>
          <div class="about-mac-spec-row">
            <span class="spec-label">Memory</span>
            <span class="spec-value">16 GB LPDDR5X</span>
          </div>
          <div class="about-mac-spec-row">
            <span class="spec-label">Storage</span>
            <span class="spec-value">512 GB SSD</span>
          </div>
          <div class="about-mac-spec-row">
            <span class="spec-label">Serial</span>
            <span class="spec-value">HACKW192K98X</span>
          </div>
          <div class="about-mac-spec-row">
            <span class="spec-label">Graphics</span>
            <span class="spec-value">Integrated 16-core</span>
          </div>
        </div>

        <div class="about-mac-actions">
          <button class="about-mac-btn">More Info...</button>
          <button class="about-mac-btn">Service</button>
        </div>
      </div>
    </div>
  </div>
</div>

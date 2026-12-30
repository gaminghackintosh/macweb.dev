<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import MacMiniM5Pro_img from '$lib/assets/images/About_This_Mac/MacMiniM5Pro.png';

  import { windowManager } from '$lib/stores/windowManager.svelte';

  import { settingsNavigation } from '$lib/stores/settingsNavigation.svelte';

  interface Props {
    onClose: () => void;
  }

  let { onClose }: Props = $props();

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  function openSystemInformation() {
    onClose();

    windowManager.openApp('settings');

    settingsNavigation.openInformation();
  }
</script>

<div
  class="about-mac-backdrop"
  onclick={handleBackdropClick}
  role="presentation"
  oncontextmenu={(event) => {
    event.preventDefault();
    event.stopPropagation();
  }}
>
  <div class="about-mac-window">
    <div class="about-mac-titlebar">
      <div class="about-mac-traffic">
        <div class="tl tl-close" onclick={onClose} role="presentation"></div>

        <div class="tl tl-min"></div>

        <div class="tl tl-max"></div>
      </div>
    </div>

    <div class="about-mac-content">
      <div class="about-mac-device" aria-hidden="true">
        <img src={MacMiniM5Pro_img} alt="Mac mini M5 Pro" />
      </div>

      <div class="about-mac--content">
        <div class="about-mac-identity">
          <h1>Mac mini</h1>

          <p>M5 Pro, 2026</p>
        </div>

        <div class="about-mac-specs">
          <div class="about-mac-spec-row">
            <span class="spec-label">{t('Chip')}</span>

            <span class="spec-value">Apple M5</span>
          </div>

          <div class="about-mac-spec-row">
            <span class="spec-label">{t('Memory')}</span>

            <span class="spec-value">16 GB</span>
          </div>

          <div class="about-mac-spec-row">
            <span class="spec-label">{t('Serial Number')}</span>

            <span class="spec-value">HACKW192K98X</span>
          </div>

          <div class="about-mac-spec-row">
            <span class="spec-label">macOS</span>

            <span class="spec-value">Tahoe 26.0.1</span>
          </div>
        </div>

        <div class="about-mac-actions">
          <button class="about-mac-btn" onclick={openSystemInformation}>{t('More Info...')}</button>
        </div>

        <div class="about-mac-footer">
          <button class="about-mac-regulatory">{t('Regulatory Certification')}</button>

          <span>™ and © 1983–2026 Apple Inc.</span>

          <span>{t('All rights reserved.')}</span>
        </div>
      </div>
    </div>
  </div>
</div>

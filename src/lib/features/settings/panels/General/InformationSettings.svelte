<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import { onMount } from 'svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import SpecRow from '../SpecRow.svelte';
  import { githubStatus } from '$lib/stores/githubStatus.svelte';

  import MacMiniM5Pro_img from '$lib/assets/images/About_This_Mac/MacMiniM5Pro.png';

  let copiedSerial = $state(false);

  onMount(() => {
    void githubStatus.load();
  });

  function handleSerialClick() {
    navigator.clipboard?.writeText('HACKW192K98X');
    copiedSerial = true;
    setTimeout(() => {
      copiedSerial = false;
    }, 1600);
  }
</script>

<div class="about-panel info-panel">
  <!-- ── Centered Mac mini hero ── -->
  <header class="info-hero">
    <div class="info-device" aria-hidden="true">
      <img src={MacMiniM5Pro_img} alt="Mac mini M5 Pro" />
    </div>

    <h2 class="info-device-name">Mac mini</h2>
    <p class="info-device-model">M5, 2026</p>
  </header>

  <!-- ── Hardware ── -->
  <SettingsGroup class="ms-group">
    <SettingsRow label="Name" value="Mac mini" />
    <div class="sg-divider"></div>
    <SettingsRow label="Chip" value="Apple M5" />
    <div class="sg-divider"></div>
    <SettingsRow label="Memory" value="16 GB" />
    <div class="sg-divider"></div>
    <SettingsRow label="Serial Number">
      <button
        type="button"
        class="info-serial"
        title="Copy serial number"
        onclick={handleSerialClick}
      >
        {copiedSerial ? 'Copied' : 'HACKW192K98X'}
      </button>
    </SettingsRow>
    <div class="sg-divider"></div>
    <SettingsRow label="Coverage">
      <button type="button" class="info-action">Details…</button>
    </SettingsRow>
  </SettingsGroup>

  <!-- ── macOS ── -->
  <SettingsGroup label="macOS" class="ms-group">
    <SettingsRow label="macOS" value="Version 26.0.1" />
    <div class="sg-divider"></div>
    <div class="sr-row info-detail-row">
      <div class="sr-left">
        <span class="sr-label">Displays</span>
      </div>
      <div class="info-detail">
        <span class="info-detail-primary">Built-in Retina Display</span>
        <span class="info-detail-secondary">27-inch (5120 × 2880)</span>
      </div>
    </div>
    <div class="sg-divider"></div>
    <div class="info-storage">
      <div class="info-storage-head">
        <span class="sr-label">{t("Storage")}</span>
        <div class="info-detail">
          <span class="info-detail-primary">Macintosh HD</span>
          <span class="info-detail-secondary">342 GB available of 512 GB</span>
        </div>
      </div>
      <div
        class="info-storage-bar"
        role="progressbar"
        aria-label="Macintosh HD storage"
        aria-valuenow={33}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div class="info-storage-bar-fill" style="width: 33%"></div>
      </div>
    </div>
  </SettingsGroup>

  <!-- ── GitHub ── -->
  <section class="sg-wrapper ms-group" aria-label="GitHub repository status">
    <div class="sg-label">GitHub</div>
    <div class="sg-card">
      <div class="about-github-head">
        <div class="about-github-copy">
          <span class="about-github-name">{githubStatus.data.repository}</span>
          <span class="about-github-meta">
            ★ {githubStatus.data.stars} · Forks {githubStatus.data.forks} · {githubStatus.data
              .contributors}
            {githubStatus.data.contributors === 1 ? 'contributor' : 'contributors'}
          </span>
        </div>
        <a
          class="apple-btn-secondary"
          href={githubStatus.data.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("Open")}
        </a>
      </div>
      <div class="sg-divider"></div>
      <div class="about-github-commit">
        <span class="about-github-commit-label">Latest commit</span>
        <div class="about-github-commit-value" title={githubStatus.data.latestCommit.message}>
          {#if githubStatus.data.latestCommit.sha}
            <code class="about-github-sha">{githubStatus.data.latestCommit.sha}</code>
          {/if}
          <span class="about-github-commit-msg">{githubStatus.data.latestCommit.message}</span>
        </div>
      </div>
      <div class="sg-divider"></div>
      <SpecRow label="Open issues" value={String(githubStatus.data.openIssues)} />
      <div class="sg-divider"></div>
      <SpecRow label="Latest release" value={githubStatus.data.latestRelease ?? 'None'} />
      <div class="sg-divider"></div>
      <SpecRow
        label="CI status"
        value={githubStatus.loading ? 'Syncing…' : githubStatus.data.ciStatus}
      />
    </div>
  </section>

  <!-- ── Footer ── -->
  <footer class="about-footer">
    <div class="footer-links">
      <button type="button" class="footer-link">System Report…</button>
      <span class="footer-divider" aria-hidden="true"></span>
      <button type="button" class="footer-link">License Agreement</button>
    </div>
    <p class="footer-copyright">
      ™ &amp; © 1983–{new Date().getFullYear()} Apple Inc. All rights reserved.
    </p>
    <p class="footer-disclaimer">
      macweb.dev is a fan project and is not affiliated with Apple Inc.
    </p>
  </footer>
</div>

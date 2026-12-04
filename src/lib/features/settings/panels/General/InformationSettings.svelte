<script lang="ts">
  import { onMount } from 'svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import SpecRow from '../SpecRow.svelte';
  import { githubStatus } from '$lib/stores/githubStatus.svelte';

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
      <svg viewBox="0 0 120 84" fill="none" role="presentation">
        <defs>
          <linearGradient
            id="info-mini-body"
            x1="60"
            y1="24"
            x2="60"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="currentColor" stop-opacity="0.2" />
            <stop offset="1" stop-color="currentColor" stop-opacity="0.07" />
          </linearGradient>
          <linearGradient
            id="info-mini-top"
            x1="60"
            y1="22"
            x2="60"
            y2="33"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="currentColor" stop-opacity="0.16" />
            <stop offset="1" stop-color="currentColor" stop-opacity="0.04" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="75" rx="32" ry="4" fill="currentColor" opacity="0.1" />
        <rect
          x="24"
          y="24"
          width="72"
          height="46"
          rx="9"
          fill="url(#info-mini-body)"
          stroke="currentColor"
          stroke-opacity="0.32"
        />
        <path d="M24 33h72" stroke="currentColor" stroke-opacity="0.12" />
        <rect x="24" y="24" width="72" height="9" rx="4.5" fill="url(#info-mini-top)" />
        <g transform="translate(53.5 39) scale(0.54)" fill="currentColor" opacity="0.58">
          <path
            d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-.8 1.94-.8s.16 1.06-.59 1.91c-.7.81-1.87.76-1.87.76s-.21-1.02.52-1.87z"
          />
        </g>
        <circle cx="34" cy="62" r="1.8" fill="currentColor" opacity="0.24" />
        <rect x="40" y="61" width="26" height="2" rx="1" fill="currentColor" opacity="0.18" />
      </svg>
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
        <span class="sr-label">Storage</span>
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
          Open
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
    <p class="footer-copyright">™ &amp; © 1983–2026 Apple Inc. All rights reserved.</p>
    <p class="footer-disclaimer">
      macweb.dev is a fan project and is not affiliated with Apple Inc.
    </p>
  </footer>
</div>

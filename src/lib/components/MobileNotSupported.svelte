<script lang="ts">
  import { onDestroy } from 'svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  const features: Array<{
    icon: IconName;
    title: string;
    desc: string;
    accent: string;
  }> = [
    {
      icon: 'Monitor',
      title: 'For large screens',
      desc: 'macOS interface recreated for screens from 1024 px',
      accent: '#38bdf8'
    },
    {
      icon: 'Sparkles',
      title: 'Living atmosphere',
      desc: 'Frosted glass, soft shadows and smooth animations',
      accent: '#a78bfa'
    },
    {
      icon: 'AppWindow',
      title: 'Real apps',
      desc: 'Finder, Terminal, Notes, Dock — just like on a Mac',
      accent: '#34c759'
    }
  ];

  let copied = $state(false);
  let shared = $state(false);

  const resetTimers = new Set<ReturnType<typeof setTimeout>>();

  function scheduleReset(reset: () => void) {
    const timer = setTimeout(() => {
      resetTimers.delete(timer);
      reset();
    }, 2500);
    resetTimers.add(timer);
  }

  onDestroy(() => {
    for (const timer of resetTimers) clearTimeout(timer);
    resetTimers.clear();
  });

  function copyLink() {
    navigator.clipboard?.writeText(window.location.href);
    copied = true;
    scheduleReset(() => (copied = false));
  }

  async function shareLink() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'macweb.dev',
          text: 'Open macweb.dev on a larger screen',
          url: window.location.href
        });
      } else {
        navigator.clipboard?.writeText(window.location.href);
      }
      shared = true;
      scheduleReset(() => (shared = false));
    } catch {
      return;
    }
  }
</script>

<div class="mns-backdrop">
  <div class="mns-aurora"></div>
  <div class="mns-desktop-bg"></div>

  <div class="mns-window" role="dialog" aria-modal="true" aria-labelledby="mns-heading">
    <div class="mns-rim"></div>

    <div class="mns-titlebar">
      <div class="mns-traffic" aria-hidden="true">
        <span class="tl tl-close"></span>
        <span class="tl tl-min"></span>
        <span class="tl tl-max"></span>
      </div>
      <div class="mns-titlebar-pill">
        <span class="mns-status-dot"></span>
        <span class="mns-titlebar-label">macweb.dev</span>
      </div>
      <div class="mns-titlebar-spacer"></div>
    </div>

    <div class="mns-body">
      <div class="mns-hero">
        <div class="mns-app-icon" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
            <defs>
              <linearGradient
                id="mnsIconBg"
                x1="6"
                y1="4"
                x2="58"
                y2="60"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stop-color="#1E293B" />
                <stop offset="100%" stop-color="#090D16" />
              </linearGradient>
              <radialGradient
                id="mnsIconGlow"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(18 14) rotate(45) scale(46)"
              >
                <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.55" />
                <stop offset="100%" stop-color="#0F172A" stop-opacity="0" />
              </radialGradient>
              <linearGradient
                id="mnsPeak"
                x1="32"
                y1="28"
                x2="32"
                y2="46"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stop-color="#7DD3FC" />
                <stop offset="100%" stop-color="#2563EB" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#mnsIconBg)" />
            <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#mnsIconGlow)" />
            <rect
              x="2.75"
              y="2.75"
              width="58.5"
              height="58.5"
              rx="14.25"
              stroke="white"
              stroke-opacity="0.28"
              stroke-width="1.5"
            />
            <rect
              x="13"
              y="14"
              width="38"
              height="31"
              rx="5"
              fill="white"
              fill-opacity="0.12"
              stroke="white"
              stroke-opacity="0.32"
              stroke-width="1.2"
            />
            <circle cx="17.5" cy="18.5" r="1.2" fill="#FF5F57" />
            <circle cx="21" cy="18.5" r="1.2" fill="#FEBC2E" />
            <circle cx="24.5" cy="18.5" r="1.2" fill="#28C840" />
            <path d="M16 43L27 29.5L34 38L38.5 32.5L48 43H16Z" fill="url(#mnsPeak)" />
            <rect
              x="19"
              y="48.5"
              width="26"
              height="5.5"
              rx="2.5"
              fill="white"
              fill-opacity="0.22"
            />
          </svg>
        </div>

        <div class="mns-hero-text">
          <div class="mns-badge">macOS Tahoe · Web Edition</div>
          <h1 id="mns-heading" class="mns-title">Open on a larger screen</h1>
          <p class="mns-description">
            macweb.dev recreates a full multi-window macOS desktop in your browser. Switch to a Mac
            or PC to explore the complete environment.
          </p>
        </div>
      </div>

      <div class="mns-features-box">
        <div class="mns-features" role="list">
          {#each features as feature (feature.title)}
            <div class="mns-feature-row" role="listitem">
              <div
                class="mns-feature-icon"
                style="--icon-accent: {feature.accent}"
                aria-hidden="true"
              >
                <UiIcon name={feature.icon} size={17} strokeWidth={2} />
              </div>
              <div class="mns-feature-text">
                <span class="mns-feature-title">{feature.title}</span>
                <span class="mns-feature-desc">{feature.desc}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <div class="mns-actions">
        <button
          type="button"
          class="mns-btn"
          class:mns-btn--success={copied}
          class:mns-btn--primary={!copied}
          onclick={copyLink}
        >
          {#if copied}
            <UiIcon name="Check" size={16} strokeWidth={2.4} />
            <span>Copied to clipboard</span>
          {:else}
            <UiIcon name="Copy" size={16} strokeWidth={2} />
            <span>Copy desktop link</span>
          {/if}
        </button>

        <button
          type="button"
          class="mns-btn mns-btn--secondary"
          onclick={shareLink}
          aria-label="Send link to another device"
        >
          <UiIcon name="ExternalLink" size={15} strokeWidth={2} />
          <span>{shared ? 'Sent!' : 'Send to Mac'}</span>
        </button>
      </div>

      <div class="mns-footer">
        <span>Requires viewport ≥ 1024px</span>
        <span class="mns-footer-dot">•</span>
        <span>© 2026 marivessence</span>
      </div>
    </div>
  </div>
</div>

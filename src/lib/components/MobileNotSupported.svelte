<script lang="ts">
  const features = [
    { icon: '🌄', title: 'For large screens', desc: 'macOS interface recreated for screens from 1024 px' },
    { icon: '✨', title: 'Living atmosphere', desc: 'Frosted glass, soft shadows and smooth animations' },
    { icon: '🖥️', title: 'Real apps', desc: 'Finder, Terminal, Notes, Dock — just like on a Mac' }
  ];

  let copied = $state(false);

  function copyLink() {
    navigator.clipboard?.writeText(window.location.href);
    copied = true;
    setTimeout(() => (copied = false), 2500);
  }
</script>

<div class="mns-backdrop">
  <div class="mns-desktop-bg"></div>
  <div class="mns-window" role="dialog" aria-modal="true">
    <div class="mns-titlebar">
      <div class="mns-traffic">
        <div class="tl tl-close" title="Desktop only"></div>
        <div class="tl tl-min"></div>
        <div class="tl tl-max"></div>
      </div>
      <span class="mns-titlebar-label">macweb.dev · Svelte</span>
      <div class="mns-titlebar-spacer"></div>
    </div>

    <div class="mns-body">
      <div class="mns-hero">
        <div class="mns-app-icon" aria-hidden="true"><span class="mns-app-icon-inner">🏔️</span></div>
        <div class="mns-hero-text">
          <h1 class="mns-title">Open on a larger screen</h1>
          <p class="mns-subtitle">macOS Experience · Svelte 5</p>
          <p class="mns-description">
            macweb.dev is a full macOS environment right in your browser, but it needs space.
            Use a laptop or desktop computer to enjoy the real Mac experience.
          </p>
        </div>
      </div>

      <div class="mns-features-box">
        <div class="mns-features" role="list">
          {#each features as feature (feature.title)}
            <div class="mns-feature-row" role="listitem">
              <div class="mns-feature-icon" aria-hidden="true">{feature.icon}</div>
              <div class="mns-feature-text">
                <span class="mns-feature-title">{feature.title}</span>
                <span class="mns-feature-desc">{feature.desc}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <div class="mns-actions">
        <button class="mns-btn" class:mns-btn--success={copied} class:mns-btn--primary={!copied} onclick={copyLink}>
          {#if copied}
            <span class="mns-btn-icon">✅</span><span>Link copied!</span>
          {:else}
            <span class="mns-btn-icon">📋</span><span>Copy link</span>
          {/if}
        </button>
      </div>

      <p class="mns-footer">© 2026 marivessence</p>
    </div>
  </div>
</div>

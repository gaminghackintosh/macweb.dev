<script lang="ts">
  const features = [
    { icon: '🌄', title: 'Для большого экрана', desc: 'Интерфейс macOS воссоздан для разрешения от 1024 px' },
    { icon: '✨', title: 'Живая атмосфера', desc: 'Матовое стекло, мягкие тени и плавные анимации' },
    { icon: '🖥️', title: 'Настоящие приложения', desc: 'Finder, Терминал, Notes, Dock — всё как на Mac' }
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
        <div class="tl tl-close" title="Доступно только на ПК"></div>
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
          <h1 class="mns-title">Откройте на большом экране</h1>
          <p class="mns-subtitle">macOS Experience · Svelte 5</p>
          <p class="mns-description">
            macweb.dev — это полноценная среда macOS прямо в браузере. На телефоне ей тесно.
            Возьмите ноутбук или компьютер, чтобы погрузиться в атмосферу настоящего Mac.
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
            <span class="mns-btn-icon">✅</span><span>Ссылка скопирована!</span>
          {:else}
            <span class="mns-btn-icon">📋</span><span>Скопировать ссылку</span>
          {/if}
        </button>
      </div>

      <p class="mns-footer">© 2026 gaminghackintosh</p>
    </div>
  </div>
</div>

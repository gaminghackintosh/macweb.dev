<script module lang="ts">
  export type LocalPage = 'about' | 'hackintosh' | 'cats' | 'surprise';
  export { default as SurprisePage } from './SurprisePage.svelte';
</script>

<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import { onDestroy } from 'svelte';
  import SurprisePage from './SurprisePage.svelte';

  interface Props {
    page?: LocalPage;
  }

  let { page = 'about' }: Props = $props();

  let catImg = $state<string | null>(null);
  let loading = $state(true);
  let controller: AbortController | null = null;

  async function fetchCat() {
    loading = true;
    controller?.abort();
    controller = new AbortController();
    try {
      const res = await fetch('https://api.thecatapi.com/v1/images/search?limit=1', {
        signal: controller.signal
      });
      const data = await res.json();
      if (data?.[0]?.url) catImg = data[0].url;
    } catch (e) {
      if ((e as Error).name !== 'AbortError') console.error(e);
    } finally {
      if (controller && !controller.signal.aborted) loading = false;
    }
  }

  $effect(() => {
    if (page === 'cats') void fetchCat();
  });

  onDestroy(() => controller?.abort());
</script>

{#if page === 'about'}
  <!-- ─── ABOUT PAGE ─────────────────────────────────────────────────── -->
  <div class="sf-local-page">
    <div class="sf-glass-card about-card">
      <div class="about-icon">🍎</div>
      <h1 class="sf-title">{t("About This Mac")}</h1>
      <p class="sf-subtitle"><strong>macweb.dev</strong> – macOS Sonoma web simulation.</p>

      <div class="sf-specs-list">
        <div class="sf-spec-row">
          <span class="sf-spec-label">Version</span>
          <span class="sf-spec-value">14.0.1 (23A344)</span>
        </div>
        <div class="sf-spec-row">
          <span class="sf-spec-label">Processor</span>
          <span class="sf-spec-value">Apple M5 (Virtual)</span>
        </div>
        <div class="sf-spec-row">
          <span class="sf-spec-label">Memory</span>
          <span class="sf-spec-value">16 GB LPDDR5X</span>
        </div>
        <div class="sf-spec-row">
          <span class="sf-spec-label">Graphics</span>
          <span class="sf-spec-value">Integrated GPU (16-core)</span>
        </div>
      </div>
    </div>
  </div>
{:else if page === 'hackintosh'}
  <!-- ─── HACKINTOSH PAGE ─────────────────────────────────────────────── -->
  <div class="sf-local-page">
    <div class="sf-glass-card">
      <div class="hero-icon">🖥️</div>
      <h1 class="sf-title">macweb.dev</h1>
      <p class="sf-description">
        Welcome to the project! Experience a web-native macOS environment running directly in your
        browser. No hardware required.
      </p>
      <div class="sf-source-links">
        <a
          href="https://github.com/gaminghackintosh/macweb.dev"
          target="_blank"
          rel="noreferrer"
          class="sf-btn sf-btn-primary"
        >
          View Source on GitHub
        </a>
        <a
          href="https://gitlab.com/marivessence/macweb.dev"
          target="_blank"
          rel="noreferrer"
          class="sf-btn sf-btn-secondary"
        >
          View Source on GitLab
        </a>
      </div>
    </div>
  </div>
{:else if page === 'cats'}
  <!-- ─── CATS PAGE ───────────────────────────────────────────────────── -->
  <div class="sf-local-page">
    <div class="sf-glass-card">
      <h1 class="sf-title">Random Cat</h1>
      <div class="cat-image-container">
        {#if loading}
          <div class="sf-spinner"></div>
        {:else if catImg}
          <img src={catImg} alt="Random Cat" class="cat-img" />
        {:else}
          <p class="sf-description">Could not load cat. Try again!</p>
        {/if}
      </div>
      <button class="sf-btn sf-btn-secondary" onclick={fetchCat} disabled={loading}>
        {loading ? 'Loading...' : 'Next Cat'}
      </button>
    </div>
  </div>
{:else}
  <SurprisePage />
{/if}

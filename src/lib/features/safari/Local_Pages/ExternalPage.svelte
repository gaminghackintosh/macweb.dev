<script lang="ts">
  import { onDestroy } from 'svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

  interface Props {
    url: string;
    title: string;
    allowed?: boolean;
    embed?: boolean;
    siteLabel?: string;
    siteDescription?: string;
    onOpenExternal: () => void;
    onCopyLink: () => void;
  }

  let {
    url,
    title,
    allowed = true,
    embed = true,
    siteLabel,
    siteDescription,
    onOpenExternal,
    onCopyLink
  }: Props = $props();

  let loading = $state(true);
  let showFallbackHint = $state(false);
  let loadTimer: ReturnType<typeof setTimeout> | null = null;

  function clearTimer() {
    if (loadTimer) {
      clearTimeout(loadTimer);
      loadTimer = null;
    }
  }

  $effect(() => {
    url;
    allowed;
    clearTimer();
    loading = Boolean(allowed && embed);
    showFallbackHint = false;

    if (allowed && embed) {
    // Some sites with X-Frame-Options / CSP do not trigger onerror and leave the frame blank.
      loadTimer = setTimeout(() => {
        showFallbackHint = true;
      }, 2500);
    }
  });

  function handleLoad() {
    clearTimer();
    loading = false;
  }

  onDestroy(() => clearTimer());
</script>

<div class="sf__external-page">
  {#if allowed && embed}
    <iframe
      {title}
      src={url}
      class="sf__external-frame"
      sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-presentation allow-scripts"
      referrerpolicy="no-referrer"
      onload={handleLoad}
    ></iframe>

    {#if showFallbackHint}
      <div class="sf__external-banner" role="status">
        <div>
          <strong>{siteLabel ?? title}</strong>
          <span>
            {siteDescription ? `${siteDescription} — ` : ''}if the site refuses embedding
            (X-Frame-Options / CSP), open it in an external tab.
          </span>
        </div>
        <button type="button" onclick={onOpenExternal}>
          <UiIcon name="ExternalLink" size={12} /> Open website
        </button>
      </div>
    {/if}
  {:else if allowed && !embed}
    <div class="sf__external-state sf__external-state--blocked">
      <UiIcon name="ExternalLink" size={42} />
      <strong>{siteLabel ?? title} does not allow embedded viewing</strong>
      <span>This website uses its own security policy. Open it in a separate browser tab.</span>
      <button type="button" onclick={onOpenExternal}>Open website</button>
    </div>
  {:else}
    <div class="sf__external-state sf__external-state--blocked">
      <UiIcon name="ShieldCheck" size={42} />
      <strong>This website is not approved</strong>
      <span>
        Add its hostname to <code>safari-sites.json</code> to allow it in Safari.
      </span>
      <small>{url}</small>
    </div>
  {/if}

  {#if loading && allowed && embed}
    <div class="sf__external-state">
      <div class="sf__external-spinner"></div>
      <strong>Loading {siteLabel ?? title}…</strong>
      <span>Checking whether this website allows embedding…</span>
    </div>
  {/if}

  <div class="sf__external-bar">
    <span>
      <UiIcon name="ShieldCheck" size={12} />
      {siteLabel ? `${siteLabel} · whitelist` : 'Isolated web view'}
    </span>
    <div>
      <button type="button" onclick={onCopyLink}><UiIcon name="Copy" size={12} /> Copy link</button>
      <button type="button" onclick={onOpenExternal}>
        <UiIcon name="ExternalLink" size={12} /> Open in new tab
      </button>
    </div>
  </div>
</div>

<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let viewportWidth = $state(0);
  let viewportHeight = $state(0);
  let handoffNote = $state('');
  let copiedState = $state<'none' | 'link' | 'brief'>('none');
  let shared = $state(false);

  const MIN_DESKTOP_WIDTH = 1024;
  const resetTimers = new Set<ReturnType<typeof setTimeout>>();

  function scheduleReset(reset: () => void, ms = 2200) {
    const timer = setTimeout(() => {
      resetTimers.delete(timer);
      reset();
    }, ms);
    resetTimers.add(timer);
  }

  function syncViewport() {
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
  }

  onMount(() => {
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  });

  onDestroy(() => {
    for (const timer of resetTimers) clearTimeout(timer);
    resetTimers.clear();
  });

  function buildHandoffUrl() {
    const url = new URL(window.location.href);
    const trimmed = handoffNote.trim();
    if (trimmed) {
      url.searchParams.set('note', trimmed.slice(0, 240));
    } else {
      url.searchParams.delete('note');
    }
    return url.toString();
  }

  async function copyHandoffLink() {
    const targetUrl = buildHandoffUrl();
    try {
      await navigator.clipboard?.writeText(targetUrl);
      copiedState = 'link';
      scheduleReset(() => (copiedState = 'none'));
    } catch {
      // ignore clipboard restrictions
    }
  }

  async function copySessionBrief() {
    const trimmed = handoffNote.trim();
    const brief = [
      `macweb.dev handoff (${viewportWidth}×${viewportHeight} -> ≥${MIN_DESKTOP_WIDTH}px)`,
      trimmed ? `Note: ${trimmed}` : 'Note: Open desktop workspace',
      window.location.href
    ].join('\n');

    try {
      await navigator.clipboard?.writeText(brief);
      copiedState = 'brief';
      scheduleReset(() => (copiedState = 'none'));
    } catch {
      // ignore
    }
  }

  async function shareToDevice() {
    const targetUrl = buildHandoffUrl();
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'macweb.dev',
          text: handoffNote.trim() || 'Continue on desktop',
          url: targetUrl
        });
      } else {
        await navigator.clipboard?.writeText(targetUrl);
      }
      shared = true;
      scheduleReset(() => (shared = false));
    } catch {
      return;
    }
  }

  const deficitPx = $derived(Math.max(0, MIN_DESKTOP_WIDTH - viewportWidth));
</script>

<div class="mns-backdrop">
  <div class="mns-panel" role="dialog" aria-modal="true" aria-labelledby="mns-heading">
    <div class="mns-card__chrome">
      <span></span>
      <span></span>
      <span></span>
      <code>macweb://error</code>
    </div>

    <div class="mns-telemetry">
      <span class="mns-dot" aria-hidden="true"></span>
      <span>VIEWPORT {viewportWidth || '—'}×{viewportHeight || '—'}</span>
      <span class="mns-sep" aria-hidden="true">/</span>
      <span>NEED +{deficitPx}PX</span>
    </div>

    <header class="mns-head">
      <div class="mns-kicker">MACWEB.DEV · DESKTOP REQUIRED</div>
      <h1 id="mns-heading" class="mns-title">Workspace locked to ≥ 1024 px</h1>
      <p class="mns-copy">
        Window tiling, pointer precision, and multi-app focus are built for desktop displays. Leave
        a note below to attach it to your handoff link.
      </p>
    </header>

    <div class="mns-handoff-box">
      <div class="mns-handoff-top">
        <label for="mns-note" class="mns-label">Handoff note</label>
        <span class="mns-counter">{handoffNote.length}/240</span>
      </div>
      <textarea
        id="mns-note"
        class="mns-textarea"
        rows="3"
        maxlength="240"
        bind:value={handoffNote}
        placeholder="What should be open or checked when you reach your Mac?"></textarea>
    </div>

    <div class="mns-actions">
      <button type="button" class="mns-btn mns-btn--primary" onclick={copyHandoffLink}>
        {copiedState === 'link' ? 'Handoff link copied' : 'Copy handoff link'}
      </button>

      <div class="mns-secondary-row">
        <button type="button" class="mns-btn mns-btn--secondary" onclick={copySessionBrief}>
          {copiedState === 'brief' ? 'Brief copied' : 'Copy brief'}
        </button>
        <button type="button" class="mns-btn mns-btn--secondary" onclick={shareToDevice}>
          {shared ? 'Shared' : 'Send'}
        </button>
      </div>
    </div>

    <footer class="mns-footer">
      <span>Svelte 5</span>
      <span class="mns-sep" aria-hidden="true">·</span>
      <a
        href="https://github.com/gaminghackintosh/macweb.dev"
        target="_blank"
        rel="noopener noreferrer"
        class="mns-link"
      >
        Source
      </a>
    </footer>
  </div>
</div>

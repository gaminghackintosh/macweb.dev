<script lang="ts">
  import AppleIcon from '$lib/components/icons/AppleIcon.svelte';
  import { classicDesktop } from './state.svelte';

  let showAppleMenu = $state(false);

  const activeTitle = $derived(
    classicDesktop.windows.find((win) => win.id === classicDesktop.activeId)?.title ?? 'Finder'
  );

  const clockText = $derived(
    classicDesktop.clock.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: !classicDesktop.use24Hour
    })
  );

  function openSettings() {
    classicDesktop.open('settings');
    showAppleMenu = false;
  }

  function closeActive() {
    if (classicDesktop.activeId) classicDesktop.close(classicDesktop.activeId);
    showAppleMenu = false;
  }
</script>

<div class="classic-menubar">
  <div class="classic-menubar__left">
    <button
      type="button"
      class="classic-menubar__apple"
      aria-label="Apple menu"
      aria-expanded={showAppleMenu}
      onclick={() => (showAppleMenu = !showAppleMenu)}
    >
      <AppleIcon />
    </button>
    <strong>{activeTitle}</strong>
    <span>File</span>
    <span>Edit</span>
    <span>View</span>
    <span>Special</span>

    {#if showAppleMenu}
      <div class="classic-menubar__popup">
        <button type="button" onclick={openSettings}>About This Macintosh…</button>
        <div class="classic-menubar__rule"></div>
        <button type="button" onclick={closeActive}>Close Window</button>
      </div>
    {/if}
  </div>
  <div class="classic-menubar__right">
    <span class="classic-menubar__system">System 7</span>
    <span>{clockText}</span>
  </div>
</div>

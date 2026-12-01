<script lang="ts">
  import { onMount } from 'svelte';
  import ClassicDock from './ClassicDock.svelte';
  import ClassicMenuBar from './ClassicMenuBar.svelte';
  import ClassicWindow from './ClassicWindow.svelte';
  import ClassicCalculator from './apps/ClassicCalculator.svelte';
  import ClassicFinder from './apps/ClassicFinder.svelte';
  import ClassicNotes from './apps/ClassicNotes.svelte';
  import ClassicSettings from './apps/ClassicSettings.svelte';
  import { classicDesktop } from './state.svelte';

  onMount(() => {
    classicDesktop.tick();
    const timer = window.setInterval(classicDesktop.tick, 1000);
    return () => window.clearInterval(timer);
  });
</script>

<div class="classic-desktop" data-pattern={classicDesktop.pattern}>
  <ClassicMenuBar />

  <button
    type="button"
    class="classic-desktop__drive"
    title="Open Finder"
    onclick={() => classicDesktop.open('finder')}
  >
    <span class="classic-desktop__drive-icon" aria-hidden="true"></span>
    <span>Macintosh HD</span>
  </button>

  {#each classicDesktop.windows as win (win.id)}
    <ClassicWindow {win} active={classicDesktop.activeId === win.id}>
      {#if win.id === 'finder'}
        <ClassicFinder />
      {:else if win.id === 'calculator'}
        <ClassicCalculator />
      {:else if win.id === 'notes'}
        <ClassicNotes />
      {:else}
        <ClassicSettings />
      {/if}
    </ClassicWindow>
  {/each}

  <ClassicDock />
</div>

<script lang="ts">
  import ClassicIcon from './ClassicIcon.svelte';
  import { classicDesktop, type ClassicAppId } from './state.svelte';

  const apps: Array<{ id: ClassicAppId; label: string }> = [
    { id: 'finder', label: 'Finder' },
    { id: 'calculator', label: 'Calc' },
    { id: 'notes', label: 'Notes' },
    { id: 'settings', label: 'Settings' }
  ];
</script>

<div class="classic-dock" role="toolbar" aria-label="Classic applications">
  {#each apps as app (app.id)}
    <button
      type="button"
      class="classic-dock__item"
      class:is-open={classicDesktop.windows.some((win) => win.id === app.id)}
      class:is-active={classicDesktop.activeId === app.id}
      title={app.label}
      aria-label="Open {app.label}"
      onclick={() => classicDesktop.open(app.id)}
    >
      <ClassicIcon name={app.id} size={30} />
      <span>{app.label}</span>
    </button>
  {/each}
</div>

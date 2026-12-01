<script lang="ts">
  import type { Snippet } from 'svelte';
  import PageHeading from './PageHeading.svelte';

  interface Props {
    title: string;
    description?: string;
    icon?: string;
    hideHeader?: boolean;
    padded?: boolean;
    children?: Snippet;
  }

  let { title, hideHeader = false, padded = true, children }: Props = $props();
</script>

<div class="settings-panel">
  <div class="system-settings-page" class:system-settings-page--flush={!padded}>
    {#if !hideHeader}
      <PageHeading {title} />
    {/if}
    <div class="panel-body">
      {@render children?.()}
    </div>
  </div>
</div>

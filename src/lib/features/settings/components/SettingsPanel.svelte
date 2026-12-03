<script lang="ts">
  import type { Snippet } from 'svelte';
  import PageHeading from './PageHeading.svelte';

  interface Props {
    title: string;
    description?: string;
    icon?: string;
    hideHeader?: boolean;
    padded?: boolean;
    onBack?: () => void;
    class?: string;
    children?: Snippet;
  }

  let {
    title,
    description,
    hideHeader = false,
    padded = true,
    onBack,
    class: className = '',
    children
  }: Props = $props();
</script>

<div class="settings-panel {className}">
  <div class="system-settings-page" class:system-settings-page--flush={!padded}>
    {#if !hideHeader}
      <PageHeading {title} {onBack} />
    {/if}
    {#if description}
      <p class="ms-intro">{description}</p>
    {/if}
    <div class="panel-body">
      {@render children?.()}
    </div>
  </div>
</div>

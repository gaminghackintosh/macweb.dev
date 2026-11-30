<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    description?: string;
    icon?: string;
    hideHeader?: boolean;
    children?: Snippet;
  }

  let { children }: Props = $props();
</script>

<div class="settings-panel">
  <div class="panel-body">
    {@render children?.()}
  </div>
</div>

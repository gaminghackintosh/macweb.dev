<script lang="ts">
  import type { Component } from 'svelte';

  interface Props {
    icon: Component<any>;
    label: string;
    status: string;
    active: boolean;
    onClick: () => void;
  }

  let { icon: Icon, label, status, active, onClick }: Props = $props();
</script>

<button class="cc-conn-item" onclick={() => onClick()}>
  <div class="cc-conn-icon" class:cc-conn-icon--active={active}>
    <Icon size={17} />
  </div>
  <div class="cc-conn-text">
    <span class="cc-conn-label">{label}</span>
    <span class="cc-conn-status">{status}</span>
  </div>
</button>

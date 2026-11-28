<script lang="ts">
  import ToggleSwitch from '../../ToggleSwitch.svelte';

  interface Props {
    label: string;
    description?: string;
    checked: boolean;
    onChange?: (event: Event) => void;
  }

  let { label, description, checked, onChange }: Props = $props();
</script>

<div class="apple-system-toggle-row">
  <div class="toggle-text-block">
    <span class="toggle-main-label">{label}</span>
    {#if description}<p class="toggle-hint-desc">{description}</p>{/if}
  </div>
  <div class="toggle-action-block">
    <ToggleSwitch {checked} {onChange} />
  </div>
</div>

<script lang="ts">
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';

  interface Props {
    label: string;
    description?: string;
    checked: boolean;
    disabled?: boolean;
    onChange?: (event: Event) => void;
  }

  let { label, description, checked, disabled = false, onChange }: Props = $props();
</script>

<div class="apple-system-toggle-row" class:is-disabled={disabled}>
  <div class="toggle-text-block">
    <span class="toggle-main-label">{label}</span>
    {#if description}
      <p class="toggle-hint-desc">{description}</p>
    {/if}
  </div>
  <div class="toggle-action-block">
    <ToggleSwitch {checked} {disabled} {onChange} />
  </div>
</div>

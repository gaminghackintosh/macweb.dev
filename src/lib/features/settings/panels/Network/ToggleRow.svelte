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

<style>
  .apple-system-toggle-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 11px 14px;
  }

  .apple-system-toggle-row.is-disabled {
    opacity: 0.55;
  }

  .toggle-text-block {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
  }

  .toggle-main-label {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.3;
    color: rgba(255, 255, 255, 0.92);
  }

  .toggle-hint-desc {
    margin: 0;
    font-size: 11.5px;
    line-height: 1.38;
    color: rgba(255, 255, 255, 0.55);
  }

  .toggle-action-block {
    flex-shrink: 0;
    padding-top: 1px;
  }

  :global(.light-theme) .toggle-main-label {
    color: rgba(29, 29, 31, 0.92);
  }

  :global(.light-theme) .toggle-hint-desc {
    color: rgba(29, 29, 31, 0.58);
  }
</style>

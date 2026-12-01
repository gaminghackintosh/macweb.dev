<script lang="ts">
  interface Props {
    label?: string;
    description?: string;
    checked: boolean;
    disabled?: boolean;
    onChange?: (event: Event) => void;
    'aria-label'?: string;
  }

  let {
    label,
    description,
    checked,
    disabled = false,
    onChange,
    'aria-label': ariaLabel
  }: Props = $props();

  function handleChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement | null;
    if (disabled) {
      if (input) input.checked = checked;
      return;
    }
    onChange?.(event);
    if (input) input.checked = checked;
  }
</script>

{#if label}
  <div class="sr-row">
    <div class="sr-left">
      <span class="sr-label">{label}</span>
      {#if description}<span class="sr-desc">{description}</span>{/if}
    </div>
    <label class="toggle">
      <input
        type="checkbox"
        class="toggle__input"
        {checked}
        {disabled}
        aria-label={ariaLabel}
        onchange={handleChange}
      />
      <span class="toggle__track">
        <span class="toggle__thumb"></span>
      </span>
    </label>
  </div>
{:else}
  <label class="toggle">
    <input
      type="checkbox"
      class="toggle__input"
      {checked}
      {disabled}
      aria-label={ariaLabel}
      onchange={handleChange}
    />
    <span class="toggle__track">
      <span class="toggle__thumb"></span>
    </span>
  </label>
{/if}

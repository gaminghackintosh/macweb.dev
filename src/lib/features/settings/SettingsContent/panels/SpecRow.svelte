<script lang="ts">
  interface Props {
    label: string;
    value: string;
    actionable?: boolean;
    onClick?: () => void;
  }

  let { label, value, actionable = false, onClick }: Props = $props();
</script>

<div class="sr-row">
  <div class="sr-left">
    <span class="sr-label">{label}</span>
  </div>
  <div class="sr-right">
    {#if actionable}
      <button class="spec-action" onclick={onClick}>
        <span>{value}</span>
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
          <path
            d="M1 1l5 5-5 5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    {:else}
      <span class="sr-value">{value}</span>
    {/if}
  </div>
</div>

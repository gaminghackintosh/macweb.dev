<script lang="ts">
  interface Props {
    level?: number;
  }
  let { level = 0 }: Props = $props();
</script>

<svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
  {#each [0, 1, 2, 3] as i}
    <rect
      x={i * 4.5}
      y={10 - (i + 1) * 2.5}
      width="3"
      height={(i + 1) * 2.5}
      rx="0.5"
      opacity={i < level ? 1 : 0.15}
    />
  {/each}
</svg>

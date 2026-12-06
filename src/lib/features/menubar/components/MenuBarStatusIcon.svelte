<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  interface Props {
    name: IconName;
    label: string;
    enabled: boolean;
    /** Custom "on" artwork. Leave empty to use the built-in glyph. */
    onSrc?: string;
    /** Custom "off" artwork. Leave empty to use the built-in glyph. */
    offSrc?: string;
  }

  let { name, label, enabled, onSrc = '', offSrc = '' }: Props = $props();

  const src = $derived(enabled ? onSrc : offSrc);
</script>

<span
  class="menuBar__statusIcon"
  class:is-off={!enabled}
  class:is-fallback={!src}
  role="img"
  aria-label={enabled ? label : `${label} off`}
  title={enabled ? label : `${label} off`}
>
  {#if src}
    <img {src} alt="" class="menuBar__iconImg" />
  {:else}
    <UiIcon {name} size={17} strokeWidth={1.8} class="menuBar__statusGlyph" />
  {/if}
</span>

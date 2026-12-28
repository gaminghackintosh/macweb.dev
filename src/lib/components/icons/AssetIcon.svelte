<script lang="ts">
  import { resolveAssetUrl } from '$lib/icons/resolveIcon';

  interface Props {
    path?: string | null;
    pathLight?: string | null;
    fallback?: string;
    size?: number;
    alt?: string;
    isLightTheme?: boolean;
    style?: string;
    imgStyle?: string;
    className?: string;
  }

  let {
    path = null,
    pathLight = null,
    fallback = '',
    size = 24,
    alt = '',
    isLightTheme = false,
    style = '',
    imgStyle = '',
    className = ''
  }: Props = $props();

  let broken = $state(false);
  const iconPath = $derived(isLightTheme && pathLight ? pathLight : path);
  const url = $derived(resolveAssetUrl(iconPath));
</script>

{#if !url || broken}
  <span
    class={className}
    role="img"
    aria-label={alt || undefined}
    style="width:{size}px;height:{size}px;font-size:{size}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;{style}"
  >
    {fallback}
  </span>
{:else}
  <span
    class={className}
    style="width:{size}px;height:{size}px;display:inline-block;overflow:hidden;line-height:0;{style}"
  >
    <img
      src={url}
      {alt}
      draggable="false"
      loading="lazy"
      decoding="async"
      onerror={() => (broken = true)}
      style="width:100%;height:100%;object-fit:cover;display:block;border:none;outline:none;pointer-events:none;{imgStyle}"
    />
  </span>
{/if}

<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';
  import type { MenuItem } from '../constants';
  import { theme } from '$lib/stores/theme.svelte';

  interface Props {
    item: MenuItem;
  }

  let { item }: Props = $props();
</script>

<span class="tab-icon grid size-5.5 shrink-0 place-items-center">
  {#if item.iconType === 'image-badge'}
    <span
      class="grid size-4.75 place-items-center rounded-[5px]"
      style={`background:${item.accent ?? '#8e8e93'}`}
    >
      <img
        src={item.icon as string}
        alt=""
        class="menu-item-badge-icon object-contain"
        style="width: 14px; height: 14px"
        loading="lazy"
      />
    </span>
  {:else if item.iconType === 'image'}
    {#if item.iconLight && item.iconDark}
      <img
        src={theme.isLightTheme ? item.iconLight : item.iconDark}
        alt={item.label}
        class="size-5.5 object-contain"
        loading="lazy"
      />
    {:else}
      <img src={item.icon as string} alt={item.label} class="size-5.5 object-contain" loading="lazy" />
    {/if}
  {:else}
    <span
      class="grid size-4.75 place-items-center rounded-[5px]"
      style={`background:${item.accent ?? '#8e8e93'};color:#fff`}
    >
      <UiIcon name={item.icon as IconName} size={13} strokeWidth={2} />
    </span>
  {/if}
</span>

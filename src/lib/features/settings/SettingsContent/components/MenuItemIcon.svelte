<script lang="ts">
  import UiIcon from '$lib/components/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';
  import type { MenuItem } from '../constants';

  interface Props {
    item: MenuItem;
  }

  let { item }: Props = $props();
</script>

<span class="tab-icon grid size-[22px] shrink-0 place-items-center">
  {#if item.iconType === 'image-badge'}
    <span
      class="grid size-[19px] place-items-center rounded-[5px]"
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
    <img
      src={item.icon as string}
      alt={item.label}
      class="size-[22px] object-contain"
      loading="lazy"
    />
  {:else}
    <span
      class="grid size-[19px] place-items-center rounded-[5px]"
      style={`background:${item.accent ?? '#8e8e93'};color:#fff`}
    >
      <UiIcon name={item.icon as IconName} size={13} strokeWidth={2} />
    </span>
  {/if}
</span>

<style>
  .menu-item-badge-icon {
    filter: brightness(0) invert(1);
  }
</style>

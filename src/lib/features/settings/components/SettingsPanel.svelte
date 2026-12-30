<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import type { Snippet } from 'svelte';
  import PageHeading from './PageHeading.svelte';

  interface Props {
    title: string;
    headingTitle?: string;
    description?: string;
    icon?: string;
    iconSrc?: string;
    hideHeader?: boolean;
    padded?: boolean;
    onBack?: () => void;
    class?: string;
    headerExtra?: Snippet;
    children?: Snippet;
  }

  let {
    title,
    headingTitle = title,
    description,
    icon,
    iconSrc,
    hideHeader = false,
    padded = true,
    onBack,
    class: className = '',
    headerExtra,
    children
  }: Props = $props();
</script>

<div class="settings-panel {className}">
  <div class="system-settings-page" class:system-settings-page--flush={!padded}>
    {#if !hideHeader}
      <PageHeading title={t(headingTitle)} {onBack} />
    {/if}
    {#if description}
      <div class="ms-header-card">
        {#if iconSrc}
          <div class="ms-header-icon">
            <img src={iconSrc} alt="" />
          </div>
        {/if}
        <div class="ms-header-copy">
          <span class="ms-header-title">{t(title)}</span>
          <p class="ms-intro">{description ? t(description) : ''}</p>
        </div>
        {#if headerExtra}
          <div class="ms-header-extra">{@render headerExtra()}</div>
        {/if}
      </div>
    {/if}
    <div class="panel-body">
      {@render children?.()}
    </div>
  </div>
</div>

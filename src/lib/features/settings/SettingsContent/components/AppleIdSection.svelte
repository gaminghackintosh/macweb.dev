<script lang="ts">
  import AppleIdAvatar from './AppleIdAvatar.svelte';

  interface Props {
    isActive?: boolean;
    onClick?: () => void;
  }

  let { isActive = false, onClick }: Props = $props();
</script>

<div
  class="sidebar-apple-id mx-1.5 flex cursor-default items-center gap-2 rounded-[7px] px-2.5 py-1.5"
  class:active={isActive}
  onclick={onClick}
  onkeydown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  }}
  role="button"
  tabindex="0"
>
  <AppleIdAvatar />
  <div class="apple-id-info">
    <div class="apple-id-name">Mari Vessence</div>
    <div class="apple-id-email">Apple Account</div>
  </div>
</div>

<script lang="ts">
  import { onMount } from 'svelte';
  import AppleLogo from '$lib/assets/icons/preloader/Apple_Logo_Test.svg';

  interface Props {
    onComplete: () => void;
  }
  let { onComplete }: Props = $props();

  let completed = false;

  const finish = () => {
    if (completed) return;
    completed = true;
    onComplete();
  };

  const handleAnimationEnd = (event: AnimationEvent) => {
    if (event.target === event.currentTarget) finish();
  };

  onMount(() => {
    const fallback = setTimeout(finish, 4000);
    return () => clearTimeout(fallback);
  });
</script>

<div
  class="boot-screen"
  role="status"
  aria-label="Starting macweb.dev"
  onanimationend={handleAnimationEnd}
>
  <div class="boot-glow" aria-hidden="true"></div>
  <div class="boot-container">
    <img
      src={AppleLogo}
      alt=""
      class="apple-logo"
      draggable="false"
      fetchpriority="high"
      decoding="async"
    />
  </div>
  <div class="boot-progress" aria-hidden="true">
    <div class="boot-progress-fill"></div>
  </div>
</div>

<script lang="ts">
  import { onMount } from 'svelte';
  import AppleLogo from '$lib/assets/icons/preloader/Apple_Logo_Test.svg';

  interface Props {
    onComplete: () => void;
  }
  let { onComplete }: Props = $props();

  let showLogo = $state(false);
  let showProgress = $state(false);
  let progress = $state(0);

  onMount(() => {
    const logoTimer = setTimeout(() => (showLogo = true), 150);
    const progressTimer = setTimeout(() => (showProgress = true), 500);
    const startTime = performance.now();
    let elapsed = 0;
    let completed = false;
    let completeTimer: ReturnType<typeof setTimeout> | null = null;

    const finish = () => {
      if (completed) return;
      completed = true;
      clearInterval(interval);
      clearTimeout(safetyTimer);
      progress = 100;
      completeTimer = setTimeout(onComplete, 300);
    };

    const interval = setInterval(() => {
      elapsed = performance.now() - startTime;
      let next = 0;

      if (elapsed < 800) next = Math.min(30, (elapsed / 800) * 30);
      else if (elapsed < 2200) {
        const t = (elapsed - 800) / 1400;
        next = 30 + Math.min(55, t * 55);
        if (next > 45 && next < 47) next = 45.5;
        if (next > 70 && next < 72) next = 71;
      } else if (elapsed < 2800) next = 85 + Math.min(10, ((elapsed - 2200) / 600) * 10);
      else next = 95 + Math.min(5, ((elapsed - 2800) / 400) * 5);

      next = Math.min(100, Math.floor(next * 10) / 10);

      if (next >= 100) {
        finish();
      } else {
        progress = next;
      }
    }, 50);

    const safetyTimer = setTimeout(finish, 5000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(progressTimer);
      clearTimeout(safetyTimer);
      clearInterval(interval);
      if (completeTimer) clearTimeout(completeTimer);
    };
  });
</script>

<div class="boot-screen">
  <div class="boot-bg"></div>
  <div class="boot-container">
    <div class="boot-logo" class:boot-logo--show={showLogo}>
      <img
        src={AppleLogo}
        alt="Apple Logo"
        class="apple-logo"
        draggable="false"
        fetchpriority="high"
        decoding="async"
      />
    </div>
    {#if showProgress}
      <div class="boot-progress">
        <div class="boot-progress-bar" style="width:{progress}%"></div>
      </div>
    {/if}
  </div>
</div>

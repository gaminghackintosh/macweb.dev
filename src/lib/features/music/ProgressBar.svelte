<script lang="ts">
  interface Props {
    audioEl: HTMLAudioElement | null;
    duration: number;
  }

  let { audioEl, duration }: Props = $props();

  let progress = $state(0);
  let raf = 0;

  function formatTime(sec: number) {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  $effect(() => {
    const audio = audioEl;
    if (!audio) return;

    const tick = () => {
      progress = audio.currentTime / (audio.duration || 1);
      raf = requestAnimationFrame(tick);
    };

    const onPlay = () => { raf = requestAnimationFrame(tick); };
    const onPause = () => { cancelAnimationFrame(raf); };
    const onEnded = () => { cancelAnimationFrame(raf); progress = 0; };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      cancelAnimationFrame(raf);
    };
  });

  function handleSeek(event: MouseEvent) {
    const audio = audioEl;
    if (!audio || !audio.duration) return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
    progress = ratio;
  }
</script>

<div class="music-progress" onclick={handleSeek}>
  <span class="music-progress-time">{formatTime(progress * (duration || 0))}</span>
  <div class="music-progress-track">
    <div class="music-progress-fill" style="width: {progress * 100}%"></div>
    <div class="music-progress-thumb" style="left: {progress * 100}%"></div>
  </div>
  <span class="music-progress-time">{formatTime(duration || 0)}</span>
</div>

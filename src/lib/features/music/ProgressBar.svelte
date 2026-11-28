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

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = () => {
      raf = 0;
      if (audio.paused) return;
      progress = audio.currentTime / (audio.duration || 1);
      raf = requestAnimationFrame(tick);
    };

    // Один цикл на плеер: повторные play не должны плодить rAF-петли.
    const onPlay = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onPause = stop;
    const onEnded = () => { stop(); progress = 0; };
    const onSeeked = () => { progress = audio.currentTime / (audio.duration || 1); };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('seeked', onSeeked);
    if (!audio.paused && !raf) raf = requestAnimationFrame(tick);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('seeked', onSeeked);
      stop();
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

<script lang="ts">
  interface Props {
    audioEl: HTMLAudioElement | null;
    duration: number;
  }

  let { audioEl, duration }: Props = $props();

  let progress = $state(0);
  let timer: ReturnType<typeof setInterval> | null = null;

  function formatTime(sec: number) {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  $effect(() => {
    const audio = audioEl;
    if (!audio) return;

    const update = () => {
      progress = audio.currentTime / (audio.duration || 1);
    };
    const stop = () => {
      if (timer != null) clearInterval(timer);
      timer = null;
    };
    const start = () => {
      if (timer != null) return;
      update();
      timer = setInterval(update, 100);
    };

    const onPlay = start;
    const onPause = stop;
    const onEnded = () => {
      stop();
      progress = 0;
    };
    const onSeeked = update;

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('seeked', onSeeked);
    if (!audio.paused) start();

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

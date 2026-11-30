<script lang="ts">
  interface Props {
    audioEl: HTMLAudioElement | null;
    duration: number;
    externalElapsed?: number;
    onSeekExternal?: (seconds: number) => void;
  }

  let { audioEl, duration, externalElapsed, onSeekExternal }: Props = $props();

  let progress = $state(0);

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
      const total = Number.isFinite(audio.duration) ? audio.duration : duration;
      progress = total > 0 ? Math.min(audio.currentTime / total, 1) : 0;
    };
    const onEnded = () => {
      progress = 0;
    };

    audio.addEventListener('play', update);
    audio.addEventListener('pause', update);
    audio.addEventListener('timeupdate', update);
    audio.addEventListener('durationchange', update);
    audio.addEventListener('loadedmetadata', update);
    audio.addEventListener('seeked', update);
    audio.addEventListener('ended', onEnded);
    if (!audio.paused) update();

    return () => {
      audio.removeEventListener('play', update);
      audio.removeEventListener('pause', update);
      audio.removeEventListener('timeupdate', update);
      audio.removeEventListener('durationchange', update);
      audio.removeEventListener('loadedmetadata', update);
      audio.removeEventListener('seeked', update);
      audio.removeEventListener('ended', onEnded);
    };
  });

  $effect(() => {
    if (externalElapsed === undefined) return;
    progress = duration > 0 ? Math.min(externalElapsed / duration, 1) : 0;
  });

  function handleSeek(event: MouseEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const seconds = ratio * (duration || 0);

    if (onSeekExternal) {
      onSeekExternal(seconds);
      progress = ratio;
      return;
    }

    const audio = audioEl;
    if (!audio || !audio.duration) return;
    audio.currentTime = seconds;
    progress = ratio;
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="music-progress" onclick={handleSeek}>
  <span class="music-progress-time">{formatTime(progress * (duration || 0))}</span>
  <div class="music-progress-track">
    <div class="music-progress-fill" style="width: {progress * 100}%"></div>
    <div class="music-progress-thumb" style="left: {progress * 100}%"></div>
  </div>
  <span class="music-progress-time">{formatTime(duration || 0)}</span>
</div>

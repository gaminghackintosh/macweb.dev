<script lang="ts">
  import {
    Clock,
    Disc3,
    EighthNote,
    List,
    Pause,
    Play,
    Plus,
    Radio,
    Repeat1,
    Repeat2,
    Search,
    Shuffle,
    SkipBack,
    SkipForward,
    UsersRound,
    Volume2,
    VolumeX,
    type LucideIcon
  } from '@lucide/svelte';
  import { onDestroy } from 'svelte';
  import { useWindowContext } from '$lib/context/window';
  import ProgressBar from './ProgressBar.svelte';

  const ctx = useWindowContext();

  type RepeatMode = 'none' | 'all' | 'one';

  interface Song {
    id: number;
    title: string;
    artist: string;
    album?: string;
    genre?: string;
    duration?: string;
    src?: string;
    _isLocal?: boolean;
    _index?: number;
  }

  interface IndexedSong extends Song {
    _index: number;
  }

  const DEFAULT_SONGS: Song[] = [];

  function formatTime(sec: number) {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  let songs = $state<Song[]>([...DEFAULT_SONGS]);
  let activeId = $state<number | null>(null);
  let isPlaying = $state(false);
  let volume = $state(0.7);
  let isMuted = $state(false);
  let shuffle = $state(false);
  let repeat = $state<RepeatMode>('none');
  let searchQuery = $state('');
  let duration = $state(0);
  let activeSection = $state('songs');

  let audioEl: HTMLAudioElement | null = $state(null);

  const indexedSongs = $derived<IndexedSong[]>(songs.map((s, i) => ({ ...s, _index: i + 1 })));

  const filteredSongs = $derived.by<IndexedSong[]>(() => {
    const q = searchQuery.toLowerCase();
    return q
      ? indexedSongs.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.artist.toLowerCase().includes(q) ||
            s.album?.toLowerCase().includes(q)
        )
      : indexedSongs;
  });

  const activeSong = $derived<Song | null>(songs.find((s) => s.id === activeId) ?? null);

  $effect(() => {
    const audio = audioEl;
    if (!audio) return;

    const currentRepeat = repeat;
    void activeId;

    const onEnded = () => {
      if (currentRepeat === 'one') {
        audio.currentTime = 0;
        void audio.play().catch(() => {});
      } else {
        playNext();
      }
    };
    const onLoaded = () => {
      duration = audio.duration;
    };
    const onPlay = () => {
      isPlaying = true;
    };
    const onPause = () => {
      isPlaying = false;
    };

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  });

  $effect(() => {
    if (audioEl) {
      audioEl.volume = isMuted ? 0 : volume;
    }
  });

  function loadAndPlay(song: Song | undefined) {
    const audio = audioEl;
    if (!audio || !song?.src) return;
    audio.src = song.src;
    audio.load();
    void audio.play().catch(() => {});
    activeId = song.id;
    duration = 0;
  }

  function playNext() {
    if (!songs.length) return;
    const idx = songs.findIndex((s) => s.id === activeId);
    const next = shuffle
      ? songs[Math.floor(Math.random() * songs.length)]
      : songs[(idx + 1) % songs.length];
    loadAndPlay(next);
  }

  function playPrev() {
    if (!songs.length) return;
    const audio = audioEl;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const idx = songs.findIndex((s) => s.id === activeId);
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    loadAndPlay(prev);
  }

  function handleRowClick(id: number) {
    const song = songs.find((s) => s.id === id);
    if (!song) return;
    if (activeId === id) {
      const audio = audioEl;
      if (!audio) return;
      if (isPlaying) audio.pause();
      else void audio.play().catch(() => {});
    } else {
      loadAndPlay(song);
    }
  }

  function handlePlayPause() {
    const audio = audioEl;
    if (!activeSong) {
      if (songs.length) loadAndPlay(songs[0]);
      return;
    }
    if (!audio) return;
    if (isPlaying) audio.pause();
    else void audio.play().catch(() => {});
  }

  function revokeSongUrls(list: Song[]) {
    for (const song of list) {
      if (song._isLocal && song.src?.startsWith('blob:')) {
        URL.revokeObjectURL(song.src);
      }
    }
  }

  function handleImport(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    const newSongs: Song[] = files.map((f, i) => {
      const name = f.name.replace(/\.[^.]+$/, '');
      const parts = name.split(' - ');
      return {
        id: Date.now() + i,
        title: parts.length > 1 ? parts[1].trim() : name,
        artist: parts.length > 1 ? parts[0].trim() : 'Unknown',
        album: '',
        genre: '',
        src: URL.createObjectURL(f),
        _isLocal: true
      };
    });
    songs = [...songs, ...newSongs];
    input.value = '';
  }

  onDestroy(() => {
    if (audioEl) {
      audioEl.pause();
      audioEl.removeAttribute('src');
      audioEl.load();
    }
    revokeSongUrls(songs);
  });

  function cycleRepeat() {
    repeat = repeat === 'none' ? 'all' : repeat === 'all' ? 'one' : 'none';
  }

  function handleHeaderMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.music-tl, .music-ctrl-btn')) {
      ctx.onTitleMouseDown(event);
    }
  }

  const libraryItems: { id: string; icon: LucideIcon; label: string }[] = [
    { id: 'songs', icon: EighthNote, label: 'Songs' },
    { id: 'albums', icon: Disc3, label: 'Albums' },
    { id: 'artists', icon: UsersRound, label: 'Artists' },
    { id: 'recent', icon: Clock, label: 'Recently Added' },
    { id: 'playlists', icon: List, label: 'Playlists' }
  ];
</script>

<div class="music">
  <audio bind:this={audioEl} style="display: none"></audio>

  <div class="music-header" onmousedown={handleHeaderMouseDown}>
    <div class="music-traffic-lights">
      <button class="music-tl music-tl--close" onclick={ctx.onClose}></button>
      <button class="music-tl music-tl--minimize" onclick={ctx.onMinimize}></button>
      <button class="music-tl music-tl--zoom" onclick={ctx.onZoom}></button>
    </div>

    <div class="music-toolbar-center">
      <button
        class="music-ctrl-btn {shuffle ? 'music-ctrl-btn--active' : ''}"
        onclick={() => (shuffle = !shuffle)}
        title="Shuffle"
      >
        <Shuffle size={14} />
      </button>
      <button class="music-ctrl-btn" onclick={playPrev} title="Previous">
        <SkipBack size={14} />
      </button>
      <button class="music-ctrl-btn music-ctrl-btn--play" onclick={handlePlayPause}>
        {#if isPlaying}<Pause size={18} />{:else}<Play size={18} />{/if}
      </button>
      <button class="music-ctrl-btn" onclick={playNext} title="Next">
        <SkipForward size={14} />
      </button>
      <button
        class="music-ctrl-btn {repeat !== 'none' ? 'music-ctrl-btn--active' : ''}"
        onclick={cycleRepeat}
        title="Repeat"
      >
        {#if repeat === 'one'}<Repeat1 size={14} />{:else}<Repeat2 size={14} />{/if}
      </button>
    </div>

    <div class="music-toolbar-right">
      <button class="music-ctrl-btn" onclick={() => (isMuted = !isMuted)}>
        {#if isMuted}<VolumeX size={16} />{:else}<Volume2 size={16} />{/if}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        oninput={(e) => {
          volume = +e.currentTarget.value;
          isMuted = false;
        }}
        class="music-volume-slider"
      />
    </div>
  </div>

  <div class="music-layout">
    <aside class="music-sidebar">
      <div class="music-sidebar-search">
        <Search class="music-sidebar-search-icon" size={11} />
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          oninput={(e) => (searchQuery = e.currentTarget.value)}
        />
      </div>

      <div class="music-sidebar-section">
        <div class="music-sidebar-section-title">Library</div>
        {#each libraryItems as item (item.id)}
          {@const Icon = item.icon}
          <div
            class="music-sidebar-item{activeSection === item.id ? ' active' : ''}"
            onclick={() => (activeSection = item.id)}
          >
            <span class="music-sidebar-icon"><Icon size={13} /></span>
            {item.label}
          </div>
        {/each}
      </div>

      <div class="music-sidebar-section">
        <div class="music-sidebar-section-title">Radio</div>
        <div
          class="music-sidebar-item{activeSection === 'radio' ? ' active' : ''}"
          onclick={() => (activeSection = 'radio')}
        >
          <span class="music-sidebar-icon"><Radio size={13} /></span>
          Radio
        </div>
      </div>
    </aside>

    <main class="music-main">
      {#if activeSection === 'songs'}
        <div class="music-table-header">
          <span class="music-col-num">#</span>
          <span class="music-col-title">Title</span>
          <span class="music-col-album">Album</span>
          <span class="music-col-genre">Genre</span>
          <span class="music-col-time">Time</span>
        </div>
        <div class="music-table-body">
          {#if filteredSongs.length === 0}
            <div class="music-empty">
              <EighthNote class="music-empty-icon" size={40} />
              <p>Your library is empty</p>
              <p class="music-empty-sub">Click the + button to add music files</p>
            </div>
          {:else}
            {#each filteredSongs as song (song.id)}
              <div
                class="music-row{song.id === activeId ? ' music-row--active' : ''}"
                onclick={() => handleRowClick(song.id)}
              >
                <span class="music-col-num">
                  {#if song.id === activeId}
                    {#if isPlaying}
                      <span class="music-playing-bars">
                        <span></span><span></span><span></span>
                      </span>
                    {:else}
                      <Play class="music-active-icon" size={11} />
                    {/if}
                  {:else}
                    <span class="music-row-num">{song._index}</span>
                  {/if}
                </span>
                <span class="music-col-title">
                  <span class="music-col-title-text">{song.title}</span>
                  <span class="music-col-title-artist">{song.artist}</span>
                </span>
                <span class="music-col-album">{song.album}</span>
                <span class="music-col-genre">{song.genre}</span>
                <span class="music-col-time">{song.duration || '—'}</span>
              </div>
            {/each}
          {/if}
        </div>
        <label class="music-import-btn" title="Add music files">
          <Plus size={14} />
          <input
            type="file"
            accept="audio/*"
            multiple
            style="display: none"
            onchange={handleImport}
          />
        </label>
      {:else if ['albums', 'artists', 'recent', 'playlists', 'radio'].includes(activeSection)}
        <div class="music-empty">
          <Disc3 class="music-empty-icon" size={40} />
          <p style="text-transform: capitalize">{activeSection}</p>
          <p class="music-empty-sub">This section will be available in future updates.</p>
        </div>
      {/if}
    </main>
  </div>

  {#if activeSong}
    <div class="music-now-playing">
      <div class="music-now-playing-art">
        <Disc3
          class="music-now-playing-disc{isPlaying ? ' music-now-playing-disc--spin' : ''}"
          size={20}
        />
      </div>
      <div class="music-now-playing-info">
        <span class="music-now-playing-title">{activeSong.title}</span>
        <span class="music-now-playing-artist">{activeSong.artist}</span>
      </div>
      <ProgressBar {audioEl} {duration} />
    </div>
  {/if}
</div>

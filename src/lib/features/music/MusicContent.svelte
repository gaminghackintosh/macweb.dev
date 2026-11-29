<script lang="ts">
  import {
    ChevronLeft,
    ChevronRight,
    Compass,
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
    Sparkles,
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

  let songs = $state<Song[]>([...DEFAULT_SONGS]);
  let activeId = $state<number | null>(null);
  let isPlaying = $state(false);
  let volume = $state(0.7);
  let isMuted = $state(false);
  let shuffle = $state(false);
  let repeat = $state<RepeatMode>('none');
  let searchQuery = $state('');
  let duration = $state(0);
  let activeSection = $state('listen-now');
  let sectionHistory = $state<string[]>(['listen-now']);
  let historyIndex = $state(0);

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
  const canGoBack = $derived(historyIndex > 0);
  const canGoForward = $derived(historyIndex < sectionHistory.length - 1);
  const playerHue = $derived(activeSong ? (activeSong.id * 47) % 360 : 345);
  const sectionTitle = $derived.by(() => {
    const labels: Record<string, string> = {
      'listen-now': 'Listen Now',
      browse: 'Browse',
      radio: 'Radio',
      songs: 'Songs',
      albums: 'Albums',
      artists: 'Artists',
      playlists: 'Playlists'
    };
    return labels[activeSection] ?? 'Music';
  });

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
    for (const song of songs) {
      if (song._isLocal && song.src?.startsWith('blob:')) {
        URL.revokeObjectURL(song.src);
      }
    }
  });

  function cycleRepeat() {
    repeat = repeat === 'none' ? 'all' : repeat === 'all' ? 'one' : 'none';
  }

  function setSection(id: string) {
    if (id === activeSection) return;
    sectionHistory = [...sectionHistory.slice(0, historyIndex + 1), id];
    historyIndex = sectionHistory.length - 1;
    activeSection = id;
  }

  function goBack() {
    if (!canGoBack) return;
    historyIndex -= 1;
    activeSection = sectionHistory[historyIndex] ?? 'listen-now';
  }

  function goForward() {
    if (!canGoForward) return;
    historyIndex += 1;
    activeSection = sectionHistory[historyIndex] ?? 'listen-now';
  }

  function handleSearch(event: Event) {
    searchQuery = (event.currentTarget as HTMLInputElement).value;
    if (searchQuery && activeSection !== 'songs') {
      setSection('songs');
    }
  }

  function handleHeaderMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.music-tl, .music-nav-btn, .music-header-search, button, input')) {
      ctx.onTitleMouseDown(event);
    }
  }

  const featuredItems: { id: string; icon: LucideIcon; label: string }[] = [
    { id: 'listen-now', icon: Sparkles, label: 'Listen Now' },
    { id: 'browse', icon: Compass, label: 'Browse' },
    { id: 'radio', icon: Radio, label: 'Radio' }
  ];

  const libraryItems: { id: string; icon: LucideIcon; label: string }[] = [
    { id: 'songs', icon: EighthNote, label: 'Songs' },
    { id: 'albums', icon: Disc3, label: 'Albums' },
    { id: 'artists', icon: UsersRound, label: 'Artists' },
    { id: 'playlists', icon: List, label: 'Playlists' }
  ];

  const recentCards = [
    { title: 'Night Drive', artist: 'Various Artists', variant: 1 },
    { title: 'Soft Focus', artist: 'Aurora', variant: 2 },
    { title: 'Golden Hour', artist: 'The Loop', variant: 3 },
    { title: 'After Rain', artist: 'Noise Lab', variant: 4 }
  ];

  const mixCards = [
    { title: 'Daily Mix', artist: 'Made for you', variant: 2 },
    { title: 'Chill Hits', artist: 'Unwind', variant: 3 },
    { title: 'Focus Flow', artist: 'Stay in zone', variant: 1 }
  ];
</script>

<div class="music">
  <audio bind:this={audioEl} style="display: none"></audio>

  <div class="music-header" onmousedown={handleHeaderMouseDown}>
    <div class="music-header-left">
      <div class="music-traffic-lights">
        <button class="music-tl music-tl--close" onclick={ctx.onClose} title="Close"></button>
        <button class="music-tl music-tl--minimize" onclick={ctx.onMinimize} title="Minimize"></button>
        <button class="music-tl music-tl--zoom" onclick={ctx.onZoom} title="Zoom"></button>
      </div>
      <div class="music-nav-buttons">
        <button
          class="music-nav-btn"
          onclick={goBack}
          disabled={!canGoBack}
          title="Back"
        >
          <ChevronLeft size={15} />
        </button>
        <button
          class="music-nav-btn"
          onclick={goForward}
          disabled={!canGoForward}
          title="Forward"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>

    <div class="music-header-title">{sectionTitle}</div>

    <div class="music-header-search">
      <Search size={12} />
      <input
        type="text"
        placeholder="Search"
        value={searchQuery}
        oninput={handleSearch}
      />
    </div>
  </div>

  <div class="music-layout">
    <aside class="music-sidebar">
      <div class="music-sidebar-section">
        {#each featuredItems as item (item.id)}
          {@const Icon = item.icon}
          <div
            class="music-sidebar-item{activeSection === item.id ? ' active' : ''}"
            onclick={() => setSection(item.id)}
          >
            <span class="music-sidebar-icon"><Icon size={13} /></span>
            {item.label}
          </div>
        {/each}
      </div>

      <div class="music-sidebar-divider"></div>

      <div class="music-sidebar-section">
        <div class="music-sidebar-section-title">Library</div>
        {#each libraryItems as item (item.id)}
          {@const Icon = item.icon}
          <div
            class="music-sidebar-item{activeSection === item.id ? ' active' : ''}"
            onclick={() => setSection(item.id)}
          >
            <span class="music-sidebar-icon"><Icon size={13} /></span>
            {item.label}
          </div>
        {/each}
      </div>

      <label class="music-sidebar-add" title="Add music files">
        <Plus size={13} />
        <span>Add Music</span>
        <input type="file" accept="audio/*" multiple onchange={handleImport} />
      </label>
    </aside>

    <main class="music-main">
      {#if activeSection === 'listen-now' || activeSection === 'browse'}
        <div class="music-content-scroll">
          <div class="music-welcome">
            <div class="music-welcome-art"><Disc3 size={34} /></div>
            <div class="music-welcome-copy">
              <span class="music-welcome-eyebrow">Apple Music</span>
              <h1>Your music, beautifully organized.</h1>
              <p>Import tracks to start building your library.</p>
            </div>
            <label class="music-welcome-action">
              <Plus size={13} />
              <span>Add Music</span>
              <input type="file" accept="audio/*" multiple onchange={handleImport} />
            </label>
          </div>

          <div class="music-shelf">
            <div class="music-shelf-title">Recently Played</div>
            <div class="music-album-grid">
              {#each recentCards as card (card.title)}
                <div class="music-album-card music-album-card--{card.variant}">
                  <div class="music-album-art"><Disc3 size={21} /></div>
                  <div class="music-album-title">{card.title}</div>
                  <div class="music-album-artist">{card.artist}</div>
                </div>
              {/each}
            </div>
          </div>

          <div class="music-shelf">
            <div class="music-shelf-title">Made for You</div>
            <div class="music-album-grid">
              {#each mixCards as card (card.title)}
                <div class="music-album-card music-album-card--{card.variant}">
                  <div class="music-album-art"><Sparkles size={21} /></div>
                  <div class="music-album-title">{card.title}</div>
                  <div class="music-album-artist">{card.artist}</div>
                </div>
              {/each}
            </div>
          </div>
        </div>
      {:else if activeSection === 'songs'}
        {#if songs.length === 0}
          <div class="music-empty">
            <div class="music-empty-icon"><Disc3 size={30} /></div>
            <p>Your library is empty</p>
            <p class="music-empty-sub">Add local tracks to see them here.</p>
            <label class="music-empty-action">
              <Plus size={13} />
              <span>Add Music</span>
              <input type="file" accept="audio/*" multiple onchange={handleImport} />
            </label>
          </div>
        {:else if filteredSongs.length === 0}
          <div class="music-empty">
            <div class="music-empty-icon"><Search size={30} /></div>
            <p>No results found</p>
            <p class="music-empty-sub">Try a different title, artist, or album.</p>
          </div>
        {:else}
          <div class="music-table-header">
            <span class="music-col-num">#</span>
            <span class="music-col-title">Title</span>
            <span class="music-col-album">Album</span>
            <span class="music-col-genre">Genre</span>
            <span class="music-col-time">Time</span>
          </div>
          <div class="music-table-body">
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
                  <span class="music-col-title-main">
                    <span
                      class="music-row-art"
                      style="--art-a: hsl({(song._index * 47) % 360} 82% 60%); --art-b: hsl({((song._index * 47) + 55) % 360} 86% 56%)"
                    >
                      <Disc3 size={12} />
                    </span>
                    <span class="music-col-title-text">{song.title}</span>
                  </span>
                  <span class="music-col-title-artist">{song.artist}</span>
                </span>
                <span class="music-col-album">{song.album || '—'}</span>
                <span class="music-col-genre">{song.genre || '—'}</span>
                <span class="music-col-time">{song.duration || '—'}</span>
              </div>
            {/each}
          </div>
        {/if}
      {:else}
        <div class="music-empty">
          <div class="music-empty-icon"><Disc3 size={30} /></div>
          <p>{sectionTitle}</p>
          <p class="music-empty-sub">This section will be available in future updates.</p>
        </div>
      {/if}
    </main>
  </div>

  <div
    class="music-player"
    style="--player-a: hsl({playerHue} 88% 62%); --player-b: hsl({(playerHue + 55) % 360} 90% 56%)"
  >
    <div class="music-player-track">
      <div class="music-player-art" class:music-player-art--empty={!activeSong}>
        <Disc3
          class="music-player-disc{isPlaying ? ' music-player-disc--spin' : ''}"
          size={22}
        />
      </div>
      <div class="music-player-meta">
        <span class="music-player-title">{activeSong?.title || 'Nothing Playing'}</span>
        <span class="music-player-artist">
          {activeSong?.artist || 'Choose a song'}
        </span>
      </div>
    </div>

    <div class="music-player-center">
      <div class="music-transport">
        <button
          class="music-ctrl-btn {shuffle ? 'music-ctrl-btn--active' : ''}"
          onclick={() => (shuffle = !shuffle)}
          title="Shuffle"
        >
          <Shuffle size={14} />
        </button>
        <button
          class="music-ctrl-btn"
          onclick={playPrev}
          disabled={!activeSong}
          title="Previous"
        >
          <SkipBack size={14} />
        </button>
        <button
          class="music-ctrl-btn music-ctrl-btn--play"
          onclick={handlePlayPause}
          disabled={songs.length === 0}
          title="Play"
        >
          {#if isPlaying}<Pause size={18} />{:else}<Play size={18} />{/if}
        </button>
        <button
          class="music-ctrl-btn"
          onclick={playNext}
          disabled={!activeSong}
          title="Next"
        >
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
      <ProgressBar {audioEl} {duration} />
    </div>

    <div class="music-player-right">
      <button class="music-ctrl-btn" title="Queue"><List size={15} /></button>
      <button class="music-ctrl-btn" onclick={() => (isMuted = !isMuted)} title="Mute">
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
        style="--music-volume: {isMuted ? 0 : volume}"
        class="music-volume-slider"
      />
    </div>
  </div>
</div>

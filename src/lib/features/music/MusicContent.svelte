<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';
  import { onDestroy, untrack } from 'svelte';
  import { useWindowContext } from '$lib/context/window';
  import ProgressBar from './ProgressBar.svelte';

  const ctx = useWindowContext();

  type RepeatMode = 'none' | 'all' | 'one';
  type RightPanel = 'none' | 'lyrics' | 'queue';

  interface Song {
    id: number;
    title: string;
    artist: string;
    album?: string;
    genre?: string;
    src?: string;
    durationSec: number;
    hueA: number;
    hueB: number;
    favorite: boolean;
    lossless: boolean;
    lyrics: string[];
    _isLocal?: boolean;
  }

  interface IndexedSong extends Song {
    _index: number;
  }

  interface SidebarItem {
    id: string;
    label: string;
    icon: IconName;
  }

  interface SidebarGroup {
    id: string;
    title: string;
    items: SidebarItem[];
  }

  const DEFAULT_SONGS: Song[] = [
    {
      id: 1,
      title: 'Cash Cobain to Wyatt Flores',
      artist: 'Apple Music',
      album: 'Up Next Sessions',
      genre: 'Editorial',
      durationSec: 214,
      hueA: 28,
      hueB: 342,
      favorite: true,
      lossless: false,
      lyrics: ['Look back at this year’s Up Next class.', 'A new generation in focus.']
    },
    {
      id: 2,
      title: 'Today’s Acoustic',
      artist: 'Apple Music Acoustic',
      album: 'Updated Chill Playlist',
      genre: 'Acoustic',
      durationSec: 198,
      hueA: 198,
      hueB: 220,
      favorite: false,
      lossless: true,
      lyrics: ['You don’t need a big sound.', 'Tell a big story.']
    },
    {
      id: 3,
      title: 'Sincere (Deluxe)',
      artist: 'Khalid',
      album: 'Sincere (Deluxe)',
      genre: 'R&B',
      durationSec: 236,
      hueA: 262,
      hueB: 228,
      favorite: true,
      lossless: true,
      lyrics: ['Spatial audio, close and clear.', 'Every detail in place.']
    },
    {
      id: 4,
      title: 'TedAls Acoustic',
      artist: 'TedAls',
      album: 'Acoustic Sessions',
      genre: 'Acoustic',
      durationSec: 187,
      hueA: 210,
      hueB: 220,
      favorite: false,
      lossless: false,
      lyrics: ['A small room, a big feeling.', 'Just voice and strings.']
    },
    {
      id: 5,
      title: 'Normani, Chlöe, and Ayra Starr',
      artist: 'Normani',
      album: 'Expanded Edition',
      genre: 'Pop',
      durationSec: 205,
      hueA: 348,
      hueB: 320,
      favorite: false,
      lossless: true,
      lyrics: ['An expanded set.', 'Three voices, one night.']
    },
    {
      id: 6,
      title: 'Jealous',
      artist: 'The Aces',
      album: 'I’ve Loved You So Long',
      genre: 'Indie Pop',
      durationSec: 201,
      hueA: 188,
      hueB: 258,
      favorite: true,
      lossless: false,
      lyrics: ['Jealous of the way you move.', 'Jealous of the light.']
    },
    {
      id: 7,
      title: 'gas station cowboy hats',
      artist: 'Nightly',
      album: 'gas station cowboy hats',
      genre: 'Indie',
      durationSec: 176,
      hueA: 32,
      hueB: 8,
      favorite: false,
      lossless: true,
      lyrics: ['Neon on the highway.', 'A song for the long way home.']
    },
    {
      id: 8,
      title: 'Horses',
      artist: 'Mallrat',
      album: 'Butterfly Blue',
      genre: 'Alternative',
      durationSec: 193,
      hueA: 142,
      hueB: 190,
      favorite: false,
      lossless: false,
      lyrics: ['Running with the horses.', 'Nothing left to prove.']
    }
  ];

  let songs = $state<Song[]>([...DEFAULT_SONGS]);
  let activeId = $state<number | null>(null);
  let isPlaying = $state(false);
  let volume = $state(0.7);
  let isMuted = $state(false);
  let shuffle = $state(true);
  let repeat = $state<RepeatMode>('none');
  let searchQuery = $state('');
  let duration = $state(0);
  let synthElapsed = $state(0);
  let rightPanel = $state<RightPanel>('none');
  let selectedArtist = $state(DEFAULT_SONGS[0].artist);
  let activeSection = $state('home');
  let sectionHistory = $state<string[]>(['home']);
  let historyIndex = $state(0);

  let audioEl: HTMLAudioElement | null = $state(null);

  const sidebarGroups: SidebarGroup[] = [
    {
      id: 'listen-with',
      title: 'Favorites',
      items: [
        { id: 'home', label: 'Home', icon: 'Compass' },
        { id: 'new', label: 'New', icon: 'Sparkles' },
        { id: 'radio', label: 'Radio', icon: 'Radio' }
      ]
    },
    {
      id: 'library',
      title: 'Library',
      items: [
        { id: 'recently-added', label: 'Recently Added', icon: 'Plus' },
        { id: 'albums', label: 'Albums', icon: 'Disc3' },
        { id: 'artists', label: 'Artists', icon: 'UsersRound' },
        { id: 'songs', label: 'Songs', icon: 'EighthNote' },
        { id: 'favorites', label: 'Favorite Songs', icon: 'Heart' },
        { id: 'playlists', label: 'Playlists', icon: 'List' }
      ]
    }
  ];

  const spotlightCards = [
    {
      kicker: 'UP NEXT',
      title: 'Cash Cobain to Wyatt Flores',
      subtitle: 'Look back at this year’s Up Next class.',
      a: '#f4a261',
      b: '#a34a69',
      songId: 1
    },
    {
      kicker: 'UPDATED CHILL PLAYLIST',
      title: 'Today’s Acoustic',
      subtitle: 'Apple Music Acoustic',
      a: '#8ecae6',
      b: '#4361a7',
      songId: 2
    },
    {
      kicker: 'SPATIAL AUDIO',
      title: 'Sincere (Deluxe)',
      subtitle: 'Khalid · With Spatial Audio with Dolby Atmos',
      a: '#b8a1e3',
      b: '#4a4e9c',
      songId: 3
    },
    {
      kicker: 'EXPANDED EDITION',
      title: 'Normani, Chlöe, and Ayra Starr',
      subtitle: 'They join the singer-songwriter on his expanded set.',
      a: '#c86b7a',
      b: '#5b2748',
      songId: 5
    }
  ];

  const radioStations = [
    {
      name: 'Apple Music 1',
      tagline: 'New music and artist interviews.',
      a: '#f4a261',
      b: '#a34a69',
      songId: 1
    },
    {
      name: 'Acoustic Station',
      tagline: 'Quiet songs, close details.',
      a: '#8ecae6',
      b: '#4361a7',
      songId: 2
    },
    {
      name: 'Spatial Audio',
      tagline: 'Mixed for Dolby Atmos.',
      a: '#b8a1e3',
      b: '#4a4e9c',
      songId: 3
    }
  ];

  const indexedSongs = $derived<IndexedSong[]>(songs.map((s, i) => ({ ...s, _index: i + 1 })));

  const albums = $derived.by(() => {
    const grouped = new Map<string, Song[]>();
    for (const song of songs) {
      const key = song.album || 'Singles';
      const tracks = grouped.get(key) ?? [];
      tracks.push(song);
      grouped.set(key, tracks);
    }
    return [...grouped.entries()].map(([title, tracks]) => {
      const firstSong = tracks[0];
      return {
        title,
        firstSong,
        artist: firstSong.artist,
        genre: firstSong.genre || '—',
        hueA: firstSong.hueA,
        hueB: firstSong.hueB
      };
    });
  });

  const artists = $derived.by(() => {
    const grouped = new Map<string, Song[]>();
    for (const song of songs) {
      const tracks = grouped.get(song.artist) ?? [];
      tracks.push(song);
      grouped.set(song.artist, tracks);
    }
    return [...grouped.entries()].map(([name, tracks]) => ({
      name,
      tracks,
      hueA: tracks[0].hueA,
      hueB: tracks[0].hueB
    }));
  });

  const filteredSongs = $derived.by<IndexedSong[]>(() => {
    const q = searchQuery.toLowerCase();
    const matches = (song: IndexedSong) =>
      !q ||
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q) ||
      Boolean(song.album?.toLowerCase().includes(q));

    if (activeSection === 'favorites') {
      return songs
        .filter((song) => song.favorite)
        .map((song, i) => ({ ...song, _index: i + 1 }))
        .filter(matches);
    }

    return q ? indexedSongs.filter(matches) : indexedSongs;
  });

  const activeSong = $derived<Song | null>(songs.find((s) => s.id === activeId) ?? null);
  const effectiveDuration = $derived(activeSong ? activeSong.durationSec || duration : 0);
  const canGoBack = $derived(historyIndex > 0);
  const canGoForward = $derived(historyIndex < sectionHistory.length - 1);

  const sectionTitle = $derived.by(() => {
    const labels: Record<string, string> = {
      home: 'Home',
      new: 'New',
      radio: 'Radio',
      'recently-added': 'Recently Added',
      albums: 'Albums',
      artists: 'Artists',
      songs: 'Songs',
      favorites: 'Favorite Songs',
      playlists: 'Playlists'
    };
    return labels[activeSection] ?? 'Music';
  });

  $effect(() => {
    const audio = audioEl;
    if (!audio) return;

    const onEnded = () => {
      if (untrack(() => repeat) === 'one') {
        audio.currentTime = 0;
        void audio.play().catch(() => {});
      } else {
        playNext();
      }
    };
    const onLoaded = () => {
      const loadedDuration = audio.duration;
      duration = Number.isFinite(loadedDuration) ? loadedDuration : 0;

      const currentId = untrack(() => activeId);
      if (currentId == null || !Number.isFinite(loadedDuration)) return;

      const currentSong = untrack(() => songs).find((song) => song.id === currentId);
      if (currentSong) currentSong.durationSec = loadedDuration || currentSong.durationSec;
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

  $effect(() => {
    const currentId = activeId;
    if (currentId == null || !isPlaying) return;

    const song = untrack(() => songs.find((item) => item.id === currentId));
    if (!song || song.src) return;

    const timer = setInterval(() => {
      const currentSong = untrack(() => songs.find((item) => item.id === currentId));
      if (!currentSong) return;

      synthElapsed = Math.min(synthElapsed + 1, currentSong.durationSec);
      if (synthElapsed >= currentSong.durationSec) playNext();
    }, 1000);

    return () => clearInterval(timer);
  });

  function loadAndPlay(song: Song | undefined) {
    if (!song) return;
    const audio = audioEl;

    activeId = song.id;
    duration = 0;
    synthElapsed = 0;

    if (song.src && audio) {
      audio.pause();
      audio.src = song.src;
      audio.load();
      void audio.play().catch(() => {});
      return;
    }

    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    isPlaying = true;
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
    if (audio && activeSong?.src && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const idx = songs.findIndex((s) => s.id === activeId);
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    loadAndPlay(prev);
  }

  function handleRowClick(id: number | undefined) {
    if (id == null) return;
    const song = songs.find((s) => s.id === id);
    if (!song) return;
    if (activeId === id) {
      handlePlayPause();
    } else {
      loadAndPlay(song);
    }
  }

  function handlePlayPause() {
    if (!activeSong) {
      if (songs.length) loadAndPlay(songs[0]);
      return;
    }

    if (activeSong.src) {
      const audio = audioEl;
      if (!audio) return;
      if (isPlaying) audio.pause();
      else void audio.play().catch(() => {});
      return;
    }

    isPlaying = !isPlaying;
  }

  function handleImport(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    const stamp = Date.now();
    const newSongs: Song[] = files.map((file, i) => {
      const name = file.name.replace(/\.[^.]+$/, '');
      const parts = name.split(' - ');
      const hueA = (name.length * 37 + i * 53) % 360;
      return {
        id: stamp + i,
        title: parts.length > 1 ? parts[1].trim() : name,
        artist: parts.length > 1 ? parts[0].trim() : 'Unknown',
        album: '',
        genre: '',
        src: URL.createObjectURL(file),
        durationSec: 0,
        hueA,
        hueB: (hueA + 48) % 360,
        favorite: false,
        lossless: false,
        lyrics: [],
        _isLocal: true
      };
    });

    songs.push(...newSongs);
    input.value = '';
  }

  function toggleFavorite(id: number, event?: MouseEvent) {
    event?.stopPropagation();
    const song = songs.find((item) => item.id === id);
    if (song) song.favorite = !song.favorite;
  }

  function handleSeekSynth(seconds: number) {
    synthElapsed = seconds;
  }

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
    activeSection = sectionHistory[historyIndex] ?? 'home';
  }

  function goForward() {
    if (!canGoForward) return;
    historyIndex += 1;
    activeSection = sectionHistory[historyIndex] ?? 'home';
  }

  function handleSearch(event: Event) {
    searchQuery = (event.currentTarget as HTMLInputElement).value;
    if (searchQuery && activeSection !== 'songs') {
      setSection('songs');
    }
  }

  function handleDragMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('button, input, .music-progress')) {
      ctx.onTitleMouseDown(event);
    }
  }

  function formatDuration(seconds: number) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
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
</script>

<div class="music">
  <audio bind:this={audioEl} style="display: none"></audio>

  <div class="music-layout">
    <nav class="music-sidebar" aria-label="Music navigation">
      <div class="music-sidebar-top" role="presentation" onmousedown={handleDragMouseDown}>
        <div class="music-traffic-lights">
          <button
            type="button"
            class="music-tl music-tl--close"
            onclick={ctx.onClose}
            title="Close"
            aria-label="Close"
          ></button>
          <button
            type="button"
            class="music-tl music-tl--minimize"
            onclick={ctx.onMinimize}
            title="Minimize"
            aria-label="Minimize"
          ></button>
          <button
            type="button"
            class="music-tl music-tl--zoom"
            onclick={ctx.onZoom}
            title="Zoom"
            aria-label="Zoom"
          ></button>
        </div>
      </div>

      <div class="music-sidebar-search-wrap">
        <div class="music-search">
          <UiIcon name="Search" size={13} />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            oninput={handleSearch}
          />
        </div>
      </div>

      <div class="music-sidebar-scroll">
        {#each sidebarGroups as group (group.id)}
          <section class="music-sidebar-group" aria-labelledby="music-grp-{group.id}">
            <h2 class="music-sidebar-heading" id="music-grp-{group.id}">{group.title}</h2>
            <ul class="music-sidebar-list">
              {#each group.items as item (item.id)}
                                <li>
                  <button
                    type="button"
                    class="music-sidebar-item"
                    class:active={activeSection === item.id}
                    aria-current={activeSection === item.id ? 'page' : undefined}
                    onclick={() => setSection(item.id)}
                  >
                    <span class="music-sidebar-icon" aria-hidden="true">
                      <UiIcon name={item.icon} size={15} />
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              {/each}
            </ul>
          </section>
        {/each}
      </div>

      <div class="music-sidebar-footer">
        <label class="music-import-btn" title="Import local audio files">
          <UiIcon name="Plus" size={14} />
          <span>Add Audio Files</span>
          <input type="file" accept="audio/*" multiple onchange={handleImport} />
        </label>
      </div>
    </nav>

    <div class="music-workspace">
      <div
        class="music-toolbar"
        role="toolbar"
        aria-label="Music toolbar"
        tabindex="-1"
        onmousedown={handleDragMouseDown}
      >
        <div class="music-toolbar-left">
          <div class="music-nav-group">
            <button
              type="button"
              class="music-icon-btn"
              onclick={goBack}
              disabled={!canGoBack}
              title="Back"
              aria-label="Back"
            >
              <UiIcon name="ChevronLeft" size={15} />
            </button>
            <button
              type="button"
              class="music-icon-btn"
              onclick={goForward}
              disabled={!canGoForward}
              title="Forward"
              aria-label="Forward"
            >
              <UiIcon name="ChevronRight" size={15} />
            </button>
          </div>

          <div class="music-transport">
            <button
              type="button"
              class="music-icon-btn"
              class:is-active={shuffle}
              onclick={() => (shuffle = !shuffle)}
              title="Shuffle"
              aria-label="Shuffle"
            >
              <UiIcon name="Shuffle" size={16} />
            </button>
            <button
              type="button"
              class="music-icon-btn"
              onclick={playPrev}
              disabled={!songs.length}
              title="Previous"
              aria-label="Previous"
            >
              <UiIcon name="SkipBack" size={14} />
            </button>
            <button
              type="button"
              class="music-play-btn"
              onclick={handlePlayPause}
              disabled={!songs.length}
              title={isPlaying ? 'Pause' : 'Play'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {#if isPlaying}
                <UiIcon name="Pause" size={15} />
              {:else}
                <UiIcon name="Play" size={15} />
              {/if}
            </button>
            <button
              type="button"
              class="music-icon-btn"
              onclick={playNext}
              disabled={!songs.length}
              title="Next"
              aria-label="Next"
            >
              <UiIcon name="SkipForward" size={14} />
            </button>
            <button
              type="button"
              class="music-icon-btn"
              class:is-active={repeat !== 'none'}
              onclick={cycleRepeat}
              title="Repeat"
              aria-label="Repeat"
            >
              {#if repeat === 'one'}
                <UiIcon name="Repeat1" size={13} />
              {:else}
                <UiIcon name="Repeat" size={13} />
              {/if}
            </button>
          </div>
        </div>

        <!-- Floating Glass Now Playing LCD Capsule -->
        <div
          class="music-capsule"
          style="--cap-a: hsl({activeSong?.hueA ?? 348} 78% 56%); --cap-b: hsl({activeSong?.hueB ?? 15} 75% 44%)"
        >
          <div class="music-capsule-art">
            <UiIcon name="Disc3" size={17} class={isPlaying ? 'music-spin' : ''} />
          </div>

          <div class="music-capsule-body">
            <div class="music-capsule-top">
              <span class="music-capsule-title">
                {activeSong ? activeSong.title : 'Apple Music'}
              </span>
              {#if activeSong}
                <span class="music-capsule-sep">—</span>
                <span class="music-capsule-artist">{activeSong.artist}</span>
              {/if}
              {#if activeSong?.lossless}
                <span class="music-lossless-badge" title="Lossless Audio">Lossless</span>
              {/if}
            </div>
            <ProgressBar
              {audioEl}
              duration={effectiveDuration}
              externalElapsed={activeSong?.src ? undefined : synthElapsed}
              onSeekExternal={handleSeekSynth}
            />
          </div>

          {#if activeSong}
            <button
              type="button"
              class="music-capsule-fav"
              class:is-fav={activeSong.favorite}
              onclick={(e) => toggleFavorite(activeSong.id, e)}
              title="Favorite"
              aria-label="Favorite"
            >
              <UiIcon name="Heart" size={13} fill={activeSong.favorite ? 'currentColor' : 'none'} />
            </button>
          {/if}
        </div>

        <!-- Right Controls: Volume, Lyrics, Queue -->
        <div class="music-toolbar-right">
          <div class="music-volume">
            <button
              type="button"
              class="music-icon-btn"
              onclick={() => (isMuted = !isMuted)}
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {#if isMuted || volume === 0}
                <UiIcon name="VolumeX" size={14} />
              {:else}
                <UiIcon name="Volume2" size={14} />
              {/if}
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
              style="--vol: {isMuted ? 0 : volume}"
              class="music-volume-range"
              aria-label="Volume"
            />
          </div>

          <div class="music-panel-toggles">
            <button
              type="button"
              class="music-icon-btn"
              class:is-active={rightPanel === 'lyrics'}
              onclick={() => (rightPanel = rightPanel === 'lyrics' ? 'none' : 'lyrics')}
              title="Lyrics"
              aria-label="Lyrics"
            >
              <UiIcon name="MicVocal" size={14} />
            </button>
            <button
              type="button"
              class="music-icon-btn"
              class:is-active={rightPanel === 'queue'}
              onclick={() => (rightPanel = rightPanel === 'queue' ? 'none' : 'queue')}
              title="Playing Next"
              aria-label="Playing Next"
            >
              <UiIcon name="ListMusic" size={14} />
            </button>
          </div>
        </div>
      </div>

      <!-- Content + Optional Slide-over Panel -->
      <div class="music-stage">
        <main class="music-main">
          {#if activeSection === 'home' || activeSection === 'new'}
            <div class="music-scroll">
              <div class="music-page-header">
                <h1>{activeSection === 'home' ? 'Home' : 'New'}</h1>
                <span class="music-page-sub">macOS 26 · Spatial &amp; Lossless</span>
              </div>

              <!-- Spotlight Cards -->
              <section class="music-spotlight-grid">
                {#each spotlightCards as card (card.title)}
                  <button
                    type="button"
                    class="music-spotlight-card"
                    style="--art-a: {card.a}; --art-b: {card.b}"
                    onclick={() => handleRowClick(card.songId)}
                  >
                    <div class="music-spotlight-copy">
                      <span class="music-kicker">{card.kicker}</span>
                      <h2>{card.title}</h2>
                      <p>{card.subtitle}</p>
                    </div>
                    <div class="music-spotlight-disc">
                      <UiIcon name="Play" size={18} />
                    </div>
                  </button>
                {/each}
              </section>

              <!-- Top Picks / Quick Songs -->
              <section class="music-section">
                <div class="music-section-head">
                  <h3>Top Picks for You</h3>
                  <button type="button" class="music-see-all" onclick={() => setSection('songs')}>
                    See All <UiIcon name="ChevronRight" size={13} />
                  </button>
                </div>
                <div class="music-picks-grid">
                  {#each indexedSongs as song (song.id)}
                    <button
                      type="button"
                      class="music-pick-card"
                      class:is-playing={song.id === activeId && isPlaying}
                      onclick={() => handleRowClick(song.id)}
                    >
                      <div
                        class="music-pick-art"
                        style="--art-a: hsl({song.hueA} 76% 56%); --art-b: hsl({song.hueB} 72% 42%)"
                      >
                        <UiIcon name="Disc3" size={28} />
                        <span class="music-pick-overlay">
                          {#if song.id === activeId && isPlaying}
                            <UiIcon name="Pause" size={16} />
                          {:else}
                            <UiIcon name="Play" size={16} />
                          {/if}
                        </span>
                      </div>
                      <span class="music-pick-title">{song.title}</span>
                      <span class="music-pick-sub">{song.artist}</span>
                    </button>
                  {/each}
                </div>
              </section>
            </div>
          {:else if activeSection === 'radio'}
            <div class="music-scroll">
              <div class="music-page-header">
                <h1>Radio</h1>
                <span class="music-page-sub">Live &amp; Curated Stations</span>
              </div>

              <div class="music-radio-grid">
                {#each radioStations as station (station.name)}
                  <button
                    type="button"
                    class="music-radio-card"
                    style="--art-a: {station.a}; --art-b: {station.b}"
                    onclick={() => handleRowClick(station.songId)}
                  >
                    <div class="music-radio-badge">
                      <UiIcon name="Radio" size={13} />
                      <span>LIVE</span>
                    </div>
                    <h2>{station.name}</h2>
                    <p>{station.tagline}</p>
                  </button>
                {/each}
              </div>
            </div>
          {:else if activeSection === 'recently-added' || activeSection === 'albums'}
            <div class="music-scroll">
              <div class="music-page-header">
                <h1>{sectionTitle}</h1>
                <span class="music-page-sub">{albums.length} Albums</span>
              </div>

              <div class="music-albums-grid">
                {#each albums as album (album.title)}
                  <button
                    type="button"
                    class="music-album-tile"
                    onclick={() => handleRowClick(album.firstSong.id)}
                  >
                    <div
                      class="music-album-cover"
                      style="--art-a: hsl({album.hueA} 76% 56%); --art-b: hsl({album.hueB} 72% 42%)"
                    >
                      <UiIcon name="Disc3" size={34} />
                      <span class="music-pick-overlay"><UiIcon name="Play" size={18} /></span>
                    </div>
                    <div class="music-album-name">{album.title}</div>
                    <div class="music-album-meta">{album.artist} · {album.genre}</div>
                  </button>
                {/each}
              </div>
            </div>
          {:else if activeSection === 'artists'}
            <div class="music-artists-split">
              <div class="music-artists-list">
                {#each artists as artist (artist.name)}
                  <button
                    type="button"
                    class="music-artist-row"
                    class:active={selectedArtist === artist.name}
                    onclick={() => (selectedArtist = artist.name)}
                  >
                    <span
                      class="music-artist-avatar"
                      style="--art-a: hsl({artist.hueA} 76% 56%); --art-b: hsl({artist.hueB} 72% 42%)"
                    >
                      {artist.name.slice(0, 1)}
                    </span>
                    <span class="music-artist-info">
                      <strong>{artist.name}</strong>
                      <small>{artist.tracks.length} {artist.tracks.length === 1 ? 'song' : 'songs'}</small>
                    </span>
                  </button>
                {/each}
              </div>
              <div class="music-artists-detail">
                {#each artists.filter((a) => a.name === selectedArtist) as artist (artist.name)}
                  <div class="music-artist-hero">
                    <div
                      class="music-artist-hero-avatar"
                      style="--art-a: hsl({artist.hueA} 76% 56%); --art-b: hsl({artist.hueB} 72% 42%)"
                    >
                      {artist.name.slice(0, 1)}
                    </div>
                    <div>
                      <h2>{artist.name}</h2>
                      <p>{artist.tracks.length} tracks in Library</p>
                    </div>
                  </div>
                  <div class="music-track-list">
                    {#each artist.tracks as song, idx (song.id)}
                      <div
                        class="music-track-row"
                        class:is-active={song.id === activeId}
                        role="button"
                        tabindex="0"
                        onclick={() => handleRowClick(song.id)}
                        onkeydown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleRowClick(song.id);
                          }
                        }}
                      >
                        <span class="music-track-num">{idx + 1}</span>
                        <span class="music-track-names">
                          <strong>{song.title}</strong>
                          <small>{song.album}</small>
                        </span>
                        <span class="music-track-time">{formatDuration(song.durationSec)}</span>
                      </div>
                    {/each}
                  </div>
                {/each}
              </div>
            </div>
          {:else}
            <!-- Songs & Favorite Songs Table -->
            <div class="music-table-wrap">
              <div class="music-page-header music-page-header--compact">
                <h1>{sectionTitle}</h1>
                <span class="music-page-sub">{filteredSongs.length} songs</span>
              </div>

              {#if filteredSongs.length === 0}
                <div class="music-empty">
                  <UiIcon name="Disc3" size={32} />
                  <p>No songs found</p>
                  <span>Import audio files or clear your search filter.</span>
                </div>
              {:else}
                <div class="music-table-head">
                  <span>#</span>
                  <span>Title</span>
                  <span class="hide-sm">Album</span>
                  <span class="hide-md">Genre</span>
                  <span class="align-right">Time</span>
                </div>
                <div class="music-table-body">
                  {#each filteredSongs as song (song.id)}
                    <div
                      class="music-track-row"
                      class:is-active={song.id === activeId}
                      role="button"
                      tabindex="0"
                      onclick={() => handleRowClick(song.id)}
                      onkeydown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleRowClick(song.id);
                        }
                      }}
                    >
                      <span class="music-track-num">
                        {#if song.id === activeId && isPlaying}
                          <span class="music-eq"><span></span><span></span><span></span></span>
                        {:else}
                          {song._index}
                        {/if}
                      </span>

                      <span class="music-track-title-cell">
                        <span
                          class="music-track-thumb"
                          style="--art-a: hsl({song.hueA} 76% 56%); --art-b: hsl({song.hueB} 72% 42%)"
                        >
                          <UiIcon name="Disc3" size={13} />
                        </span>
                        <span class="music-track-names">
                          <strong>{song.title}</strong>
                          <small>{song.artist}</small>
                        </span>
                      </span>

                      <span class="music-track-meta hide-sm">{song.album || '—'}</span>
                      <span class="music-track-meta hide-md">{song.genre || '—'}</span>

                      <span class="music-track-actions">
                        <button
                          type="button"
                          class="music-row-fav"
                          class:is-fav={song.favorite}
                          onclick={(e) => toggleFavorite(song.id, e)}
                          title="Favorite"
                          aria-label="Favorite"
                        >
                          <UiIcon name="Heart" size={12} fill={song.favorite ? 'currentColor' : 'none'} />
                        </button>
                        <span class="music-track-time">{formatDuration(song.durationSec)}</span>
                      </span>
                    </div>
                  {/each}
                </div>
              {/if}
            </div>
          {/if}
        </main>

        <!-- Side Drawer: Lyrics or Playing Next -->
        {#if rightPanel !== 'none'}
          <aside class="music-drawer" aria-label={rightPanel === 'lyrics' ? 'Lyrics' : 'Playing Next'}>
            <div class="music-drawer-head">
              <h3>{rightPanel === 'lyrics' ? 'Lyrics' : 'Playing Next'}</h3>
            </div>
            {#if rightPanel === 'lyrics'}
              <div class="music-lyrics-body">
                {#if activeSong?.lyrics?.length}
                  {#each activeSong.lyrics as line, idx (idx)}
                    <p class:is-current={idx === 0 && isPlaying}>{line}</p>
                  {/each}
                {:else}
                  <p class="music-drawer-empty">No lyrics available for this track.</p>
                {/if}
              </div>
            {:else}
              <div class="music-queue-body">
                {#each indexedSongs as item (item.id)}
                  <button
                    type="button"
                    class="music-queue-item"
                    class:is-active={item.id === activeId}
                    onclick={() => handleRowClick(item.id)}
                  >
                    <span
                      class="music-track-thumb"
                      style="--art-a: hsl({item.hueA} 76% 56%); --art-b: hsl({item.hueB} 72% 42%)"
                    >
                      <UiIcon name="Disc3" size={12} />
                    </span>
                    <span class="music-queue-copy">
                      <strong>{item.title}</strong>
                      <small>{item.artist}</small>
                    </span>
                  </button>
                {/each}
              </div>
            {/if}
          </aside>
        {/if}
      </div>
    </div>
  </div>
</div>

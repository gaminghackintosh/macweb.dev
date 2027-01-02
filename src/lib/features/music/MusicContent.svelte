<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
	import UiIcon from '$lib/components/icons/UiIcon.svelte';
	import type { IconName } from '$lib/icons/uiIcons';
	import { useWindowContext } from '$lib/context/window';
	import { onDestroy, onMount, untrack } from 'svelte';
	import { nowPlaying } from '$lib/stores/nowPlaying.svelte';
	import ProgressBar from './ProgressBar.svelte';

	import { albumArtwork } from './albumArtwork';
	import MusicSidebarIcon from './MusicSidebarIcon.svelte';

	function coverFor(song: Song): string | undefined {
		return song.album ? albumArtwork[song.album]?.image : undefined;
	}

	function playlistCover(playlist: Playlist): string | undefined {
		const song = songs.find((entry) => playlist.songIds.includes(entry.id) && coverFor(entry));
		return song ? coverFor(song) : undefined;
	}

	// Appearance follows global body.dark-theme / body.light-theme.

	const ctx = useWindowContext();

	type RepeatMode = 'none' | 'all' | 'one';
	type RightPanel = 'none' | 'lyrics' | 'queue';
	type SortMode = 'default' | 'title-asc' | 'title-desc' | 'artist-asc' | 'duration-desc';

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

	interface Playlist {
		id: string;
		title: string;
		songIds: number[];
		count?: number;
		note?: string;
		kicker?: string;
		subtitle?: string;
		hueA: number;
		hueB: number;
		custom?: boolean;
	}

	interface SidebarItem {
		id: string;
		label: string;
		icon?: IconName;
		playlistId?: string;
	}

	interface SidebarGroup {
		id: string;
		title: string;
		items: SidebarItem[];
	}

	const DEFAULT_SONGS: Song[] = [
		{
			id: 1,
			title: 'Disease',
			artist: 'Lady Gaga',
			album: 'MAYHEM',
			genre: 'Pop',
			durationSec: 210,
			hueA: 0,
			hueB: 20,
			favorite: true,
			lossless: true,
			lyrics: []
		},
		{
			id: 2,
			title: 'Abracadabra',
			artist: 'Lady Gaga',
			album: 'MAYHEM',
			genre: 'Pop',
			durationSec: 223,
			hueA: 0,
			hueB: 20,
			favorite: false,
			lossless: true,
			lyrics: []
		},
		{
			id: 3,
			title: 'Die With A Smile',
			artist: 'Lady Gaga',
			album: 'MAYHEM',
			genre: 'Pop',
			durationSec: 251,
			hueA: 0,
			hueB: 20,
			favorite: true,
			lossless: true,
			lyrics: []
		},
		{
			id: 4,
			title: 'The Emptiness Machine',
			artist: 'Linkin Park',
			album: 'From Zero',
			genre: 'Rock',
			durationSec: 186,
			hueA: 300,
			hueB: 330,
			favorite: true,
			lossless: true,
			lyrics: []
		},
		{
			id: 5,
			title: 'Heavy Is the Crown',
			artist: 'Linkin Park',
			album: 'From Zero',
			genre: 'Rock',
			durationSec: 201,
			hueA: 300,
			hueB: 330,
			favorite: false,
			lossless: true,
			lyrics: []
		},
		{
			id: 6,
			title: 'Over Each Other',
			artist: 'Linkin Park',
			album: 'From Zero',
			genre: 'Rock',
			durationSec: 168,
			hueA: 300,
			hueB: 330,
			favorite: false,
			lossless: true,
			lyrics: []
		},
		{
			id: 7,
			title: 'Numb',
			artist: 'Linkin Park',
			album: 'Meteora',
			genre: 'Nu Metal',
			durationSec: 187,
			hueA: 35,
			hueB: 25,
			favorite: true,
			lossless: true,
			lyrics: []
		},
		{
			id: 8,
			title: 'Faint',
			artist: 'Linkin Park',
			album: 'Meteora',
			genre: 'Nu Metal',
			durationSec: 162,
			hueA: 35,
			hueB: 25,
			favorite: false,
			lossless: true,
			lyrics: []
		},
		{
			id: 9,
			title: 'In the End',
			artist: 'Linkin Park',
			album: 'Meteora',
			genre: 'Nu Metal',
			durationSec: 216,
			hueA: 35,
			hueB: 25,
			favorite: true,
			lossless: true,
			lyrics: []
		},
		{
			id: 10,
			title: 'Midnight Sky',
			artist: 'Miley Cyrus',
			album: 'Plastic Hearts',
			genre: 'Pop Rock',
			durationSec: 223,
			hueA: 320,
			hueB: 350,
			favorite: true,
			lossless: false,
			lyrics: []
		},
		{
			id: 11,
			title: 'Prisoner',
			artist: 'Miley Cyrus',
			album: 'Plastic Hearts',
			genre: 'Pop Rock',
			durationSec: 168,
			hueA: 320,
			hueB: 350,
			favorite: false,
			lossless: false,
			lyrics: []
		},
		{
			id: 12,
			title: 'Angels Like You',
			artist: 'Miley Cyrus',
			album: 'Plastic Hearts',
			genre: 'Pop Rock',
			durationSec: 196,
			hueA: 320,
			hueB: 350,
			favorite: false,
			lossless: false,
			lyrics: []
		},
		{
			id: 13,
			title: 'Stuck',
			artist: 'Thirty Seconds to Mars',
			album: "It's the End of the World but It's a Beautiful Day",
			genre: 'Alternative',
			durationSec: 182,
			hueA: 200,
			hueB: 40,
			favorite: true,
			lossless: false,
			lyrics: []
		},
		{
			id: 14,
			title: 'Seasons',
			artist: 'Thirty Seconds to Mars',
			album: "It's the End of the World but It's a Beautiful Day",
			genre: 'Alternative',
			durationSec: 166,
			hueA: 200,
			hueB: 40,
			favorite: false,
			lossless: false,
			lyrics: []
		},
		{
			id: 15,
			title: 'World on Fire',
			artist: 'Thirty Seconds to Mars',
			album: "It's the End of the World but It's a Beautiful Day",
			genre: 'Alternative',
			durationSec: 198,
			hueA: 200,
			hueB: 40,
			favorite: false,
			lossless: false,
			lyrics: []
		}
	];

	let songs = $state<Song[]>([...DEFAULT_SONGS]);
	let playlists = $state<Playlist[]>([
		{
			id: 'playlist-1',
			title: 'MAYHEM',
			songIds: [1, 2, 3],
			kicker: 'MAYHEM',
			subtitle: 'LADY GAGA',
			hueA: 0,
			hueB: 20
		},
		{
			id: 'playlist-2',
			title: 'From Zero',
			songIds: [4, 5, 6],
			hueA: 300,
			hueB: 330
		},
		{
			id: 'playlist-3',
			title: 'Meteora',
			songIds: [7, 8, 9],
			hueA: 35,
			hueB: 25
		},
		{
			id: 'playlist-4',
			title: 'Plastic Hearts',
			songIds: [10, 11, 12],
			hueA: 320,
			hueB: 350
		},
		{
			id: 'playlist-5',
			title: "It's the End of the World but It's a Beautiful Day",
			songIds: [13, 14, 15],
			hueA: 200,
			hueB: 40
		}
	]);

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
			songId: 3
		},
		{
			name: 'Spatial Audio',
			tagline: 'Mixed for Dolby Atmos.',
			a: '#b8a1e3',
			b: '#4a4e9c',
			songId: 4
		}
	];

	let activeId = $state<number | null>(1);
	let isPlaying = $state(false);
	let volume = $state(0.7);
	let isMuted = $state(false);
	let shuffle = $state(false);
	let repeat = $state<RepeatMode>('none');
	let searchQuery = $state('');
	let librarySearch = $state('');
	let sortMode = $state<SortMode>('default');
	let duration = $state(0);
	let synthElapsed = $state(0);
	let nativeElapsed = $state(0);
	let rightPanel = $state<RightPanel>('none');
	let selectedArtist = $state<string | null>(null);
	let showAllArtists = $state(false);
	let selectedAlbum = $state<string | null>(null);
	let activeSection = $state('songs');
	let sectionHistory = $state<string[]>(['songs']);
	let historyIndex = $state(0);
	let audioEl: HTMLAudioElement | null = $state(null);
	let searchInput: HTMLInputElement | null = $state(null);
	let librarySearchInput: HTMLInputElement | null = $state(null);
	let playlistInput: HTMLInputElement | null = $state(null);
	let fileInput: HTMLInputElement | null = $state(null);
	let toolbarMenu = $state<'none' | 'sort' | 'add'>('none');
	let playerMenu = $state(false);
	let audioNotice = $state(false);
	let creatingPlaylist = $state(false);
	let newPlaylistName = $state('');

	const sidebarGroups = $derived<SidebarGroup[]>([
		{
			id: 'listen',
			title: '',
			items: [
				{ id: 'search', label: 'Search', icon: 'Search' },
				{ id: 'radio', label: 'Radio', icon: 'Radio' }
			]
		},
		{
			id: 'library',
			title: 'Library',
			items: [
				{ id: 'recently-added', label: 'Recently Added', icon: 'Clock' },
				{ id: 'artists', label: 'Artists', icon: 'Mic' },
				{ id: 'albums', label: 'Albums', icon: 'LayoutGrid' },
				{ id: 'songs', label: 'Songs', icon: 'EighthNote' }
			]
		},
		{
			id: 'playlists',
			title: 'Playlists',
			items: [
				{ id: 'all-playlists', label: 'All Playlists', icon: 'Grid' },
				...playlists.map((p) => ({
					id: p.id,
					label: p.title,
					playlistId: p.id
				}))
			]
		}
	]);

	const indexedSongs = $derived<IndexedSong[]>(songs.map((s, i) => ({ ...s, _index: i + 1 })));
	const activeSong = $derived<Song | null>(songs.find((s) => s.id === activeId) ?? null);
	onMount(() => {
		nowPlaying.controls = { toggle: handlePlayPause, previous: playPrev, next: playNext };
		return () => {
			nowPlaying.controls = null;
			nowPlaying.track = null;
		};
	});
	$effect(() => {
		nowPlaying.track = activeSong
			? { title: activeSong.title, artist: activeSong.artist, artwork: coverFor(activeSong), playing: isPlaying }
			: null;
	});
	const effectiveDuration = $derived(activeSong ? activeSong.durationSec || duration : 0);
	const elapsed = $derived(activeSong?.src ? nativeElapsed : synthElapsed);
	const canGoBack = $derived(historyIndex > 0);
	const canGoForward = $derived(historyIndex < sectionHistory.length - 1);

	const albums = $derived.by(() => {
		const grouped = new Map<string, Song[]>();
		for (const song of songs) {
			const key = JSON.stringify([song.album || 'Singles', song.artist]);
			const tracks = grouped.get(key) ?? [];
			tracks.push(song);
			grouped.set(key, tracks);
		}
		return [...grouped.entries()].map(([key, tracks], i) => {
			const title = tracks[0].album || 'Singles';
			const first = tracks[0];
			return {
				key,
				title,
				firstSong: first,
				tracks,
				artist: first.artist,
				genre: first.genre || '—',
				hueA: first.hueA,
				hueB: first.hueB,
				offset: i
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
		return [...grouped.entries()].map(([name, tracks], i) => ({
			name,
			tracks,
			hueA: tracks[0].hueA,
			hueB: tracks[0].hueB,
			offset: i
		}));
	});

	const selectedArtistInfo = $derived(
		selectedArtist ? (artists.find((a) => a.name === selectedArtist) ?? null) : null
	);
	const artistPaneSongs = $derived<Song[]>(selectedArtistInfo ? selectedArtistInfo.tracks : songs);

	const activePlaylist = $derived(playlists.find((p) => p.id === activeSection) ?? null);
	const playlistSongCount = $derived((p: Playlist) => p.count ?? p.songIds.length);
	const playlistTracks = $derived.by(() => {
		if (!activePlaylist) return [];
		return activePlaylist.songIds
			.map((id, i) => {
				const song = songs.find((s) => s.id === id);
				return song ? { ...song, _index: i + 1 } : null;
			})
			.filter((s): s is IndexedSong => s !== null);
	});

	const sectionTitle = $derived.by(() => {
		const labels: Record<string, string> = {
			home: 'Home',
			new: 'New',
			search: 'Search',
			radio: 'Radio',
			'recently-added': 'Recently Added',
			albums: 'Albums',
			artists: 'Artists',
			songs: 'Songs',
			'all-playlists': 'All Playlists'
		};
		return activePlaylist?.title ?? labels[activeSection] ?? 'Music';
	});

	const filteredSongs = $derived.by<IndexedSong[]>(() => {
		const q = searchQuery.trim().toLowerCase();
		let base = indexedSongs;

		if (activePlaylist) {
			const ids = new Set(activePlaylist.songIds);
			base = indexedSongs.filter((s) => ids.has(s.id));
		} else if (selectedArtist) {
			base = indexedSongs.filter((s) => s.artist === selectedArtist);
		} else if (selectedAlbum) {
			base = indexedSongs.filter(
				(s) => JSON.stringify([s.album || 'Singles', s.artist]) === selectedAlbum
			);
		}

		if (q) {
			base = base.filter(
				(s) =>
					s.title.toLowerCase().includes(q) ||
					s.artist.toLowerCase().includes(q) ||
					Boolean(s.album?.toLowerCase().includes(q)) ||
					Boolean(s.genre?.toLowerCase().includes(q))
			);
		}

		switch (sortMode) {
			case 'title-asc':
				return [...base].sort((a, b) => a.title.localeCompare(b.title));
			case 'title-desc':
				return [...base].sort((a, b) => b.title.localeCompare(a.title));
			case 'artist-asc':
				return [...base].sort((a, b) => a.artist.localeCompare(b.artist));
			case 'duration-desc':
				return [...base].sort((a, b) => b.durationSec - a.durationSec);
			default:
				return base;
		}
	});

	const queue = $derived.by(() => {
		if (!activeSong) return indexedSongs;
		const idx = indexedSongs.findIndex((s) => s.id === activeSong.id);
		return [...indexedSongs.slice(idx + 1), ...indexedSongs.slice(0, idx)];
	});

	const activeLyricIndex = $derived.by(() => {
		const lines = activeSong?.lyrics ?? [];
		if (!lines.length || effectiveDuration <= 0) return -1;
		return Math.min(lines.length - 1, Math.floor((elapsed / effectiveDuration) * lines.length));
	});

	// ─── Audio & playback synchronization ─────────────────────────────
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
			if (currentId == null || !Number.isFinite(loadedDuration) || loadedDuration <= 0) return;
			// Immutable update so derived tables, lyrics and progress stay in sync.
			songs = untrack(() => songs).map((song) =>
				song.id === currentId ? { ...song, durationSec: loadedDuration } : song
			);
		};
		const onTime = () => {
			nativeElapsed = audio.currentTime;
		};
		const onPlay = () => {
			isPlaying = true;
		};
		const onPause = () => {
			isPlaying = false;
		};
		audio.addEventListener('ended', onEnded);
		audio.addEventListener('loadedmetadata', onLoaded);
		audio.addEventListener('timeupdate', onTime);
		audio.addEventListener('play', onPlay);
		audio.addEventListener('pause', onPause);
		return () => {
			audio.removeEventListener('ended', onEnded);
			audio.removeEventListener('loadedmetadata', onLoaded);
			audio.removeEventListener('timeupdate', onTime);
			audio.removeEventListener('play', onPlay);
			audio.removeEventListener('pause', onPause);
		};
	});

	$effect(() => {
		if (audioEl) audioEl.volume = isMuted ? 0 : volume;
	});

	$effect(() => {
		if (creatingPlaylist) queueMicrotask(() => playlistInput?.focus());
	});

	$effect(() => {
		const currentId = activeId;
		if (currentId == null || !isPlaying) return;
		const song = untrack(() => songs.find((item) => item.id === currentId));
		if (!song || song.src) return;

		let lastTime = performance.now();
		const updateProgress = () => {
			const now = performance.now();
			const delta = (now - lastTime) / 1000;
			lastTime = now;
			const currentSong = untrack(() => songs.find((item) => item.id === currentId));
			if (!currentSong) return;

			synthElapsed = Math.min(synthElapsed + delta, currentSong.durationSec);
			if (synthElapsed >= currentSong.durationSec) {
				if (untrack(() => repeat) === 'one') synthElapsed = 0;
				else playNext();
				return;
			}
		};

		// The progress bar already interpolates between updates in CSS.
		const timer = setInterval(updateProgress, 100);
		return () => clearInterval(timer);
	});

	function loadAndPlay(song: Song | undefined, autoplay = true) {
		if (!song) return;
		const audio = audioEl;
		activeId = song.id;
		audioNotice = false;
		duration = 0;
		synthElapsed = 0;
		nativeElapsed = 0;
		if (song.src && audio) {
			audio.pause();
			audio.src = song.src;
			audio.load();
			if (autoplay)
				void audio.play().catch(() => {
					audioNotice = true;
					isPlaying = false;
				});
			return;
		}
		if (audio) {
			audio.pause();
			audio.removeAttribute('src');
			audio.load();
		}
		isPlaying = false;
		if (autoplay) audioNotice = true;
	}

	function playNext() {
		if (!songs.length) return;
		const order = queue;
		const next = shuffle ? songs[Math.floor(Math.random() * songs.length)] : order[0];
		if (
			repeat === 'none' &&
			!shuffle &&
			activeSong &&
			order.length === 1 &&
			songs.indexOf(activeSong) === songs.length - 1
		) {
			isPlaying = false;
			synthElapsed = 0;
			return;
		}
		loadAndPlay(next);
	}

	function playPrev() {
		if (!songs.length) return;
		const audio = audioEl;
		if (audio && activeSong?.src && audio.currentTime > 3) {
			audio.currentTime = 0;
			return;
		}
		if (elapsed > 3) {
			handleSeek(0);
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
		if (activeId === id) handlePlayPause();
		else loadAndPlay(song);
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
			else
				void audio.play().catch(() => {
					audioNotice = true;
					isPlaying = false;
				});
			return;
		}
		audioNotice = true;
	}

	function handleSeek(seconds: number) {
		const total = effectiveDuration;
		if (total <= 0) return;
		const next = Math.min(Math.max(seconds, 0), total);
		if (activeSong?.src && audioEl) {
			try {
				audioEl.currentTime = next;
			} catch {
				// Metadata not loaded yet
			}
			nativeElapsed = next;
		} else {
			synthElapsed = next;
		}
	}

	function toggleFavorite(id: number, event?: MouseEvent) {
		event?.stopPropagation();
		songs = songs.map((song) => (song.id === id ? { ...song, favorite: !song.favorite } : song));
	}

	function cycleRepeat() {
		repeat = repeat === 'none' ? 'all' : repeat === 'all' ? 'one' : 'none';
	}

	function setSection(id: string) {
		toolbarMenu = 'none';
		selectedArtist = null;
		showAllArtists = false;
		selectedAlbum = null;
		if (id === activeSection) return;
		searchQuery = '';
		sectionHistory = [...sectionHistory.slice(0, historyIndex + 1), id];
		historyIndex = sectionHistory.length - 1;
		activeSection = id;
	}

	function goBack() {
		if (!canGoBack) return;
		historyIndex -= 1;
		activeSection = sectionHistory[historyIndex] ?? 'all-playlists';
	}

	function goForward() {
		if (!canGoForward) return;
		historyIndex += 1;
		activeSection = sectionHistory[historyIndex] ?? 'all-playlists';
	}

	function focusSearch() {
		setSection('search');
		queueMicrotask(() => librarySearchInput?.focus());
	}

	function handleSearch(event: Event) {
		searchQuery = (event.currentTarget as HTMLInputElement).value;
	}

	function createPlaylist() {
		const name = newPlaylistName.trim();
		if (!name) return;
		const id = `playlist-${Date.now()}`;
		playlists = [
			...playlists,
			{
				id,
				title: name,
				songIds: activeId ? [activeId] : [],
				hueA: 210,
				hueB: 280,
				custom: true
			}
		];
		newPlaylistName = '';
		creatingPlaylist = false;
		toolbarMenu = 'none';
		setSection(id);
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
				album: 'Imported',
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
		songs = [...songs, ...newSongs];
		input.value = '';
		toolbarMenu = 'none';
		if (newSongs.length) setSection('songs');
	}

	function handleDragMouseDown(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('button, input, label, .music-popover, .music-find')) {
			ctx.onTitleMouseDown(event);
		}
	}

	function handleGlobalPointerDown(event: PointerEvent) {
		if (!(event.target as HTMLElement)?.closest('.music-player-menu-anchor')) playerMenu = false;
		if (toolbarMenu === 'none') return;
		const target = event.target as HTMLElement | null;
		if (!target?.closest('.music-popover, .music-round')) toolbarMenu = 'none';
	}

	function handleKeydown(event: KeyboardEvent) {
		const target = event.target as HTMLElement;
		if (target.closest('input, textarea, [contenteditable]')) return;
		if (event.metaKey || event.ctrlKey) {
			if (event.key === 'f') {
				event.preventDefault();
				focusSearch();
			} else if (event.key === '[') {
				event.preventDefault();
				goBack();
			} else if (event.key === ']') {
				event.preventDefault();
				goForward();
			}
			return;
		}
		switch (event.key) {
			case ' ':
				event.preventDefault();
				handlePlayPause();
				break;
			case 'ArrowLeft':
				event.preventDefault();
				handleSeek(elapsed - 5);
				break;
			case 'ArrowRight':
				event.preventDefault();
				handleSeek(elapsed + 5);
				break;
			case 'ArrowUp':
				event.preventDefault();
				volume = Math.min(1, volume + 0.05);
				isMuted = false;
				break;
			case 'ArrowDown':
				event.preventDefault();
				volume = Math.max(0, volume - 0.05);
				break;
			case 'm':
				isMuted = !isMuted;
				break;
			case 's':
				shuffle = !shuffle;
				break;
			case 'r':
				cycleRepeat();
				break;
			case 'l':
				rightPanel = rightPanel === 'lyrics' ? 'none' : 'lyrics';
				break;
			case 'q':
				rightPanel = rightPanel === 'queue' ? 'none' : 'queue';
				break;
			case 'Escape':
				toolbarMenu = 'none';
				break;
		}
	}

	function formatDuration(seconds: number) {
		if (!seconds || isNaN(seconds)) return '0:00';
		const m = Math.floor(seconds / 60);
		const s = Math.floor(seconds % 60);
		return `${m}:${s.toString().padStart(2, '0')}`;
	}

	function artStyle(a: number, b: number, offset = 0) {
		return `--art-a: hsl(${a} 76% 56%); --art-b: hsl(${b} 72% 42%); --art-offset: ${offset * 17}px`;
	}

	function playPlaylist(playlist: Playlist) {
		const first = songs.find((s) => s.id === playlist.songIds[0]);
		if (first) loadAndPlay(first);
	}

	onDestroy(() => {
		if (audioEl) {
			audioEl.pause();
			audioEl.removeAttribute('src');
			audioEl.load();
		}
		for (const song of songs) {
			if (song._isLocal && song.src?.startsWith('blob:')) URL.revokeObjectURL(song.src);
		}
	});
</script>

<svelte:window onkeydown={handleKeydown} onpointerdown={handleGlobalPointerDown} />

<div class="music" class:music--playlists={activeSection === 'all-playlists'}>
	<audio bind:this={audioEl} style="display: none"></audio>
	<input
		bind:this={fileInput}
		type="file"
		accept="audio/*"
		multiple
		class="music-hidden-input"
		onchange={handleImport}
		aria-label="Import audio files"
	/>

	<div class="music-backdrop" aria-hidden="true"></div>

	{#snippet artistTrackTable(tracks: Song[], showArtist = false)}
		<div class="music-table-wrap">
			<table class="music-table music-table--fixed">
				<thead>
					<tr>
						<th class="music-col-status"></th>
						<th class="music-col-title">{t("Title")}</th>
						<th class="music-col-time">{t("Time")}</th>
						{#if showArtist}<th class="music-col-artist">{t("Artist")}</th>{/if}
						<th class="music-col-album">{t("Album")}</th>
						<th class="music-col-action"></th>
					</tr>
				</thead>
				<tbody>
					{#each tracks as song, i (song.id)}
						<tr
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
							<td class="music-col-status">
								{#if song.id === activeId && isPlaying}
									<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
										<rect x="6" y="4" width="4" height="16" />
										<rect x="14" y="4" width="4" height="16" />
									</svg>
								{:else}
									{i + 1}
								{/if}
							</td>
							<td class="music-col-title"><span class="music-track-main">{song.title}</span></td>
							<td class="music-col-time">{formatDuration(song.durationSec)}</td>
							{#if showArtist}<td class="music-col-artist">{song.artist}</td>{/if}
							<td class="music-col-album">{song.album || '—'}</td>
							<td class="music-col-action">
								<button
									type="button"
									class:is-fav={song.favorite}
									onclick={(e) => toggleFavorite(song.id, e)}
									aria-label="Favorite"
								>
									<UiIcon name="Heart" size={13} fill={song.favorite ? 'currentColor' : 'none'} />
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/snippet}

	<nav class="music-sidebar" aria-label="Music">
		<div class="music-traffic-lights finder-traffic-lights">
			<button
				type="button"
				class="finder-traffic-light finder-traffic-light--close"
				onclick={ctx.onClose}
				aria-label="Close Music"
			></button>
			<button
				type="button"
				class="finder-traffic-light finder-traffic-light--minimize"
				onclick={ctx.onMinimize}
				aria-label="Minimize Music"
			></button>
			<button
				type="button"
				class="finder-traffic-light finder-traffic-light--maximize"
				onclick={ctx.onZoom}
				aria-label="Zoom Music"
			></button>
		</div>
		<div class="music-sidebar-drag" role="presentation" onmousedown={handleDragMouseDown}></div>
		<div class="music-sidebar-rows">
			{#each sidebarGroups as group (group.id)}
				{#if group.title}
					<div class="music-sidebar-section-title">{t(group.title)}</div>
				{/if}
				{#each group.items as item (item.id)}
					<button
						type="button"
						class="music-sidebar-item"
						class:active={activeSection === item.id}
						onclick={() => (item.id === 'search' ? focusSearch() : setSection(item.id))}
						aria-label={item.playlistId ? item.label : t(item.label)}
						aria-current={activeSection === item.id ? 'page' : undefined}
					>
						<span class="music-sidebar-icon">
							<MusicSidebarIcon name={item.playlistId ? 'playlist' : item.id} />
						</span>
						<span class="music-sidebar-label">{item.playlistId ? item.label : t(item.label)}</span>
					</button>
				{/each}
			{/each}
		</div>
	</nav>

	<div class="music-content">
		<div class="music-toolbar" role="presentation" onmousedown={handleDragMouseDown}>
			{#if activeSection === 'search'}
				<label class="music-search-field">
					<UiIcon name="Search" size={20} />
					<input
						type="search"
						bind:this={librarySearchInput}
						bind:value={librarySearch}
						placeholder={t('Library')}
						aria-label={t('Search library')}
					/>
				</label>
			{/if}
			{#if activeSection !== 'search'}
				<h1 class="music-toolbar-title">{activePlaylist ? sectionTitle : t(sectionTitle)}</h1>
			{/if}

			{#if activeSection !== 'search'}
				<div class="music-sort-anchor">
					<button
						type="button"
						class="music-round music-sort-btn"
						title="Sort Options"
						aria-label="Sort Options"
						aria-expanded={toolbarMenu === 'sort'}
						onclick={() => (toolbarMenu = toolbarMenu === 'sort' ? 'none' : 'sort')}
					>
						<svg
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M4 6h16M7 12h10M10 18h4" />
						</svg>
					</button>

					{#if toolbarMenu !== 'none'}
						<div class="music-popover" role="menu" aria-label="Sort Options">
							{#if toolbarMenu === 'sort'}
								<div class="music-popover-title">Sort by</div>
								{#each [['default', 'Recently Added'], ['title-asc', 'Title (A–Z)'], ['title-desc', 'Title (Z–A)'], ['artist-asc', 'Artist'], ['duration-desc', 'Duration']] as [mode, label]}
									<button
										type="button"
										role="menuitemradio"
										aria-checked={sortMode === mode}
										class:selected={sortMode === mode}
										onclick={() => {
											sortMode = mode as SortMode;
											toolbarMenu = 'none';
										}}
									>
										<span>{label}</span>
										{#if sortMode === mode}<UiIcon name="Check" size={13} />{/if}
									</button>
								{/each}
								<div class="music-popover-separator"></div>
								<button
									type="button"
									role="menuitem"
									onclick={() => {
										creatingPlaylist = true;
										toolbarMenu = 'none';
									}}
								>
									<UiIcon name="Plus" size={13} />
									<span>{t('New Playlist…')}</span>
								</button>
								<button type="button" role="menuitem" onclick={() => fileInput?.click()}>
									<UiIcon name="EighthNote" size={13} />
									<span>{t('Import Songs…')}</span>
								</button>
							{/if}
						</div>
					{/if}
				</div>
			{/if}
			{#if activeSection !== 'search'}
				<label class="music-find">
					<UiIcon name="Search" size={16} />
					<input
						bind:this={searchInput}
						type="search"
						placeholder={`${t('Find in')} ${activePlaylist ? sectionTitle : t(sectionTitle)}`}
						value={searchQuery}
						oninput={handleSearch}
						aria-label={`${t('Find in')} ${activePlaylist ? sectionTitle : t(sectionTitle)}`}
					/>
					{#if searchQuery}
						<button
							type="button"
							class="music-find-clear"
							onclick={() => (searchQuery = '')}
							aria-label={t('Clear search')}
						>
							<UiIcon name="X" size={11} />
						</button>
					{/if}
				</label>
			{/if}
		</div>

		{#if creatingPlaylist}
			<div
				class="music-dialog-backdrop"
				role="presentation"
				onclick={(e) => {
					if (e.target === e.currentTarget) creatingPlaylist = false;
				}}
			>
				<form
					class="music-dialog"
					onsubmit={(e) => {
						e.preventDefault();
						createPlaylist();
					}}
				>
					<h2>New Playlist</h2>
					<input
						bind:this={playlistInput}
						type="text"
						bind:value={newPlaylistName}
						placeholder={t('Playlist name')}
						aria-label={t('Playlist name')}
					/>
					<div class="music-dialog-actions">
						<button type="button" onclick={() => (creatingPlaylist = false)}>{t("Cancel")}</button>
						<button type="submit" class="primary" disabled={!newPlaylistName.trim()}>{t("Create")}</button>
					</div>
				</form>
			</div>
		{/if}

		<main
			class="music-main"
			class:music-main--drawer={rightPanel !== 'none'}
			class:music-main--artists={activeSection === 'artists'}
		>
			{#if activeSection === 'search'}
				<section class="music-search-page" aria-label="Search">
					{#if librarySearch.trim()}
						{@const matches = songs.filter((song) =>
							[song.title, song.artist, song.album ?? ''].some((value) =>
								value.toLowerCase().includes(librarySearch.trim().toLowerCase())
							)
						)}
						<h2>{t("Songs")}</h2>
						{#if matches.length}
							<div class="music-search-results">
								{#each matches as song (song.id)}
									<button
										type="button"
										class="music-search-result"
										onclick={() => loadAndPlay(song)}
									>
										<span class="music-search-art" style={artStyle(song.hueA, song.hueB)}>
											{#if coverFor(song)}
											<img class="music-cover-image" src={coverFor(song)} alt="" />
										{:else}
											<UiIcon name="EighthNote" size={20} />
										{/if}
									</span>
										<span>
											<strong>{song.title}</strong><small>
												{song.artist} · {song.album || 'Single'}
											</small>
										</span>
										<UiIcon name="Play" size={15} />
									</button>
								{/each}
							</div>
						{:else}
							<p>{t("No results found")}</p>
						{/if}
					{:else}
						<div class="music-search-placeholder">
							<UiIcon name="Search" size={54} strokeWidth={2.5} />
							<h2>{t("Searching Your Library")}</h2>
						</div>
					{/if}
				</section>
			{:else if activeSection === 'all-playlists'}
				<section class="music-library music-library--playlists" aria-label="All Playlists">
					<div class="music-playlist-grid">
						{#each playlists as playlist (playlist.id)}
							<button
								type="button"
								class="music-card"
								onclick={() => setSection(playlist.id)}
								aria-label={`Open ${playlist.title}, ${playlistSongCount(playlist)} songs`}
							>
								<span class="music-card-corner">
									<UiIcon name="Play" size={11} />
								</span>
								<div
									class="music-art music-card-art"
									style="--art-a: hsl({playlist.hueA} 76% 56%); --art-b: hsl({playlist.hueB} 72% 42%)"
								>
									{#if playlistCover(playlist)}
										<img class="music-cover-image" src={playlistCover(playlist)} alt="" loading="lazy" />
									{:else if playlist.kicker}
										<span class="music-art-kicker">{playlist.kicker}</span>
										<span class="music-art-subtitle">{playlist.subtitle}</span>
									{:else}
										<UiIcon name="EighthNote" size={43} />
									{/if}
								</div>
								<strong class="music-card-title">{playlist.title}</strong>
								<span class="music-card-subtitle">{playlistSongCount(playlist)} songs</span>
								{#if playlist.note}
									<span class="music-card-note">{playlist.note}</span>
								{/if}
							</button>
						{/each}
					</div>
				</section>
			{:else if activeSection === 'radio'}
				<section class="music-radio-placeholder" aria-label="Radio">
					<UiIcon name="Radio" size={54} strokeWidth={2} />
					<h2>{t("Radio")}</h2>
					<p>{t('This section will be available in future updates.')}</p>
				</section>
			{:else if activeSection === 'artists'}
				<div class="music-artists">
					<div class="music-artist-list" aria-label="Artists">
						<button
							type="button"
							class="music-artist-row"
							class:active={!selectedArtist}
							onclick={() => {
								selectedArtist = null;
								showAllArtists = true;
							}}
						>
							<span class="music-artist-all"><UiIcon name="Grid" size={16} /></span>
							<span class="music-artist-name">{t('All Artists')}</span>
						</button>
						{#each artists.filter((a) => a.name
								.toLowerCase()
								.includes(searchQuery.trim().toLowerCase())) as artist (artist.name)}
							<button
								type="button"
								class="music-artist-row"
								class:active={selectedArtist === artist.name}
								onclick={() => {
									selectedArtist = artist.name;
									showAllArtists = false;
								}}
							>
								<span
									class="music-art music-artist-picture"
									style={artStyle(artist.hueA, artist.hueB, artist.offset)}
									aria-hidden="true"
								>
									{#if coverFor(artist.tracks[0])}
										<img class="music-cover-image" src={coverFor(artist.tracks[0])} alt="" />
									{:else}
										{artist.name.slice(0, 1).toUpperCase()}
									{/if}
								</span>
								<span class="music-artist-name">{artist.name}</span>
							</button>
						{/each}
					</div>
					<div class="music-artist-page">
						{#if !selectedArtistInfo && !showAllArtists}
							<div class="music-artist-placeholder">{t("Select an Artist")}</div>
						{:else}
							<header class="music-artist-header">
								<div class="music-artist-heading-wrap">
									<h2 class="music-artist-heading">{selectedArtistInfo?.name ?? 'All Artists'}</h2>
									<p class="music-artist-subtitle">
										{artistPaneSongs.length}
										{artistPaneSongs.length === 1 ? 'song' : 'songs'}
									</p>
								</div>
								{#if selectedArtistInfo && selectedArtistInfo.tracks.length}
									<button
										type="button"
										class="music-round music-artist-play"
										aria-label={`Play ${selectedArtistInfo.name}`}
										onclick={() => loadAndPlay(selectedArtistInfo.tracks[0])}
									>
										<UiIcon name="Play" size={11} />
									</button>
								{/if}
							</header>
							<div class="music-artist-pane">
								{@render artistTrackTable(artistPaneSongs, !selectedArtistInfo)}
							</div>
						{/if}
					</div>
				</div>
			{:else if activeSection === 'albums' || activeSection === 'recently-added'}
				<section class="music-library music-library--recent" aria-label={sectionTitle}>
					<div class="music-grid">
						{#each albums.filter((a) => !searchQuery.trim() || (a.title + ' ' + a.artist)
									.toLowerCase()
									.includes(searchQuery.trim().toLowerCase())) as album (album.key)}
							<div class="music-card">
								<div class="music-card-art-wrap">
									<button
										type="button"
										class="music-card-art"
										style={artStyle(album.hueA, album.hueB, album.offset)}
										onclick={() => (selectedAlbum = selectedAlbum === album.key ? null : album.key)}
										ondblclick={() => handleRowClick(album.firstSong.id)}
										aria-label={`Open ${album.title} by ${album.artist}`}
									>
										{#if coverFor(album.firstSong)}
											<img class="music-cover-image" src={coverFor(album.firstSong)} alt="" />
										{:else}
											<UiIcon name="EighthNote" size={43} />
										{/if}
									</button>
									<button
										type="button"
										class="music-card-corner"
										onclick={() => loadAndPlay(album.firstSong)}
										aria-label={`Play ${album.title}`}
									>
										<UiIcon name="Play" size={11} />
									</button>
								</div>
								<div class="music-card-labels">
									<strong class="music-card-title">{album.title}</strong>
									<span class="music-card-meta">{album.artist}</span>
								</div>
							</div>
						{/each}
					</div>
					{#if selectedAlbum}
						{@const album = albums.find((a) => a.key === selectedAlbum)}
						{#if album}
							<section class="music-detail" aria-label={`${album.title} tracks`}>
								<header class="music-detail-head">
									<div
										class="music-art music-detail-art"
										style={artStyle(album.hueA, album.hueB, album.offset)}
									>
										{#if coverFor(album.firstSong)}
											<img class="music-cover-image" src={coverFor(album.firstSong)} alt="" />
										{:else}
											<UiIcon name="Disc3" size={43} />
										{/if}
									</div>
									<div class="music-detail-info">
										<span class="music-detail-kicker">{t("Album")}</span>
										<h2>{album.title}</h2>
										<p>{album.artist} · {album.tracks.length} songs</p>
										{#if albumArtwork[album.title]}
											<a class="music-art-link" href={albumArtwork[album.title].url} target="_blank" rel="noreferrer">View on Apple Music ↗</a>
										{/if}
										<button
											type="button"
											class="music-detail-play"
											onclick={() => loadAndPlay(album.firstSong)}
										>
											<UiIcon name="Play" size={12} /> {t("Play")}
										</button>
									</div>
									<button
										type="button"
										class="music-detail-close"
										onclick={() => (selectedAlbum = null)}
										aria-label={t('Close album')}
									>
										<UiIcon name="X" size={14} />
									</button>
								</header>
								{@render artistTrackTable(album.tracks, true)}
							</section>
						{/if}
					{/if}
				</section>
			{:else if activePlaylist}
				<section class="music-library music-library--detail" aria-label={activePlaylist.title}>
					<div class="music-detail-head">
						<div
							class="music-art music-detail-art"
							class:music-card-art--featured={Boolean(activePlaylist.kicker)}
							style={artStyle(activePlaylist.hueA, activePlaylist.hueB)}
						>
							{#if playlistCover(activePlaylist)}
								<img class="music-cover-image" src={playlistCover(activePlaylist)} alt="" />
							{:else if activePlaylist.kicker}
								<span class="music-art-kicker">{activePlaylist.kicker}</span>
								<span class="music-art-subtitle">{activePlaylist.subtitle}</span>
							{:else}
								<UiIcon name="EighthNote" size={34} />
							{/if}
						</div>
						<div class="music-detail-info">
							<span class="music-detail-kicker">Playlist</span>
							<h2>{activePlaylist.title}</h2>
							<p>
								{playlistSongCount(activePlaylist)} songs
								{#if activePlaylist.note}· {activePlaylist.note}{/if}
							</p>
							{#if playlistTracks.length}
								<button
									type="button"
									class="music-detail-play"
									onclick={() => loadAndPlay(playlistTracks[0])}
								>
									<UiIcon name="Play" size={12} /> {t("Play")}
								</button>
							{/if}
						</div>
					</div>
					{#if playlistTracks.length}
						<div class="music-table-wrap">
							<table class="music-table music-table--fixed">
								<thead>
									<tr>
										<th class="music-col-status"></th>
										<th class="music-col-title">{t("Title")}</th>
										<th class="music-col-time">{t("Time")}</th>
										<th class="music-col-artist">{t("Artist")}</th>
										<th class="music-col-album">{t("Album")}</th>
										<th class="music-col-genre">{t("Genre")}</th>
										<th class="music-col-action"></th>
									</tr>
								</thead>
								<tbody>
									{#each playlistTracks as song (song.id)}
										<tr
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
											<td class="music-col-status">
												{#if song.id === activeId && isPlaying}
													<svg viewBox="0 0 24 24" fill="currentColor">
														<rect x="6" y="4" width="4" height="16" /><rect
															x="14"
															y="4"
															width="4"
															height="16"
														/>
													</svg>
												{:else}
													{song._index}
												{/if}
											</td>
											<td class="music-col-title">
												<span class="music-track-main">{song.title}</span>
											</td>
											<td class="music-col-time">{formatDuration(song.durationSec)}</td>
											<td class="music-col-artist">{song.artist}</td>
											<td class="music-col-album">{song.album || '—'}</td>
											<td class="music-col-genre">{song.genre || '—'}</td>
											<td class="music-col-action">
												<button
													type="button"
													class:is-fav={song.favorite}
													onclick={(e) => toggleFavorite(song.id, e)}
													aria-label="Favorite"
												>
													<UiIcon
														name="Heart"
														size={13}
														fill={song.favorite ? 'currentColor' : 'none'}
													/>
												</button>
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					{:else}
						<div class="music-empty">
							<div class="music-empty-icon"><UiIcon name="EighthNote" size={26} /></div>
							<p>{activePlaylist.note ?? 'This playlist is empty'}</p>
							<span>Songs added to this playlist will appear here.</span>
						</div>
					{/if}
				</section>
			{:else}
				<section class="music-library music-library--songs" aria-label={sectionTitle}>
					<div class="music-table-wrap">
						<table class="music-table music-table--fixed">
							<thead>
								<tr>
									<th class="music-col-status"></th>
									<th class="music-col-title">
										<button
											type="button"
											onclick={() =>
												(sortMode = sortMode === 'title-asc' ? 'title-desc' : 'title-asc')}
										>
											<span>{t("Title")}</span>
										</button>
									</th>
									<th class="music-col-time">{t("Time")}</th>
									<th class="music-col-artist">
										<button type="button" onclick={() => (sortMode = 'artist-asc')}>
											<span>{t("Artist")}</span>
										</button>
									</th>
									<th class="music-col-album">{t("Album")}</th>
									<th class="music-col-genre">{t("Genre")}</th>
									<th class="music-col-action"></th>
								</tr>
							</thead>
							<tbody>
								{#each filteredSongs as song (song.id)}
									<tr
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
										<td class="music-col-status">
											{#if song.id === activeId}
												<UiIcon name="Volume2" size={12} />
											{/if}
										</td>
										<td class="music-col-title">
											<span class="music-track-main">{song.title}</span>
										</td>
										<td class="music-col-time">{formatDuration(song.durationSec)}</td>
										<td class="music-col-artist">{song.artist}</td>
										<td class="music-col-album">{song.album || '—'}</td>
										<td class="music-col-genre">{song.genre || '—'}</td>
										<td class="music-col-action">
											<button
												type="button"
												class:is-fav={song.favorite}
												onclick={(e) => toggleFavorite(song.id, e)}
												aria-label="Favorite"
											>
												<UiIcon
													name="Heart"
													size={13}
													fill={song.favorite ? 'currentColor' : 'none'}
												/>
											</button>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
					{#if !filteredSongs.length}
						<div class="music-empty">
							<p>No songs found</p>
							<span>Try a different search or import your own music.</span>
						</div>
					{/if}
				</section>
			{/if}
		</main>
	</div>

	<div class="music-player-bar">
		<div class="music-player-left">
			<button
				type="button"
				class="music-mode"
				class:is-active={shuffle}
				onclick={() => (shuffle = !shuffle)}
				aria-label={t('Shuffle')}
				aria-pressed={shuffle}
			>
				<UiIcon name="Shuffle" size={14} />
			</button>
			<button type="button" onclick={playPrev} disabled={!songs.length} aria-label={t('Previous')}>
				<UiIcon name="SkipBack" size={16} />
			</button>
			<button
				type="button"
				class="music-play-btn-large"
				onclick={handlePlayPause}
				disabled={!songs.length}
				aria-label={isPlaying ? 'Pause' : 'Play'}
			>
				{#if isPlaying}
					<UiIcon name="Pause" size={16} />
				{:else}
					<UiIcon name="Play" size={16} />
				{/if}
			</button>
			<button type="button" onclick={playNext} disabled={!songs.length} aria-label={t('Next')}>
				<UiIcon name="SkipForward" size={16} />
			</button>
			<button
				type="button"
				class="music-mode"
				class:is-active={repeat !== 'none'}
				onclick={cycleRepeat}
				aria-label={t(`Repeat: ${repeat}`)}
				aria-pressed={repeat !== 'none'}
			>
				{#if repeat === 'one'}
					<UiIcon name="Repeat1" size={14} />
				{:else}
					<UiIcon name="Repeat" size={14} />
				{/if}
			</button>
		</div>

		<div class="music-player-center">
			{#if activeSong}
				<div
					class="music-player-art"
					class:music-player-art--perfect={activeSong.id === 1}
					style={artStyle(activeSong.hueA, activeSong.hueB)}
				>
					{#if coverFor(activeSong)}
						<img class="music-cover-image" src={coverFor(activeSong)} alt="" />
					{:else}
						<UiIcon name="Disc3" size={16} class={isPlaying ? 'music-spin' : ''} />
					{/if}
				</div>
				<div class="music-player-info">
					<span class="music-player-title">{activeSong.title}</span>
					<span class="music-player-artist">{activeSong.artist}</span>
				</div>
				<div class="music-player-menu-anchor">
					<button
						type="button"
						aria-label="More song options"
						aria-expanded={playerMenu}
						onclick={() => (playerMenu = !playerMenu)}
					>
						<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle
								cx="19"
								cy="12"
								r="2"
							/>
						</svg>
					</button>
					{#if playerMenu}
						<div class="music-popover music-player-menu" role="menu" aria-label={t('Song options')}>
							<button
								type="button"
								role="menuitem"
								onclick={() => {
									if (activeSong) toggleFavorite(activeSong.id);
									playerMenu = false;
								}}
							>
								<UiIcon name="Heart" size={14} />
								{activeSong.favorite ? t('Remove from Favorites') : t('Add to Favorites')}
							</button>
							<button
								type="button"
								role="menuitem"
								onclick={() => {
									rightPanel = 'queue';
									playerMenu = false;
								}}
							>
								<UiIcon name="ListMusic" size={14} /> {t("Playing Next")}
							</button>
						</div>
					{/if}
				</div>
			{:else}
				<div class="music-player-art" style="--art-a: #343434; --art-b: #202020">
					<UiIcon name="Disc3" size={16} />
				</div>
				<div class="music-player-info">
					<span class="music-player-title">No song playing</span>
					<span class="music-player-artist">Select a song to play</span>
				</div>
			{/if}
		</div>

		<div class="music-player-right">
			<div class="music-panel-buttons">
				<button
					type="button"
					class:is-active={rightPanel === 'lyrics'}
					onclick={() => (rightPanel = rightPanel === 'lyrics' ? 'none' : 'lyrics')}
					aria-label={t('Lyrics')}
					aria-pressed={rightPanel === 'lyrics'}
				>
					<UiIcon name="MicVocal" size={16} />
				</button>
				<button
					type="button"
					class:is-active={rightPanel === 'queue'}
					onclick={() => (rightPanel = rightPanel === 'queue' ? 'none' : 'queue')}
					aria-label={t('Playing Next')}
					aria-pressed={rightPanel === 'queue'}
				>
					<UiIcon name="ListMusic" size={16} />
				</button>
			</div>

			<div class="music-volume">
				<button
					type="button"
					onclick={() => (isMuted = !isMuted)}
					aria-label={isMuted ? 'Unmute' : 'Mute'}
				>
					{#if isMuted || volume === 0}
						<UiIcon name="VolumeX" size={16} />
					{:else}
						<UiIcon name="Volume2" size={16} />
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
					style={`--vol: ${(isMuted ? 0 : volume) * 100}%`}
					class="music-volume-range"
					aria-label={t('Volume')}
				/>
			</div>
		</div>

		<div class="music-player-progress">
			<ProgressBar
				audioEl={activeSong?.src ? audioEl : null}
				duration={effectiveDuration}
				externalElapsed={activeSong?.src ? undefined : synthElapsed}
				onSeekExternal={handleSeek}
			/>
		</div>
	</div>

	{#if audioNotice}
		<div class="music-audio-notice" role="status">
			<span>Audio is unavailable for this track.</span>
			<button
				type="button"
				onclick={() => {
					audioNotice = false;
					fileInput?.click();
				}}
			>
				{t('Import audio files')}
			</button>
			<button type="button" aria-label={t('Dismiss')} onclick={() => (audioNotice = false)}>
				<UiIcon name="X" size={13} />
			</button>
		</div>
	{/if}

	{#if rightPanel !== 'none'}
		<aside class="music-drawer" aria-label={rightPanel === 'lyrics' ? 'Lyrics' : 'Playing Next'}>
			<div class="music-drawer-head">
				<h3>{rightPanel === 'lyrics' ? t('Lyrics') : t('Playing Next')}</h3>
				<button
					type="button"
					class="music-drawer-close"
					onclick={() => (rightPanel = 'none')}
					aria-label={t('Close panel')}
				>
					<UiIcon name="X" size={13} />
				</button>
			</div>
			<div class="music-drawer-scroll">
				{#if rightPanel === 'lyrics'}
					<div class="music-lyrics">
						{#if activeSong?.lyrics?.length}
							{#each activeSong.lyrics as line, idx (idx)}
								<p class="music-lyric-line" aria-current={idx === activeLyricIndex && isPlaying}>
									{line}
								</p>
							{/each}
						{:else}
							<p class="music-lyric-line">No lyrics available for this track.</p>
						{/if}
					</div>
				{:else}
					<table class="music-queue">
						<tbody>
							{#each queue as item (item.id)}
								<tr
									class:is-active={item.id === activeId}
									role="button"
									tabindex="0"
									onclick={() => handleRowClick(item.id)}
									onkeydown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											handleRowClick(item.id);
										}
									}}
								>
									<td>
										<div class="music-art" style={artStyle(item.hueA, item.hueB)}>
											<UiIcon name="Disc3" size={16} />
										</div>
									</td>
									<td>
										<strong>{item.title}</strong>
										<span>{item.artist}</span>
									</td>
									<td class="music-queue-time">{formatDuration(item.durationSec)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				{/if}
			</div>
		</aside>
	{/if}
</div>

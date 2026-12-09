<script module lang="ts">
  type Engine = 'DuckDuckGo' | 'Google' | 'Bing';

  const ENGINES: Engine[] = ['DuckDuckGo', 'Google', 'Bing'];
  const ENGINE_SEARCH: Record<Engine, string> = {
    DuckDuckGo: 'https://duckduckgo.com/?q=',
    Google: 'https://www.google.com/search?q=',
    Bing: 'https://www.bing.com/search?q='
  };
  const FAVORITES: {
    title: string;
    icon: 'apple' | 'duckduckgo' | 'svelte' | 'github' | 'hackintosh' | 'games' | 'cats' | 'macweb';
    bg: string;
    url: string;
  }[] = [
    {
      title: 'macweb.dev',
      icon: 'macweb',
      bg: 'linear-gradient(135deg, #0a84ff, #5e5ce6)',
      url: 'about'
    },
    { title: 'Apple', icon: 'apple', bg: '#ffffff', url: 'apple.com/macos' },
    { title: 'Svelte 5', icon: 'svelte', bg: '#ff3e00', url: 'svelte.dev' },
    {
      title: 'GitHub',
      icon: 'github',
      bg: '#24292f',
      url: 'github.com/gaminghackintosh/macweb.dev'
    },
    {
      title: 'Hackintosh',
      icon: 'hackintosh',
      bg: 'linear-gradient(135deg, #1c1c1e, #3a3a3c)',
      url: 'hackintosh'
    },
    {
      title: 'DuckDuckGo',
      icon: 'duckduckgo',
      bg: '#de5833',
      url: 'duckduckgo.com/?q=macos+tahoe'
    },
    {
      title: 'Memory Game',
      icon: 'games',
      bg: 'linear-gradient(135deg, #30d158, #007aff)',
      url: 'games'
    },
    {
      title: 'Cat Lounge',
      icon: 'cats',
      bg: 'linear-gradient(135deg, #ff9f0a, #ff375f)',
      url: 'cats'
    }
  ];

  const FROM_IPHONE: { title: string; url: string; color: string; mark: string }[] = [
    {
      title: 'macOS Tahoe 26 — Design & Glass',
      url: 'apple.com/macos',
      color: '#0a84ff',
      mark: ''
    },
    {
      title: 'OpenCore Install Guide — Dortania',
      url: 'dortania.github.io',
      color: '#2c3e50',
      mark: 'OC'
    },
    { title: 'Svelte 5 Runes — Deep Dive', url: 'svelte.dev/docs', color: '#ff3e00', mark: 'S5' },
    {
      title: 'gaminghackintosh/macweb.dev',
      url: 'github.com/gaminghackintosh/macweb.dev',
      color: '#24292f',
      mark: 'GH'
    },
    {
      title: 'Apple Human Interface Guidelines',
      url: 'developer.apple.com/design',
      color: '#5e5ce6',
      mark: 'HIG'
    },
    {
      title: 'Shadertoy — Liquid Glass Refraction',
      url: 'shadertoy.com',
      color: '#e8567a',
      mark: 'GL'
    },
    { title: 'Wake up, Neo... (Matrix)', url: 'matrix', color: '#16a34a', mark: '01' },
    {
      title: 'EveryMac — Mac mini M4 Pro Specs',
      url: 'everymac.com',
      color: '#475569',
      mark: 'M4'
    },
    {
      title: 'Hacker News — macOS Rebuilt in Web',
      url: 'news.ycombinator.com',
      color: '#ff6600',
      mark: 'Y'
    },
    { title: 'Can I Use — CSS backdrop-filter', url: 'caniuse.com', color: '#b45309', mark: 'CSS' },
    { title: 'The Answer to Everything', url: 'answer', color: '#7c3aed', mark: '42' },
    { title: 'Surprise Me — Random Local Page', url: 'surprise', color: '#0891b2', mark: '✦' }
  ];
  const LOCAL_COMMANDS = [
    'about',
    'hackintosh',
    'cats',
    'surprise',
    'games',
    'secret',
    'answer',
    'matrix',
    'konami',
    'hello',
    'sudo',
    'dance',
    'time',
    'dice',
    '404',
    'view-source'
  ];
  const EGG_COMMANDS = new Set([
    'secret',
    'answer',
    'matrix',
    'konami',
    'hello',
    'sudo',
    'dance',
    'time',
    'dice',
    '404',
    'view-source'
  ]);
  const EGG_TITLES: Record<string, string> = {
    secret: 'Secret Commands',
    answer: 'The Answer',
    matrix: 'Matrix',
    konami: 'Konami Code',
    hello: 'Hello',
    sudo: 'Sudo',
    dance: 'Dance',
    time: 'Local Time',
    dice: 'Dice',
    '404': 'Page Not Found',
    'view-source': 'View Source'
  };
  const KONAMI = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a'
  ];
</script>

<script lang="ts">
  import { base } from '$app/paths';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import safariSites from './safari-sites.json';
  import { onDestroy } from 'svelte';
  import { useWindowContext } from '$lib/context/window';
  import LocalPages from './Local_Pages/LocalPages.svelte';
  import SurprisePage from './Local_Pages/SurprisePage.svelte';
  import MemoryGame from './Local_Pages/MemoryGame.svelte';
  import SearchResults from './Local_Pages/SearchResults.svelte';
  import EggPage from './Local_Pages/EggPage.svelte';
  import ExternalPage from './Local_Pages/ExternalPage.svelte';
  import {
    SAFARI_WALLPAPERS,
    DEFAULT_SAFARI_WALLPAPER,
    resolveSafariWallpaper
  } from '$lib/wallpapers/safari-wallpapers';

  interface Props {
    onClose?: () => void;
    onMinimize?: () => void;
    onZoom?: () => void;
  }

  type ViewKind = 'start' | 'local' | 'search' | 'external' | 'egg';

  interface Entry {
    kind: ViewKind;
    value: string;
    title: string;
    address: string;
    allowed?: boolean;
    embed?: boolean;
    siteLabel?: string;
    siteDescription?: string;
  }

  interface Tab {
    id: number;
    entries: Entry[];
    index: number;
  }

  interface SavedItem {
    title: string;
    address: string;
  }

  interface Suggestion {
    label: string;
    sub: string;
    action: string;
    kind: 'search' | 'local' | 'url' | 'history';
  }

  let { onClose, onMinimize, onZoom }: Props = $props();

  const ctx = useWindowContext();
  const closeWindow = () => (onClose ?? ctx.onClose)();
  const minimizeWindow = () => (onMinimize ?? ctx.onMinimize)();
  const zoomWindow = () => (onZoom ?? ctx.onZoom)();

  function readSaved(key: string): SavedItem[] {
    try {
      if (typeof localStorage === 'undefined') return [];
      const parsed = JSON.parse(localStorage.getItem(key) ?? '[]');
      return Array.isArray(parsed) ? parsed.filter((item) => item?.address) : [];
    } catch {
      return [];
    }
  }

  function readEngine(): Engine {
    try {
      const saved = localStorage.getItem('safari_engine');
      return ENGINES.includes(saved as Engine) ? (saved as Engine) : 'DuckDuckGo';
    } catch {
      return 'DuckDuckGo';
    }
  }

  function readWallpaperId(): string {
    try {
      const saved = localStorage.getItem('safari_wallpaper');
      return SAFARI_WALLPAPERS.some((item) => item.id === saved)
        ? saved!
        : DEFAULT_SAFARI_WALLPAPER;
    } catch {
      return DEFAULT_SAFARI_WALLPAPER;
    }
  }

  function readFlag(key: string): boolean {
    try {
      return localStorage.getItem(key) === '1';
    } catch {
      return false;
    }
  }

  function saveSaved(key: string, items: SavedItem[]) {
    try {
      localStorage.setItem(key, JSON.stringify(items.slice(0, 40)));
    } catch {}
  }

  function makeTab(): Tab {
    return {
      id: Date.now() + Math.floor(Math.random() * 1000),
      entries: [{ kind: 'start', value: '', title: 'Start Page', address: '' }],
      index: 0
    };
  }

  const initialTab = makeTab();
  let tabs = $state<Tab[]>([initialTab]);
  let activeTabId = $state(initialTab.id);
  let addressDraft = $state('');
  let addressInput = $state<HTMLInputElement>();
  let addressFocused = $state(false);
  let suggestionIndex = $state(0);
  let isLoading = $state(false);
  let sidebarOpen = $state(false);
  let showEngines = $state(false);
  let showBookmarks = $state(false);
  let showHistory = $state(false);
  let showShare = $state(false);
  let showOverview = $state(false);
  let hoverUrl = $state<string | null>(null);
  let engine = $state<Engine>(readEngine());
  // Start-page background: id in localStorage, URL resolved lazily.
  let wallpaperId = $state(readWallpaperId());
  let wallpaperUrl = $state('');
  let showWallpapers = $state(false);
  let swatchUrls = $state<Record<string, string>>({});
  let promoDismissed = $state(readFlag('safari_promo_dismissed'));
  let konamiBuffer: string[] = [];
  let bookmarks = $state<SavedItem[]>(readSaved('safari_bookmarks'));
  let readingList = $state<SavedItem[]>(readSaved('safari_reading_list'));
  let history = $state<SavedItem[]>(readSaved('safari_history'));
  let reloadTimer: ReturnType<typeof setTimeout> | null = null;
  const suggestionCache = new Map<string, { source: SavedItem[]; value: Suggestion[] }>();

  const activeTab = $derived(tabs.find((tab) => tab.id === activeTabId) ?? tabs[0]);
  const current = $derived(activeTab.entries[activeTab.index]);
  const canGoBack = $derived(activeTab.index > 0);
  const canGoForward = $derived(activeTab.index < activeTab.entries.length - 1);
  const isBookmarked = $derived(bookmarks.some((item) => item.address === current?.address));
  const suggestions = $derived(getSuggestions(addressDraft));
  const ddgUrl = $derived(
    `https://duckduckgo.com/?q=${encodeURIComponent(current?.kind === 'search' ? current.value : '')}`
  );

  $effect(() => {
    const id = wallpaperId;
    resolveSafariWallpaper(id).then((url) => (wallpaperUrl = url));
  });

  async function toggleWallpapers() {
    showWallpapers = !showWallpapers;
    if (!showWallpapers || Object.keys(swatchUrls).length) return;
    const entries = await Promise.all(
      SAFARI_WALLPAPERS.map(
        async (item) => [item.id, await resolveSafariWallpaper(item.id)] as const
      )
    );
    swatchUrls = Object.fromEntries(entries);
  }

  function chooseWallpaper(id: string) {
    wallpaperId = id;
    try {
      localStorage.setItem('safari_wallpaper', id);
    } catch {}
    showWallpapers = false;
  }

  function dismissPromo() {
    promoDismissed = true;
    try {
      localStorage.setItem('safari_promo_dismissed', '1');
    } catch {}
  }

  function hostOf(url: string) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  function isWebAddress(value: string) {
    return /^(https?:\/\/|[\w-]+(\.[\w-]+)+(:\d+)?(\/|$))/i.test(value);
  }

  function searchFromAddress(value: string) {
    if (!isWebAddress(value)) return null;
    try {
      const url = new URL(!value.startsWith('http') ? `https://${value}` : value);
      const host = url.hostname.toLowerCase();
      if (
        ['duckduckgo.com', 'www.google.com', 'www.bing.com'].some((item) => host.includes(item))
      ) {
        return url.searchParams.get('q') ?? url.searchParams.get('text');
      }
    } catch {}
    return null;
  }

  function buildSuggestions(value: string): Suggestion[] {
    const term = value.trim();
    if (!term) {
      return history.slice(0, 5).map((item) => ({
        label: item.title,
        sub: item.address,
        action: item.address,
        kind: 'history' as const
      }));
    }

    const query = searchFromAddress(term) ?? term;
    const items: Suggestion[] = [
      {
        label: `Search DuckDuckGo for “${query}”`,
        sub: 'Web search',
        action: query,
        kind: 'search'
      }
    ];
    for (const command of LOCAL_COMMANDS) {
      if (command.startsWith(term.toLowerCase())) {
        items.push({ label: command, sub: 'Open local page', action: command, kind: 'local' });
      }
    }
    if (isWebAddress(term)) {
      items.push({ label: `Go to ${term}`, sub: 'Website', action: term, kind: 'url' });
    }
    return items.slice(0, 7);
  }

  function getSuggestions(value: string): Suggestion[] {
    const key = value.trim();
    const cached = suggestionCache.get(key);
    if (cached && cached.source === history) return cached.value;
    const items = buildSuggestions(value);
    if (suggestionCache.size > 50) suggestionCache.clear();
    suggestionCache.set(key, { source: history, value: items });
    return items;
  }

  function startLoading() {
    isLoading = true;
    if (reloadTimer) clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => {
      isLoading = false;
      reloadTimer = null;
    }, 700);
  }

  function remember(entry: Entry) {
    if (entry.kind === 'start') return;
    const next = [
      { title: entry.title, address: entry.address },
      ...history.filter((item) => item.address !== entry.address)
    ];
    history = next.slice(0, 40);
    saveSaved('safari_history', history);
  }

  function pushEntry(entry: Entry) {
    const tab = activeTab;
    const entries = [...tab.entries.slice(0, tab.index + 1), entry];
    tab.entries = entries;
    tab.index = entries.length - 1;
    addressDraft = entry.address;
    addressFocused = false;
    suggestionIndex = 0;
    showEngines = false;
    showBookmarks = false;
    showHistory = false;
    showShare = false;
    showOverview = false;
    remember(entry);
    startLoading();
  }

  function getLocalErrorUrl() {
    const origin = typeof window === 'undefined' ? 'http://127.0.0.1:5173' : window.location.origin;
    return `${origin}${base}/404`;
  }

  function isLocalErrorAddress(value: string) {
    try {
      const parsed = new URL(value, getLocalErrorUrl());
      const localHost =
        typeof window === 'undefined'
          ? ['127.0.0.1', 'localhost']
          : [window.location.hostname, '127.0.0.1', 'localhost'];
      return localHost.includes(parsed.hostname) && parsed.pathname.endsWith('/404');
    } catch {
      return false;
    }
  }

  function openFullErrorPage() {
    if (typeof window !== 'undefined') window.location.assign(getLocalErrorUrl());
  }

  function approvedSiteForUrl(url: string) {
    try {
      const parsed = new URL(url);
      if (['127.0.0.1', 'localhost'].includes(parsed.hostname)) {
        return {
          host: parsed.hostname,
          label: 'Local macweb',
          description: 'Local development page'
        };
      }
      return safariSites.find(
        ({ host }) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
      );
    } catch {
      return undefined;
    }
  }

  function navigate(raw: string) {
    const rawValue = raw.trim();
    const value = rawValue.replace(/^macweb:\/\//i, '');
    if (!value) {
      pushEntry({ kind: 'start', value: '', title: 'Start Page', address: '' });
      return;
    }

    if (value.toLowerCase() === '404' || isLocalErrorAddress(rawValue)) {
      openFullErrorPage();
      return;
    }

    const searchQuery = searchFromAddress(value);
    const command = value.toLowerCase();
    let entry: Entry;

    if (searchQuery) {
      entry = {
        kind: 'search',
        value: searchQuery,
        title: `${searchQuery} — Search`,
        address: `${ENGINE_SEARCH.DuckDuckGo}${encodeURIComponent(searchQuery)}`
      };
    } else if (isWebAddress(value)) {
      const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
      const approvedSite = approvedSiteForUrl(url);
      entry = {
        kind: 'external',
        value: url,
        title: hostOf(url),
        address: url,
        allowed: Boolean(approvedSite),
        embed: approvedSite?.embed !== false,
        siteLabel: approvedSite?.label,
        siteDescription: approvedSite?.description
      };
    } else if (LOCAL_COMMANDS.includes(command)) {
      entry = {
        kind: EGG_COMMANDS.has(command) ? 'egg' : 'local',
        value: command,
        title: EGG_TITLES[command] ?? command.charAt(0).toUpperCase() + command.slice(1),
        address: `macweb://${command}`
      };
    } else {
      entry = {
        kind: 'search',
        value,
        title: `${value} — Search`,
        address: `${ENGINE_SEARCH[engine]}${encodeURIComponent(value)}`
      };
    }

    pushEntry(entry);
  }

  function goBack() {
    if (!canGoBack) return;
    activeTab.index -= 1;
    addressDraft = current.address;
    startLoading();
  }

  function goForward() {
    if (!canGoForward) return;
    activeTab.index += 1;
    addressDraft = current.address;
    startLoading();
  }

  function addTab() {
    const tab = makeTab();
    tabs = [...tabs, tab];
    activeTabId = tab.id;
    addressDraft = '';
    addressFocused = false;
  }

  function closeTab(id: number, event?: MouseEvent) {
    event?.stopPropagation();
    if (tabs.length === 1) {
      closeWindow();
      return;
    }
    const remaining = tabs.filter((tab) => tab.id !== id);
    tabs = remaining;
    if (activeTabId === id) activeTabId = remaining[Math.max(0, remaining.length - 1)].id;
    addressFocused = false;
  }

  function selectTab(id: number) {
    activeTabId = id;
    addressFocused = false;
    showOverview = false;
  }

  function toggleBookmark() {
    if (!current || current.kind === 'start') return;
    bookmarks = bookmarks.some((item) => item.address === current.address)
      ? bookmarks.filter((item) => item.address !== current.address)
      : [...bookmarks, { title: current.title, address: current.address }];
    saveSaved('safari_bookmarks', bookmarks);
  }

  function addToReadingList() {
    if (!current || current.kind === 'start') return;
    readingList = readingList.some((item) => item.address === current.address)
      ? readingList
      : [{ title: current.title, address: current.address }, ...readingList];
    saveSaved('safari_reading_list', readingList);
    showShare = false;
  }

  function clearHistory() {
    history = [];
    suggestionCache.clear();
    saveSaved('safari_history', history);
    showHistory = false;
  }

  function openExternal(url?: string) {
    const target = url ?? (current.kind === 'external' ? current.value : ddgUrl);
    if (current.kind === 'external' && !current.allowed) return;
    window.open(target, '_blank', 'noopener,noreferrer');
    showShare = false;
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(current.address || ddgUrl);
    } catch {}
    showShare = false;
  }

  function handleAddressKey(event: KeyboardEvent) {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    konamiBuffer = [...konamiBuffer, key].slice(-KONAMI.length);
    if (
      konamiBuffer.length === KONAMI.length &&
      konamiBuffer.every((item, i) => item === KONAMI[i])
    ) {
      konamiBuffer = [];
      event.preventDefault();
      navigate('konami');
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const picked = suggestions[suggestionIndex];
      navigate(picked && addressFocused && suggestionIndex > 0 ? picked.action : addressDraft);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      suggestionIndex = Math.min(suggestionIndex + 1, suggestions.length - 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      suggestionIndex = Math.max(suggestionIndex - 1, 0);
    } else if (event.key === 'Escape') {
      addressFocused = false;
      addressInput?.blur();
    }
  }

  function handleShellKey(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey)) return;
    const key = event.key.toLowerCase();
    if (key === 'l') {
      event.preventDefault();
      addressInput?.focus();
      addressInput?.select();
    } else if (key === 't') {
      event.preventDefault();
      addTab();
    } else if (key === 'w') {
      event.preventDefault();
      closeTab(activeTabId);
    } else if (event.altKey && event.key === 'ArrowLeft') {
      event.preventDefault();
      goBack();
    } else if (event.altKey && event.key === 'ArrowRight') {
      event.preventDefault();
      goForward();
    }
  }

  function handleToolbarMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (
      !target?.closest(
        'button, input, a, .sf__address, .sf__popover, .sf__suggestions, .sf__sidebar, .sf__tab'
      )
    ) {
      ctx.onTitleMouseDown(event);
    }
  }

  $effect(() => {
    const entry = current;
    if (!addressFocused && entry) addressDraft = entry.address;
  });

  onDestroy(() => {
    if (reloadTimer) clearTimeout(reloadTimer);
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  class="sf"
  class:sf--wallpaper={!!wallpaperUrl}
  role="application"
  aria-label="Safari browser"
  onkeydown={handleShellKey}
>
  <div
    class="sf__bg"
    style:background-image={wallpaperUrl ? `url("${wallpaperUrl}")` : undefined}
  ></div>
  <div class="sf__bg-overlay"></div>

  <div
    class="sf__toolbar"
    role="toolbar"
    aria-label="Safari toolbar"
    tabindex="-1"
    onmousedown={handleToolbarMouseDown}
  >
    <div class="sf__tl-group">
      <button class="sf__tl sf__tl--close" onclick={closeWindow} title="Close"></button>
      <button class="sf__tl sf__tl--minimize" onclick={minimizeWindow} title="Minimize"></button>
      <button class="sf__tl sf__tl--zoom" onclick={zoomWindow} title="Zoom"></button>
    </div>
    <button
      class="sf__icon-btn"
      onclick={() => (sidebarOpen = !sidebarOpen)}
      title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
    >
      {#if sidebarOpen}<UiIcon name="PanelLeftClose" size={16} />{:else}<UiIcon
          name="PanelLeft"
          size={16}
        />{/if}
    </button>

    <div class="sf__nav-buttons">
      <button class="sf__nav-btn" onclick={goBack} disabled={!canGoBack} title="Back">
        <UiIcon name="ArrowLeft" size={14} />
      </button>
      <button class="sf__nav-btn" onclick={goForward} disabled={!canGoForward} title="Forward">
        <UiIcon name="ArrowRight" size={14} />
      </button>
    </div>

    <div class="sf__address-wrap">
      <div class="sf__address">
        <button
          class="sf__engine-pill"
          onclick={() => (showEngines = !showEngines)}
          title="Search Engine"
        >
          <span class="sf__engine-mark">D</span>
          <span class="sf__engine-name">{engine}</span>
          <UiIcon name="ChevronDown" size={10} />
        </button>
        <span class="sf__address-divider"></span>
        {#if current?.kind === 'external'}
          <UiIcon name="Lock" size={12} class="sf__address-icon" />
        {:else if current?.kind === 'search'}
          <UiIcon name="Search" size={12} class="sf__address-icon" />
        {:else}
          <UiIcon name="Compass" size={12} class="sf__address-icon" />
        {/if}
        <input
          bind:this={addressInput}
          class="sf__address-input"
          placeholder="Search or enter website name"
          value={addressDraft}
          oninput={(event) => {
            addressDraft = event.currentTarget.value;
            suggestionIndex = 0;
          }}
          onkeydown={handleAddressKey}
          onfocus={(event) => {
            addressFocused = true;
            event.currentTarget.select();
          }}
          onblur={() => {
            addressFocused = false;
            showEngines = false;
          }}
          spellcheck={false}
          aria-label="Address and search bar"
        />
        <button
          class="sf__refresh-btn"
          onclick={() => (isLoading ? (isLoading = false) : startLoading())}
          title="Reload"
        >
          <UiIcon name="RotateCw" size={12} class={isLoading ? 'sf--spin' : ''} />
        </button>
      </div>

      {#if showEngines}
        <div class="sf__popover sf__engines">
          <div class="sf__popover-title">Search Engine</div>
          {#each ENGINES as item (item)}
            <button
              class="sf__popover-item"
              onclick={() => {
                engine = item;
                localStorage.setItem('safari_engine', item);
                showEngines = false;
              }}
            >
              <span class="sf__engine-mark">{item.charAt(0)}</span>
              <span>{item}</span>
              {#if item === engine}<span class="sf__popover-check">✓</span>{/if}
            </button>
          {/each}
          <p class="sf__popover-note">
            DuckDuckGo is the default. Results are shown privately in-browser.
          </p>
        </div>
      {/if}

      {#if addressFocused && suggestions.length}
        <div class="sf__suggestions">
          {#each suggestions as suggestion, i (suggestion.label + i)}
            <button
              class={`sf__suggestion ${i === suggestionIndex ? 'selected' : ''}`}
              onmousedown={(event) => event.preventDefault()}
              onclick={() => navigate(suggestion.action)}
            >
              <span class="sf__suggestion-icon">
                {#if suggestion.kind === 'search'}🔍{:else if suggestion.kind === 'local'}✨{:else if suggestion.kind === 'history'}🕘{:else}🌐{/if}
              </span>
              <span class="sf__suggestion-copy">
                <strong>{suggestion.label}</strong>
                <small>{suggestion.sub}</small>
              </span>
            </button>
          {/each}
        </div>
      {/if}
    </div>

    <div class="sf__toolbar-right">
      <button class="sf__icon-btn" onclick={() => (showShare = !showShare)} title="Share">
        <UiIcon name="Share2" size={15} />
      </button>
      <button
        class={`sf__icon-btn ${isBookmarked ? 'sf__icon-btn--active' : ''}`}
        onclick={toggleBookmark}
        title={isBookmarked ? 'Remove Bookmark' : 'Add Bookmark'}
      >
        <UiIcon name="Bookmark" size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
      </button>
      <button
        class="sf__icon-btn"
        onclick={() => (showBookmarks = !showBookmarks)}
        title="Bookmarks"
      >
        <UiIcon name="SlidersHorizontal" size={15} />
      </button>
      <button
        class="sf__icon-btn"
        onclick={() => {
          showHistory = !showHistory;
          showBookmarks = false;
          showShare = false;
        }}
        title="History"
      >
        <UiIcon name="Clock" size={15} />
        {#if history.length}<span class="sf__tabs-count">
            {history.length > 9 ? '9+' : history.length}
          </span>{/if}
      </button>
      <button
        class="sf__icon-btn sf__tabs-btn"
        onclick={() => (showOverview = !showOverview)}
        title="Show All Tabs"
      >
        <UiIcon name="LayoutGrid" size={14} />
        {#if tabs.length > 1}<span class="sf__tabs-count">{tabs.length}</span>{/if}
      </button>
      <button class="sf__icon-btn sf__add-tab-btn" onclick={addTab} title="New Tab (⌘T)">
        <UiIcon name="Plus" size={16} />
      </button>
    </div>

    {#if showShare}
      <div class="sf__popover sf__share">
        <div class="sf__popover-title">Share</div>
        <button class="sf__popover-item" onclick={copyLink}>
          <UiIcon name="Copy" size={14} /> Copy Link
        </button>
        <button class="sf__popover-item" onclick={() => openExternal()}>
          <UiIcon name="ExternalLink" size={14} /> Open in New Tab
        </button>
        <button class="sf__popover-item" onclick={addToReadingList}>
          <UiIcon name="Bookmark" size={14} /> Add to Reading List
        </button>
      </div>
    {/if}

    {#if showBookmarks}
      <div class="sf__popover sf__bookmarks">
        <div class="sf__popover-title">Bookmarks</div>
        {#if bookmarks.length}
          {#each bookmarks as item, i (item.address + i)}
            <button class="sf__popover-item" onclick={() => navigate(item.address)}>
              <UiIcon name="Bookmark" size={13} />
              <span class="sf__popover-label">{item.title}</span>
              <span
                class="sf__popover-remove"
                role="button"
                tabindex="0"
                onclick={(event) => {
                  event.stopPropagation();
                  bookmarks = bookmarks.filter((_, index) => index !== i);
                  saveSaved('safari_bookmarks', bookmarks);
                }}
                onkeydown={(event) => {
                  if (event.key === 'Enter') event.stopPropagation();
                }}
              >
                ×
              </span>
            </button>
          {/each}
        {:else}
          <p class="sf__popover-note">No bookmarks yet. Use the ribbon icon to add this page.</p>
        {/if}
      </div>
    {/if}

    {#if showHistory}
      <div class="sf__popover sf__history">
        <div class="sf__popover-title">History</div>
        {#if history.length}
          {#each history.slice(0, 8) as item (item.address)}
            <button class="sf__popover-item" onclick={() => navigate(item.address)}>
              <UiIcon name="Clock" size={13} />
              <span class="sf__popover-label">
                <strong>{item.title}</strong>
                <small>{item.address}</small>
              </span>
            </button>
          {/each}
          <button class="sf__popover-item sf__popover-item--danger" onclick={clearHistory}>
            <UiIcon name="Trash2" size={13} /> Clear History
          </button>
        {:else}
          <p class="sf__popover-note">No history yet.</p>
        {/if}
      </div>
    {/if}
  </div>

  {#if tabs.length > 1}
    <div
      class="sf__tabstrip"
      role="tablist"
      aria-label="Open tabs"
      tabindex="-1"
      onmousedown={handleToolbarMouseDown}
    >
      <div class="sf__tabs">
        {#each tabs as tab (tab.id)}
          <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
          <div
            class={`sf__tab ${tab.id === activeTabId ? 'active' : ''}`}
            onclick={() => selectTab(tab.id)}
            role="tab"
            tabindex="0"
            title={tab.entries[tab.index]?.title}
          >
            <span class="sf__tab-favicon">
              {#if tab.entries[tab.index]?.kind === 'search'}🔍{:else if tab.entries[tab.index]?.kind === 'start'}🧭{:else if tab.entries[tab.index]?.kind === 'egg'}🥚{:else}🌐{/if}
            </span>
            <span class="sf__tab-title">{tab.entries[tab.index]?.title}</span>
            <button
              class="sf__tab-close"
              onclick={(event) => closeTab(tab.id, event)}
              title="Close Tab"
            >
              <UiIcon name="X" size={11} />
            </button>
          </div>
        {/each}
      </div>
    </div>
  {/if}

  {#if isLoading}<div class="sf__progress"><span></span></div>{/if}

  <div class="sf__main">
    {#if sidebarOpen}
      <aside class="sf__sidebar">
        <div class="sf__side-section">
          <h4><UiIcon name="Sparkles" size={12} /> Favorites</h4>
          {#each FAVORITES as fav (fav.title)}
            <button onclick={() => navigate(fav.url)}>
              <span class="sf__side-dot sf__side-dot--fav"></span>{fav.title}
            </button>
          {/each}
        </div>
        <div class="sf__side-section">
          <h4><UiIcon name="Bookmark" size={12} /> Bookmarks</h4>
          {#each bookmarks as item (item.address)}
            <button onclick={() => navigate(item.address)}>
              <span class="sf__side-dot"></span>{item.title}
            </button>
          {/each}
          {#if !bookmarks.length}<p class="sf__side-empty">Nothing saved</p>{/if}
        </div>
        <div class="sf__side-section">
          <h4><UiIcon name="Bookmark" size={12} /> Reading List</h4>
          {#each readingList as item (item.address)}
            <button onclick={() => navigate(item.address)}>
              <span class="sf__side-dot sf__side-dot--read"></span>{item.title}
            </button>
          {/each}
          {#if !readingList.length}<p class="sf__side-empty">Nothing saved</p>{/if}
        </div>
        <div class="sf__side-section">
          <h4><UiIcon name="Clock" size={12} /> History</h4>
          {#each history.slice(0, 6) as item (item.address)}
            <button onclick={() => navigate(item.address)}>
              <span class="sf__side-dot sf__side-dot--history"></span>{item.title}
            </button>
          {/each}
          {#if !history.length}<p class="sf__side-empty">No history yet</p>{/if}
        </div>
      </aside>
    {/if}

    <div class="sf__body">
      {#if current?.kind === 'start'}
        <div class="sf__start">
          <div class="sf__start-inner">
            {#if !promoDismissed}
              <section class="sf__promo">
                <button class="sf__promo-close" onclick={dismissPromo} title="Hide">
                  <UiIcon name="X" size={11} />
                </button>
                <div class="sf__promo-chrome">
                  <span></span><span></span><span></span><code>macweb://start</code>
                </div>
                <div class="sf__promo-art" aria-hidden="true">
                  <span class="sf__promo-compass"><UiIcon name="Compass" size={32} /></span>
                  <span class="sf__promo-chip sf__promo-chip--one">%</span>
                  <span class="sf__promo-chip sf__promo-chip--two">✦</span>
                  <span class="sf__promo-chip sf__promo-chip--three">⌘</span>
                </div>
                <div class="sf__promo-copy">
                  <h2>Extensions</h2>
                  <p>
                    Supercharge your browsing with extensions that find deals, block ads, and do so
                    much more.
                  </p>
                  <button
                    class="sf__promo-link"
                    onclick={() => navigate('safari.apple.com/extensions')}
                  >
                    Browse Extensions <UiIcon name="ArrowRight" size={12} />
                  </button>
                </div>
              </section>
            {/if}

            <section class="sf__section">
              <h3 class="sf__section-title">Favorites</h3>
              <div class="sf__favs">
                {#each FAVORITES as fav (fav.title)}
                  <button class="sf__fav" onclick={() => navigate(fav.url)}>
                    <span class="sf__fav-icon" style={`background: ${fav.bg}`}>
                      {#if fav.icon === 'apple'}
                        <svg viewBox="0 0 60 60" width="30" height="30" fill="#1d1d1f">
                          <path
                            d="M42.56 46.5c-1.93 2.87-3.97 5.67-7.05 5.73-3.1.07-4.1-1.84-7.61-1.84-3.55 0-4.63 1.79-7.57 1.91-3.03.11-5.33-3.06-7.27-5.87C9.83 39.37 6.86 28.84 10.87 21.7c2.01-3.52 5.63-5.74 9.54-5.81 2.97-.05 5.78 2.01 7.62 2.01 1.8 0 5.23-2.48 8.82-2.1 1.5.06 5.71.6 8.42 4.58-.2.14-5.02 2.97-4.97 8.83.06 6.99 6.14 9.32 6.2 9.35-.06.16-.98 3.34-3.2 6.54M30.15 8.1c1.7-1.92 4.49-3.38 6.81-3.47.3 2.7-.78 5.44-2.4 7.38-1.6 1.97-4.24 3.5-6.83 3.29-.35-2.65.96-5.43 2.42-7.2"
                          />
                        </svg>
                      {:else if fav.icon === 'duckduckgo'}
                        <svg viewBox="0 0 60 60" width="30" height="30">
                          <text
                            x="7"
                            y="45"
                            font-family="system-ui,sans-serif"
                            font-size="42"
                            font-weight="800"
                            fill="#fff"
                          >
                            D
                          </text>
                        </svg>
                      {:else if fav.icon === 'github'}
                        <svg viewBox="0 0 60 60" width="30" height="30">
                          <text
                            x="8"
                            y="43"
                            font-family="system-ui,sans-serif"
                            font-size="34"
                            font-weight="800"
                            fill="#fff"
                          >
                            GH
                          </text>
                        </svg>
                      {:else}
                        <svg viewBox="0 0 60 60" width="30" height="30">
                          <text
                            x="6"
                            y="46"
                            font-family="Product Sans,sans-serif"
                            font-size="46"
                            font-weight="700"
                            fill="#4285f4"
                          >
                            G
                          </text>
                          <circle cx="44" cy="35" r="4" fill="#34a853" />
                          <circle cx="44" cy="22" r="4" fill="#ea4335" />
                          <circle cx="33" cy="16" r="4" fill="#fbbc05" />
                        </svg>
                      {/if}
                    </span>
                    <span class="sf__fav-label">{fav.title}</span>
                  </button>
                {/each}
              </div>
            </section>

            {#if bookmarks.length}
              <section class="sf__section">
                <h3 class="sf__section-title">Bookmarks</h3>
                <div class="sf__bookmarks">
                  {#each bookmarks as item, i (item.address + i)}
                    <button class="sf__bookmark-btn" onclick={() => navigate(item.address)}>
                      {item.title}
                    </button>
                  {/each}
                </div>
              </section>
            {/if}

            <section class="sf__section sf__section--privacy">
              <div class="sf__privacy-card">
                <span class="sf__privacy-icon"><UiIcon name="ShieldCheck" size={20} /></span>
                <div class="sf__privacy-copy">
                  <h3 class="sf__section-title">Privacy Report</h3>
                  <p class="sf__privacy-text">
                    Safari hasn't encountered any trackers in the last seven days. Safari can
                    prevent known trackers from seeing your IP address.
                  </p>
                </div>
              </div>
            </section>

            <section class="sf__section">
              <h3 class="sf__section-title">From iPhone</h3>
              <div class="sf__iphone-grid">
                {#each FROM_IPHONE as item (item.title)}
                  <button class="sf__iphone-tab" onclick={() => navigate(item.url)}>
                    <span class="sf__iphone-mark" style={`background:${item.color}`}>
                      {item.mark}
                    </span>
                    <span class="sf__iphone-title">{item.title}</span>
                  </button>
                {/each}
              </div>
            </section>

            <div class="sf__start-actions">
              <button
                class="sf__start-btn sf__start-btn--primary"
                onclick={() => navigate('surprise')}
                onkeydown={(e) => e.key === 'Enter' && navigate('surprise')}
                tabindex="0"
              >
                🎲 Surprise Me!
              </button>
              <button
                class="sf__start-btn"
                onclick={() => navigate('404')}
                onkeydown={(e) => e.key === 'Enter' && navigate('404')}
                tabindex="0"
              >
                Open 404 page
              </button>
              <button
                class="sf__secret-btn"
                onclick={() => navigate('secret')}
                title="Secret commands"
              >
                🍳
              </button>
            </div>
            <div class="sf__start-footer">macweb.dev / start page / 2026</div>
          </div>
        </div>
      {:else if current?.kind === 'local'}
        {#if current.value === 'about'}
          <LocalPages page="about" />
        {:else if current.value === 'hackintosh'}
          <LocalPages page="hackintosh" />
        {:else if current.value === 'cats'}
          <LocalPages page="cats" />
        {:else if current.value === 'surprise'}
          <SurprisePage />
        {:else if current.value === 'games'}
          <MemoryGame />
        {/if}
      {:else if current?.kind === 'egg'}
        <EggPage egg={current.value} onNavigate={navigate} />
      {:else if current?.kind === 'search'}
        <SearchResults
          query={current.value}
          {engine}
          onSearch={navigate}
          onHover={(url) => (hoverUrl = url)}
        />
      {:else if current?.kind === 'external'}
        <ExternalPage
          url={current.value}
          title={current.title}
          allowed={current.allowed}
          embed={current.embed}
          siteLabel={current.siteLabel}
          siteDescription={current.siteDescription}
          onOpenExternal={() => openExternal(current.value)}
          onCopyLink={copyLink}
        />
      {/if}
    </div>
  </div>

  {#if hoverUrl}
    <div class="sf__status"><UiIcon name="Globe" size={11} /> {hoverUrl}</div>
  {/if}

  {#if current?.kind === 'start'}
    <div class="sf__page-settings-wrap">
      <button
        class="sf__page-settings"
        onclick={toggleWallpapers}
        title="Page Settings"
        aria-label="Page Settings"
      >
        <UiIcon name="SlidersHorizontal" size={14} />
      </button>

      {#if showWallpapers}
        <div class="sf__popover sf__wallpapers">
          <div class="sf__popover-title">Background</div>
          <div class="sf__wp-grid">
            {#each SAFARI_WALLPAPERS as item (item.id)}
              <button class="sf__wp-option" onclick={() => chooseWallpaper(item.id)}>
                <span
                  class="sf__wp-swatch"
                  class:active={item.id === wallpaperId}
                  style:background-image={swatchUrls[item.id]
                    ? `url("${swatchUrls[item.id]}")`
                    : undefined}
                >
                  {#if item.id === wallpaperId}<span class="sf__wp-check">✓</span>{/if}
                </span>
                <span class="sf__wp-name">{item.name}</span>
              </button>
            {/each}
          </div>
          <p class="sf__popover-note">Shown behind the start page, like on macOS.</p>
        </div>
      {/if}
    </div>
  {/if}

  {#if showOverview}
    <div class="sf__overview">
      <div class="sf__overview-head">
        <strong>All Tabs</strong>
        <button onclick={() => (showOverview = false)} title="Close overview">
          <UiIcon name="X" size={15} />
        </button>
      </div>
      <div class="sf__overview-grid">
        {#each tabs as tab (tab.id)}
          <button
            class={`sf__overview-card ${tab.id === activeTabId ? 'active' : ''}`}
            onclick={() => selectTab(tab.id)}
          >
            <span class="sf__overview-icon">🧭</span>
            <strong>{tab.entries[tab.index]?.title}</strong>
            <small>{tab.entries[tab.index]?.address || 'Start Page'}</small>
          </button>
        {/each}
      </div>
    </div>
  {/if}
</div>

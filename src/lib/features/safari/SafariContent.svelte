<script lang="ts">
  import {
    ArrowLeft,
    ArrowRight,
    RefreshCw,
    Share2,
    Plus,
    Search,
    Lock,
    ShieldCheck,
    PanelLeftOpen,
    SlidersHorizontal
  } from '@lucide/svelte';
  import { onDestroy } from 'svelte';
  import safariBg from '$lib/assets/images/Safari_Wallpapers/Safari_Background.webp';
  import { useWindowContext } from '$lib/context/window';
  import LocalPages from './Local_Pages/LocalPages.svelte';
  import SurprisePage from './Local_Pages/SurprisePage.svelte';
  import MemoryGame from './Local_Pages/MemoryGame.svelte';

  interface Props {
    onClose?: () => void;
    onMinimize?: () => void;
    onZoom?: () => void;
  }

  interface Tab {
    id: number;
    title: string;
    url: string;
    isStart: boolean;
  }

  interface Bookmark {
    title: string;
    url: string;
  }

  type Favicon = 'apple' | 'yandex' | 'bing' | 'google';

  let { onClose, onMinimize, onZoom }: Props = $props();

  const ctx = useWindowContext();

  const closeWindow = () => (onClose ?? ctx.onClose)();
  const minimizeWindow = () => (onMinimize ?? ctx.onMinimize)();
  const zoomWindow = () => (onZoom ?? ctx.onZoom)();

  const FAVORITES: { title: string; icon: Favicon; bg: string; url: string }[] = [
    { title: 'Apple', icon: 'apple', bg: '#fff', url: 'https://apple.com' },
    { title: 'Yandex', icon: 'yandex', bg: '#FC3F1D', url: 'https://ya.ru' },
    { title: 'Bing', icon: 'bing', bg: '#008373', url: 'https://bing.com' },
    { title: 'Google', icon: 'google', bg: '#fff', url: 'https://google.com' },
    { title: 'Apple', icon: 'apple', bg: '#fff', url: 'https://apple.com' }
  ];
  const FROM_IPHONE = ['INCY AI Helper'];
  const LOCAL_COMMANDS = new Set(['about', 'hackintosh', 'cats', 'surprise', 'games']);

  function readBookmarks(): Bookmark[] {
    try {
      if (typeof localStorage === 'undefined') return [];
      const saved = localStorage.getItem('safari_bookmarks');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks(next: Bookmark[]) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('safari_bookmarks', JSON.stringify(next));
      }
    } catch {}
  }

  let tabs = $state<Tab[]>([{ id: 1, title: 'Start Page', url: '', isStart: true }]);
  let activeTabId = $state(1);
  let isLoading = $state(false);
  let bookmarks = $state<Bookmark[]>(readBookmarks());

  const activeTab = $derived(tabs.find((tab) => tab.id === activeTabId) ?? tabs[0]);
  const command = $derived((activeTab.url ?? '').toLowerCase());
  const isLocal = $derived(LOCAL_COMMANDS.has(command));

  function addTab(url = '', title = 'New Tab') {
    const newTab: Tab = { id: Date.now(), title, url, isStart: !url };
    tabs = [...tabs, newTab];
    activeTabId = newTab.id;
  }

  function closeTab(id: number, event?: MouseEvent) {
    event?.stopPropagation();
    if (tabs.length === 1) return;
    const remaining = tabs.filter((tab) => tab.id !== id);
    tabs = remaining;
    if (activeTabId === id) activeTabId = remaining[0].id;
  }

  function updateTab(id: number, updates: Partial<Tab>) {
    const tab = tabs.find((item) => item.id === id);
    if (tab) Object.assign(tab, updates);
  }

  function navigate(target: string) {
    if (!target?.trim()) return;

    const cleanTarget = target.toLowerCase().trim();
    const isLocalCommand = LOCAL_COMMANDS.has(cleanTarget);

    if (isLocalCommand) {
      updateTab(activeTab.id, {
        url: cleanTarget,
        title: cleanTarget.charAt(0).toUpperCase() + cleanTarget.slice(1),
        isStart: false
      });
      return;
    }

    const url = target.startsWith('http') ? target : `https://${target}`;
    updateTab(activeTab.id, { url, title: url, isStart: false });
  }

  function goHome() {
    updateTab(activeTab.id, { url: '', title: 'Start Page', isStart: true });
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Enter') navigate(activeTab.url || '');
  }

  let refreshTimer: ReturnType<typeof setTimeout> | null = null;

  function handleRefresh() {
    isLoading = true;
    if (refreshTimer) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      isLoading = false;
      refreshTimer = null;
    }, 500);
  }

  onDestroy(() => {
    if (refreshTimer) clearTimeout(refreshTimer);
  });

  function addBookmark() {
    if (!activeTab.url || activeTab.isStart) return;
    const next = [...bookmarks, { title: activeTab.title, url: activeTab.url }];
    bookmarks = next;
    saveBookmarks(next);
  }

  function handleSelectTab(tabId: number | null) {
    if (tabId === null) addTab();
    else activeTabId = tabId;
  }

  function handleToolbarMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (
      !target?.closest('.sf__tl, .sf__icon-btn, .sf__nav-btn, .sf__address-input, .sf__refresh-btn')
    ) {
      ctx.onTitleMouseDown(event);
    }
  }
</script>

<div class="sf" style={`background-image: url(${safariBg})`}>
  <div class="sf__bg-overlay"></div>

  <div class="sf__toolbar">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="sf__toolbar-top" onmousedown={handleToolbarMouseDown}>
      <div class="sf__toolbar-left">
        <div class="sf__tl-group">
          <button class="sf__tl sf__tl--close" onclick={closeWindow} title="Close"></button>
          <button class="sf__tl sf__tl--minimize" onclick={minimizeWindow} title="Minimize"
          ></button>
          <button class="sf__tl sf__tl--zoom" onclick={zoomWindow} title="Zoom"></button>
        </div>
        <button class="sf__icon-btn" title="Toggle Sidebar">
          <PanelLeftOpen size={16} />
        </button>
      </div>

      <div class="sf__toolbar-center">
        <div class="sf__nav-buttons">
          <button
            class={`sf__nav-btn${activeTab.isStart ? ' sf__nav-btn--disabled' : ''}`}
            onclick={() => !activeTab.isStart && goHome()}
            disabled={activeTab.isStart}
          >
            <ArrowLeft size={13} />
          </button>
          <button class="sf__nav-btn sf__nav-btn--disabled" disabled>
            <ArrowRight size={13} />
          </button>
        </div>

        <div class="sf__address">
          {#if activeTab.isStart}
            <Search size={12} class="sf__address-icon" />
          {:else}
            <Lock size={12} class="sf__address-icon sf__address-icon--lock" />
          {/if}
          <input
            class="sf__address-input"
            placeholder="Search or enter website name"
            value={activeTab.url || ''}
            oninput={(event) => updateTab(activeTab.id, { url: event.currentTarget.value })}
            onkeydown={handleKey}
            onfocus={(event) => event.currentTarget.select()}
            spellcheck={false}
          />
          <button class="sf__refresh-btn" onclick={handleRefresh} title="Reload">
            <RefreshCw size={11} class={isLoading ? 'sf--spin' : ''} />
          </button>
        </div>
      </div>

      <div class="sf__toolbar-right">
        <button class="sf__icon-btn" title="Share"><Share2 size={14} /></button>
        <button class="sf__icon-btn" onclick={addBookmark} title="Bookmark">🔖</button>
        <button class="sf__icon-btn" title="View Settings"><SlidersHorizontal size={14} /></button>
      </div>
    </div>

    <div class="sf__tabs-bar">
      {#each tabs as tab (tab.id)}
        <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
        <div
          class={`sf__tab ${tab.id === activeTabId ? 'active' : ''}`}
          onclick={() => handleSelectTab(tab.id)}
        >
          <span class="sf__tab-title">{tab.title}</span>
          {#if tabs.length > 1}
            <button
              class="sf__tab-close"
              onclick={(event) => closeTab(tab.id, event)}
              title="Close"
            >
              ×
            </button>
          {/if}
        </div>
      {/each}
      <button class="sf__new-tab-btn" onclick={() => handleSelectTab(null)} title="New Tab">
        <Plus size={14} />
      </button>
    </div>
  </div>

  <div class="sf__body">
    {#if activeTab.isStart}
      <div class="sf__start">
        <div class="sf__start-inner">
          <section class="sf__section">
            <h3 class="sf__section-title">Favorites</h3>
            <div class="sf__favs">
              {#each FAVORITES as fav, i (i)}
                <button class="sf__fav" onclick={() => navigate(fav.url)}>
                  <span class="sf__fav-icon" style={`background: ${fav.bg}`}>
                    {#if fav.icon === 'apple'}
                      <svg viewBox="0 0 60 60" width="30" height="30" fill="#1d1d1f">
                        <path
                          d="M42.56 46.5c-1.93 2.87-3.97 5.67-7.05 5.73-3.1.07-4.1-1.84-7.61-1.84-3.55 0-4.63 1.79-7.57 1.91-3.03.11-5.33-3.06-7.27-5.87C9.83 39.37 6.86 28.84 10.87 21.7c2.01-3.52 5.63-5.74 9.54-5.81 2.97-.05 5.78 2.01 7.62 2.01 1.8 0 5.23-2.48 8.82-2.1 1.5.06 5.71.6 8.42 4.58-.2.14-5.02 2.97-4.97 8.83.06 6.99 6.14 9.32 6.2 9.35-.06.16-.98 3.34-3.2 6.54M30.15 8.1c1.7-1.92 4.49-3.38 6.81-3.47.3 2.7-.78 5.44-2.4 7.38-1.6 1.97-4.24 3.5-6.83 3.29-.35-2.65.96-5.43 2.42-7.2"
                        />
                      </svg>
                    {:else if fav.icon === 'yandex'}
                      <svg viewBox="0 0 60 60" width="28" height="28" fill="white">
                        <text
                          x="12"
                          y="44"
                          font-family="Georgia,serif"
                          font-size="44"
                          font-weight="700"
                        >
                          Y
                        </text>
                      </svg>
                    {:else if fav.icon === 'bing'}
                      <svg viewBox="0 0 60 60" width="28" height="28" fill="white">
                        <text
                          x="10"
                          y="46"
                          font-family="Segoe UI,sans-serif"
                          font-size="46"
                          font-weight="700"
                        >
                          B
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

          {#if bookmarks.length > 0}
            <section class="sf__section">
              <h3 class="sf__section-title">Bookmarks</h3>
              <div class="sf__bookmarks">
                {#each bookmarks as bookmark, i (i)}
                  <button class="sf__bookmark-btn" onclick={() => navigate(bookmark.url)}>
                    {bookmark.title}
                  </button>
                {/each}
              </div>
            </section>
          {/if}

          <section class="sf__section">
            <h3 class="sf__section-title">Privacy Report</h3>
            <div class="sf__privacy-card">
              <span class="sf__privacy-icon"><ShieldCheck size={20} /></span>
              <p class="sf__privacy-text">
                Safari has not encountered any trackers in the last seven days. Safari can hide your
                IP address from known trackers.
              </p>
            </div>
          </section>

          <section class="sf__section">
            <h3 class="sf__section-title">From iPhone</h3>
            <div class="sf__iphone-grid">
              {#each FROM_IPHONE as title, i (i)}
                <button class="sf__iphone-tab" onclick={() => navigate(title)}>{title}</button>
              {/each}
            </div>
          </section>

          <button class="sf__surprise-btn" onclick={() => navigate('surprise')}>
            🎲 Surprise Me!
          </button>
        </div>
      </div>
    {:else if isLocal}
      {#if command === 'about'}
        <LocalPages page="about" />
      {:else if command === 'hackintosh'}
        <LocalPages page="hackintosh" />
      {:else if command === 'cats'}
        <LocalPages page="cats" />
      {:else if command === 'surprise'}
        <SurprisePage />
      {:else if command === 'games'}
        <MemoryGame />
      {/if}
    {:else}
      <div class="sf__blocked">
        <div class="sf__blocked-icon">🧭</div>
        <h2>Safari Can't Open the Page</h2>
        <p>
          Safari can't open <strong>"{activeTab.url}"</strong> because web content cannot be loaded in
          this environment.
        </p>
        <button class="sf__blocked-back" onclick={goHome}>Go to Start Page</button>
      </div>
    {/if}
  </div>
</div>

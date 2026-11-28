<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { useWindowContext } from '$lib/context/window';
  import ContextMenu from '$components/ContextMenu.svelte';
  import { contextMenu } from '$lib/stores/contextMenu.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import { APPS } from '$lib/constants/apps';
  import type { ContextMenuItem } from '$lib/types';
  import SidebarIcon from './SidebarIcon.svelte';
  import FinderIcon from './FinderIcon.svelte';

  interface Props {
    openApp?: (appId: string) => void;
    onClose?: () => void;
    onMinimize?: () => void;
    onMaximize?: () => void;
  }

  interface FileEntry {
    name: string;
    type: string;
    iconType?: string;
    size: string;
    modified: string;
    path?: string;
    preview?: string;
    exec?: string;
    target?: string;
    source?: string;
    isImageIcon?: boolean;
    icon?: {
      type?: string;
      path?: string | null;
      pathLight?: string | null;
      fallback?: string;
    };
  }

  interface Point {
    x: number;
    y: number;
  }

  interface SelectionBox {
    left: number;
    top: number;
    width: number;
    height: number;
  }

  let { openApp, onClose, onMinimize, onMaximize }: Props = $props();

  const ctx = useWindowContext();
  const closeWindow = $derived(onClose ?? ctx.onClose);
  const minimizeWindow = $derived(onMinimize ?? ctx.onMinimize);
  const zoomWindow = $derived(onMaximize ?? ctx.onZoom);

  let selectedFile = $state<string | null>(null);
  let selectedFiles = $state<string[]>([]);
  let currentFolder = $state('macos');
  let viewMode = $state<'list' | 'grid' | 'columns'>('list');
  let searchQuery = $state('');
  let debouncedSearchQuery = $state('');
  let activeTab = $state<number>(0);
  let tabs = $state<{ id: number; label: string; folder: string }[]>([
    { id: 0, label: 'Macintosh HD', folder: 'macos' }
  ]);

  // Selection box state
  let isSelecting = $state(false);
  let selectionStart = $state<Point | null>(null);
  let selectionEnd = $state<Point | null>(null);
  let selectionBox = $state<SelectionBox | null>(null);
  let fileArea: HTMLDivElement | null = $state(null);
  let rafId: number | null = null;

  const columnWidths = { name: 300, size: 100, modified: 150 };

  const sidebar = {
    favourites: [
      { name: 'AirDrop', action: 'airdrop' },
      { name: 'Recents', action: 'recents' },
      { name: 'Desktop', action: 'desktop' },
      { name: 'Documents', action: 'documents' },
      { name: 'Downloads', action: 'downloads' },
      { name: 'Applications', action: 'applications' }
    ],
    icloud: [
      { name: 'iCloud Drive', action: 'icloud' },
      { name: 'Shared', action: 'shared' }
    ],
    locations: [
      { name: 'macOS', action: 'macos' },
      { name: 'Network', action: 'network' }
    ],
    tags: [
      { name: 'Red', color: '#ff5a5a', action: 'red' },
      { name: 'Orange', color: '#ff9f4a', action: 'orange' },
      { name: 'Yellow', color: '#ffd64a', action: 'yellow' },
      { name: 'Green', color: '#4cd964', action: 'green' },
      { name: 'Blue', color: '#5ac8fa', action: 'blue' },
      { name: 'Purple', color: '#bf5af2', action: 'purple' }
    ]
  };

  function appIcon(appId: string) {
    const app = APPS.find((item) => item.id === appId);
    return {
      type: 'image',
      path: app?.iconPath ?? null,
      pathLight: app?.iconPathLight ?? null,
      fallback: app?.icon ?? '⚙️'
    };
  }

  const filesystem: Record<string, FileEntry[]> = {
    macos: [
      { name: 'Applications', type: 'folder', iconType: 'folder', size: '--', modified: 'Today', path: '/Applications' },
      { name: 'Library', type: 'folder', iconType: 'folder', size: '--', modified: 'Today', path: '/Library' },
      { name: 'System', type: 'folder', iconType: 'system', size: '--', modified: 'Yesterday', path: '/System' },
      { name: 'Users', type: 'folder', iconType: 'users', size: '--', modified: 'Today', path: '/Users' },
      {
        name: 'README.md',
        type: 'file',
        iconType: 'code',
        size: '4.2 KB',
        modified: 'Today',
        preview: '# macweb.dev\n\nA web-native macOS experience built with React.\n\n## Features\n- Native-like macOS interface\n- Working Finder with file preview\n- Terminal emulator\n- Notes app'
      },
      {
        name: 'LICENSE',
        type: 'file',
        iconType: 'file',
        size: '1.2 KB',
        modified: 'Yesterday',
        preview: 'MIT License\n\nCopyright (c) 2026 macweb.dev...'
      }
    ],
    applications: [
      { name: 'Finder.app', type: 'app', icon: appIcon('finder'), size: '12 MB', modified: 'Today', exec: 'finder', isImageIcon: true },
      { name: 'Safari.app', type: 'app', icon: appIcon('safari'), size: '28 MB', modified: 'Today', exec: 'safari', isImageIcon: true },
      { name: 'Notes.app', type: 'app', icon: appIcon('notes'), size: '6 MB', modified: 'Yesterday', exec: 'notes', isImageIcon: true },
      { name: 'Terminal.app', type: 'app', icon: appIcon('terminal'), size: '4 MB', modified: 'Today', exec: 'terminal', isImageIcon: true },
      { name: 'Settings.app', type: 'app', icon: appIcon('settings'), size: '8 MB', modified: 'Today', exec: 'settings', isImageIcon: true },
      { name: 'Music.app', type: 'app', icon: appIcon('music'), size: '45 MB', modified: 'Yesterday', exec: 'music', isImageIcon: true }
    ],
    desktop: [
      { name: 'Macintosh HD', type: 'alias', iconType: 'drive', size: '--', modified: 'Today', target: 'macos' },
      { name: 'macweb.dev', type: 'file', iconType: 'code', size: '2 KB', modified: 'Just now', preview: 'macOS web simulation built with React' },
      { name: 'Projects', type: 'folder', iconType: 'folder', size: '--', modified: '2 days ago', path: 'projects' },
      { name: 'README.md', type: 'file', iconType: 'code', size: '4.2 KB', modified: 'Today', preview: '# macweb.dev...' }
    ],
    documents: [
      { name: 'Projects', type: 'folder', iconType: 'folder', size: '--', modified: '2 days ago', path: 'projects' },
      { name: 'Resume.pdf', type: 'file', iconType: 'file', size: '128 KB', modified: 'Last week', preview: 'Professional experience in full-stack development...' },
      { name: 'Notes.txt', type: 'file', iconType: 'file', size: '2 KB', modified: 'Yesterday', preview: '- Coffee\n- Matcha\n- More RAM' }
    ],
    downloads: [
      { name: 'hackintosh-web.zip', type: 'archive', iconType: 'archive', size: '8.2 MB', modified: 'Today', preview: 'Archive contents...' },
      { name: 'wallpaper.png', type: 'image', iconType: 'image', size: '3.1 MB', modified: 'Yesterday', preview: 'macOS default wallpaper' }
    ],
    projects: [
      { name: 'macweb.dev', type: 'folder', iconType: 'folder', size: '--', modified: 'Just now', path: 'macweb.dev' },
      { name: 'portfolio', type: 'folder', iconType: 'folder', size: '--', modified: '3 days ago', path: 'portfolio' }
    ],
    'macweb.dev': [
      { name: 'src', type: 'folder', iconType: 'folder', size: '--', modified: 'Just now', path: 'src' },
      { name: 'public', type: 'folder', iconType: 'folder', size: '--', modified: 'Just now', path: 'public' },
      {
        name: 'package.json',
        type: 'file',
        iconType: 'code',
        size: '1.2 KB',
        modified: 'Just now',
        preview: JSON.stringify({ name: 'macweb.dev', version: '1.0.0' }, null, 2)
      },
      { name: 'README.md', type: 'file', iconType: 'code', size: '3.4 KB', modified: 'Just now', preview: '# macweb.dev' }
    ],
    portfolio: [
      { name: 'index.html', type: 'file', iconType: 'code', size: '9 KB', modified: '3 days ago', preview: '<!DOCTYPE html>...' },
      { name: 'style.css', type: 'file', iconType: 'code', size: '15 KB', modified: '3 days ago', preview: 'body { margin: 0; }' }
    ],
    recents: [],
    network: [
      { name: 'macweb.dev.local', type: 'computer', iconType: 'computer', size: '--', modified: 'Today' }
    ],
    icloud: [],
    shared: []
  };

  function isClosest(target: EventTarget | null, selector: string): boolean {
    return target instanceof Element && !!target.closest(selector);
  }

  function computeSelectionBox(start: Point, end: Point): SelectionBox {
    const rect = fileArea?.getBoundingClientRect();
    return {
      left: Math.min(start.x, end.x) - (rect?.left ?? 0),
      top: Math.min(start.y, end.y) - (rect?.top ?? 0),
      width: Math.abs(end.x - start.x),
      height: Math.abs(end.y - start.y)
    };
  }

  function handleFileAreaMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target !== fileArea && !isClosest(target, '.finder-grid-container, .finder-list-container')) return;

    if (!event.ctrlKey && !event.metaKey) {
      selectedFile = null;
      selectedFiles = [];
    }

    isSelecting = true;
    selectionStart = { x: event.clientX, y: event.clientY };
    selectionEnd = { x: event.clientX, y: event.clientY };
    selectionBox = computeSelectionBox(selectionStart, selectionEnd);
  }

  function handleFileAreaMouseMove(event: MouseEvent) {
    if (!isSelecting) return;

    selectionEnd = { x: event.clientX, y: event.clientY };

    if (rafId !== null) return;

    rafId = requestAnimationFrame(() => {
      rafId = null;

      const start = selectionStart;
      const end = selectionEnd;
      if (!start || !end) return;

      selectionBox = computeSelectionBox(start, end);

      const box = {
        left: Math.min(start.x, end.x),
        right: Math.max(start.x, end.x),
        top: Math.min(start.y, end.y),
        bottom: Math.max(start.y, end.y)
      };

      const names: string[] = [];
      fileArea?.querySelectorAll<HTMLElement>('[data-filename]').forEach((item) => {
        const rect = item.getBoundingClientRect();
        const intersects = !(
          rect.right < box.left ||
          rect.left > box.right ||
          rect.bottom < box.top ||
          rect.top > box.bottom
        );
        if (intersects && item.dataset.filename) names.push(item.dataset.filename);
      });

      selectedFiles = names;
    });
  }

  function handleFileAreaMouseUp() {
    if (!isSelecting) return;

    isSelecting = false;
    selectionStart = null;
    selectionEnd = null;
    selectionBox = null;

    if (selectedFiles.length === 1) {
      selectedFile = selectedFiles[0];
    } else if (selectedFiles.length === 0) {
      selectedFile = null;
    }
  }

  function handleGlobalMouseUp() {
    if (!isSelecting) return;
    isSelecting = false;
    selectionStart = null;
    selectionEnd = null;
    selectionBox = null;
  }

  onMount(() => {
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  });

  onDestroy(() => {
    if (rafId !== null) cancelAnimationFrame(rafId);
  });

  // Debounced search
  $effect(() => {
    const query = searchQuery;
    const timer = setTimeout(() => {
      debouncedSearchQuery = query;
    }, 150);
    return () => clearTimeout(timer);
  });

  function getRecents(): FileEntry[] {
    const recent: FileEntry[] = [];
    const addIfRecent = (items: FileEntry[]) => {
      items.forEach((item) => {
        if (item.modified === 'Today' || item.modified === 'Just now') {
          recent.push({ ...item, source: 'Recent' });
        }
      });
    };
    addIfRecent(filesystem.macos);
    addIfRecent(filesystem.applications);
    addIfRecent(filesystem.documents);
    addIfRecent(filesystem.downloads);
    return recent.slice(0, 10);
  }

  function getCurrentFiles(): FileEntry[] {
    let files: FileEntry[] = [];

    if (currentFolder === 'recents') {
      files = getRecents();
    } else if (currentFolder === 'airdrop') {
      return [];
    } else if (filesystem[currentFolder]) {
      files = filesystem[currentFolder];
    } else {
      for (const items of Object.values(filesystem)) {
        const found = items.find((entry) => entry.name === currentFolder && entry.type === 'folder');
        if (found?.path && filesystem[found.path]) {
          files = filesystem[found.path];
          break;
        }
      }
    }

    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      files = files.filter((entry) => entry.name.toLowerCase().includes(query));
    }

    return files;
  }

  const currentFiles = $derived(getCurrentFiles());
  const selectedItem = $derived(currentFiles.find((entry) => entry.name === selectedFile));
  const isGridView = $derived(viewMode === 'grid');
  const isColumnView = $derived(viewMode === 'columns');

  const folderMap: Record<string, string> = {
    'Macintosh HD': 'macos',
    macOS: 'macos',
    Applications: 'applications',
    Documents: 'documents',
    Downloads: 'downloads',
    Desktop: 'desktop',
    Projects: 'projects',
    Network: 'network',
    Recents: 'recents',
    AirDrop: 'airdrop',
    'iCloud Drive': 'icloud',
    Shared: 'shared'
  };

  const displayNames: Record<string, string> = {
    macos: 'Macintosh HD',
    applications: 'Applications',
    desktop: 'Desktop',
    documents: 'Documents',
    downloads: 'Downloads',
    recents: 'Recents',
    airdrop: 'AirDrop',
    network: 'Network',
    icloud: 'iCloud Drive',
    shared: 'Shared'
  };

  function getFolderDisplayName(): string {
    return displayNames[currentFolder] || currentFolder;
  }

  const folderDisplayName = $derived(getFolderDisplayName());

  function navigateToFolder(folderName: string, targetPath?: string) {
    if (targetPath) {
      currentFolder = targetPath;
    } else if (folderMap[folderName]) {
      currentFolder = folderMap[folderName];
    } else if (filesystem[folderName]) {
      currentFolder = folderName;
    }
    selectedFile = null;
  }

  function openApplication(appId?: string) {
    if (!appId) return;
    if (openApp) {
      openApp(appId);
    } else {
      const app = APPS.find((item) => item.id === appId);
      windowManager.openApp(appId, app?.name);
    }
  }

  function formatDate(dateStr: string): string {
    if (dateStr === 'Today') return new Date().toLocaleDateString();
    if (dateStr === 'Yesterday') return new Date(Date.now() - 86400000).toLocaleDateString();
    if (dateStr === 'Just now') return new Date().toLocaleTimeString();
    return dateStr;
  }

  function addTab() {
    const newId = Date.now();
    tabs = [...tabs, { id: newId, label: getFolderDisplayName(), folder: currentFolder }];
    activeTab = newId;
  }

  function closeTab(id: number, event: MouseEvent) {
    event.stopPropagation();
    if (tabs.length === 1) return;

    const index = tabs.findIndex((tab) => tab.id === id);
    const newTabs = tabs.filter((tab) => tab.id !== id);
    tabs = newTabs;

    if (activeTab === id) {
      const newActive = newTabs[Math.max(0, index - 1)];
      activeTab = newActive.id;
      currentFolder = newActive.folder;
    }
  }

  function switchTab(tab: { id: number; folder: string }) {
    activeTab = tab.id;
    currentFolder = tab.folder;
    selectedFile = null;
  }

  function handleContextMenu(event: MouseEvent, file: FileEntry) {
    event.stopPropagation();
    const items: ContextMenuItem[] = [
      { label: 'Open', action: () => openApplication(file.exec) },
      { label: 'Open with...', action: () => console.log('Open with...') },
      { type: 'divider' },
      { label: 'Cut', action: () => console.log('Cut') },
      { label: 'Copy', action: () => console.log('Copy') },
      { label: 'Paste', action: () => console.log('Paste') },
      { type: 'divider' },
      { label: 'Move to Trash', action: () => console.log('Move to Trash') },
      { label: 'Get Info', action: () => console.log('Get Info') }
    ];
    contextMenu.open(event, items);
  }

  function handleFileClick(event: MouseEvent, fileName: string) {
    event.stopPropagation();

    if (event.ctrlKey || event.metaKey) {
      selectedFile = fileName;
      selectedFiles = selectedFiles.includes(fileName)
        ? selectedFiles.filter((name) => name !== fileName)
        : [...selectedFiles, fileName];
    } else {
      selectedFile = fileName;
      selectedFiles = [fileName];
    }
  }

  function handleFileDoubleClick(file: FileEntry) {
    if (file.type === 'folder') {
      navigateToFolder(file.name, file.path);
    } else if (file.type === 'app') {
      requestAnimationFrame(() => openApplication(file.exec));
    }
  }
</script>

{#snippet filePreview(file: FileEntry, className: string)}
  <div class={className}>
    <div class="finder-preview-header">
      <div class="finder-preview-icon">
        <FinderIcon {file} sizeOverride={64} isLightTheme={theme.isLightTheme} />
      </div>
      <div>
        <div class="finder-preview-title">{file.name}</div>
        <div class="finder-preview-type">{file.type.toUpperCase()}</div>
      </div>
    </div>
    <div class="finder-preview-info">
      <div><strong>Size:</strong> {file.size}</div>
      <div><strong>Modified:</strong> {formatDate(file.modified)}</div>
      <div><strong>Kind:</strong> {file.type === 'folder' ? 'Folder' : file.type === 'app' ? 'Application' : 'Document'}</div>
    </div>
    {#if file.preview}<div class="finder-preview-content">{file.preview}</div>{/if}
  </div>
{/snippet}

{#snippet emptyFolder()}
  <div class="finder-empty-state">
    <div class="finder-empty-icon"><FinderIcon variant="empty" /></div>
    <span>This folder is empty.</span>
  </div>
{/snippet}

<div class="finder">
  <div class="finder-layout">
    <!-- SIDEBAR -->
    <div class="finder-sidebar">
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="finder-traffic-lights"
        onmousedown={(event) => !isClosest(event.target, '.finder-traffic-light') && ctx.onTitleMouseDown(event)}
      >
        <button class="finder-traffic-light finder-traffic-light--close" onclick={closeWindow} title="Close"></button>
        <button class="finder-traffic-light finder-traffic-light--minimize" onclick={minimizeWindow} title="Minimize"></button>
        <button class="finder-traffic-light finder-traffic-light--maximize" onclick={zoomWindow} title="Maximize"></button>
      </div>

      <div class="finder-sidebar-inner">
        <div class="finder-sidebar-section">
          <div class="finder-sidebar-title">Favourites</div>
          {#each sidebar.favourites as item (item.name)}
            <div
              class="finder-sidebar-item {currentFolder === item.action ? 'active' : ''}"
              onclick={() => navigateToFolder(item.name)}
              role="button"
              tabindex="0"
              onkeydown={(event) => event.key === 'Enter' && navigateToFolder(item.name)}
            >
              <span class="finder-sidebar-icon"><SidebarIcon name={item.action} /></span>
              <span>{item.name}</span>
            </div>
          {/each}
        </div>

        <div class="finder-sidebar-section">
          <div class="finder-sidebar-title">iCloud</div>
          {#each sidebar.icloud as item (item.name)}
            <div
              class="finder-sidebar-item {currentFolder === item.action ? 'active' : ''}"
              onclick={() => navigateToFolder(item.name)}
              role="button"
              tabindex="0"
              onkeydown={(event) => event.key === 'Enter' && navigateToFolder(item.name)}
            >
              <span class="finder-sidebar-icon"><SidebarIcon name={item.action} /></span>
              <span>{item.name}</span>
            </div>
          {/each}
        </div>

        <div class="finder-sidebar-section">
          <div class="finder-sidebar-title">Locations</div>
          {#each sidebar.locations as item (item.name)}
            <div
              class="finder-sidebar-item {currentFolder === item.action ? 'active' : ''}"
              onclick={() => navigateToFolder(item.name)}
              role="button"
              tabindex="0"
              onkeydown={(event) => event.key === 'Enter' && navigateToFolder(item.name)}
            >
              <span class="finder-sidebar-icon"><SidebarIcon name={item.action} /></span>
              <span>{item.name}</span>
            </div>
          {/each}
        </div>

        <div class="finder-sidebar-section">
          <div class="finder-sidebar-title">Tags</div>
          {#each sidebar.tags as tag (tag.name)}
            <div class="finder-sidebar-item">
              <span class="finder-tag-dot" style="background-color:{tag.color}"></span>
              <span>{tag.name}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="finder-right">
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="finder-toolbar"
        onmousedown={(event) =>
          !isClosest(event.target, 'button, input, .finder-tab, .finder-tab-add') && ctx.onTitleMouseDown(event)}
      >
        <div class="finder-toolbar-nav">
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <button class="finder-toolbar-button" onclick={() => navigateToFolder('macos')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 19l-7-7 7-7" /></svg>
          </button>
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <button class="finder-toolbar-button" disabled>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div class="finder-toolbar-title">{folderDisplayName}</div>

        <div class="finder-toolbar-actions">
          <div class="finder-view-controls">
            <!-- svelte-ignore a11y_consider_explicit_label -->
            <button class="finder-view-button {viewMode === 'list' ? 'active' : ''}" onclick={() => (viewMode = 'list')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" /></svg>
            </button>
            <!-- svelte-ignore a11y_consider_explicit_label -->
            <button class="finder-view-button {viewMode === 'grid' ? 'active' : ''}" onclick={() => (viewMode = 'grid')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h7v7H4zm9 0h7v7h-7zm0 9h7v7h-7zm-9 0h7v7H4z" /></svg>
            </button>
            <!-- svelte-ignore a11y_consider_explicit_label -->
            <button class="finder-view-button {viewMode === 'columns' ? 'active' : ''}" onclick={() => (viewMode = 'columns')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h4v16H4zm6 0h4v16h-4zm6 0h4v16h-4z" /></svg>
            </button>
          </div>
          <div class="finder-search-container">
            <input
              type="text"
              placeholder="Search"
              class="finder-search-input"
              value={searchQuery}
              oninput={(event) => (searchQuery = (event.currentTarget as HTMLInputElement).value)}
            />
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="finder-tabs">
        {#each tabs as tab (tab.id)}
          <div class="finder-tab {activeTab === tab.id ? 'active' : ''}" onclick={() => switchTab(tab)} role="tab" tabindex="0" onkeydown={(event) => event.key === 'Enter' && switchTab(tab)}>
            <span class="finder-tab-label">{tab.label}</span>
            {#if tabs.length > 1}
              <!-- svelte-ignore a11y_consider_explicit_label -->
              <button class="finder-tab-close" onclick={(event) => closeTab(tab.id, event)}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            {/if}
          </div>
        {/each}
        <button class="finder-tab-add" onclick={addTab} title="New Tab">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </div>

      <div
        class="finder-file-area"
        bind:this={fileArea}
        onmousedown={handleFileAreaMouseDown}
        onmousemove={handleFileAreaMouseMove}
        onmouseup={handleFileAreaMouseUp}
        role="presentation"
      >
        {#if isSelecting && selectionStart && selectionBox}
          <div
            class="finder-selection-box"
            style="left:{selectionBox.left}px;top:{selectionBox.top}px;width:{selectionBox.width}px;height:{selectionBox.height}px"
          ></div>
        {/if}

        <div class="finder-path-bar">
          <span class="finder-path-item">{folderDisplayName}</span>
        </div>

        {#if !isGridView && !isColumnView}
          <div class="finder-column-headers">
            <span class="finder-column-header" style="width:{columnWidths.name}px">Name</span>
            <span class="finder-column-header" style="width:{columnWidths.size}px">Size</span>
            <span class="finder-column-header" style="width:{columnWidths.modified}px">Date Modified</span>
          </div>
        {/if}

        <!-- Grid view -->
        {#if isGridView}
          <div class="finder-grid-container" onmousedown={(event) => event.stopPropagation()} role="presentation">
            {#if currentFiles.length === 0}
              {@render emptyFolder()}
            {:else}
              {#each currentFiles as file (file.name)}
                <div
                  data-filename={file.name}
                  class="finder-grid-item {selectedFiles.includes(file.name) ? 'selected' : ''}"
                  onclick={(event) => handleFileClick(event, file.name)}
                  ondblclick={() => handleFileDoubleClick(file)}
                  oncontextmenu={(event) => handleContextMenu(event, file)}
                  role="button"
                  tabindex="0"
                  onkeydown={(event) => event.key === 'Enter' && handleFileDoubleClick(file)}
                >
                  <div class="finder-grid-icon">
                    <FinderIcon {file} {isGridView} isLightTheme={theme.isLightTheme} />
                  </div>
                  <span class="finder-grid-name">{file.name}</span>
                </div>
              {/each}
            {/if}
          </div>
        {/if}

        <!-- Column view -->
        {#if isColumnView}
          <div class="finder-column-container">
            <div class="finder-column-list">
              {#each currentFiles as file (file.name)}
                <div
                  data-filename={file.name}
                  class="finder-column-item {selectedFiles.includes(file.name) ? 'selected' : ''}"
                  onclick={(event) => handleFileClick(event, file.name)}
                  ondblclick={() => handleFileDoubleClick(file)}
                  oncontextmenu={(event) => handleContextMenu(event, file)}
                  role="button"
                  tabindex="0"
                  onkeydown={(event) => event.key === 'Enter' && handleFileDoubleClick(file)}
                >
                  <span class="finder-column-item-icon">
                    <FinderIcon {file} sizeOverride={16} isLightTheme={theme.isLightTheme} />
                  </span>
                  <span>{file.name}</span>
                </div>
              {/each}
            </div>
            {#if selectedItem}
              {@render filePreview(selectedItem, 'finder-preview-column')}
            {/if}
          </div>
        {/if}

        <!-- List view -->
        {#if !isGridView && !isColumnView}
          <div class="finder-list-wrapper">
            <div class="finder-list-container" role="presentation">
              {#if currentFiles.length === 0}
                {@render emptyFolder()}
              {:else}
                {#each currentFiles as file (file.name)}
                  <div
                    data-filename={file.name}
                    class="finder-list-item {selectedFiles.includes(file.name) ? 'selected' : ''}"
                    onclick={(event) => handleFileClick(event, file.name)}
                    ondblclick={() => handleFileDoubleClick(file)}
                    oncontextmenu={(event) => handleContextMenu(event, file)}
                    role="button"
                    tabindex="0"
                    onkeydown={(event) => event.key === 'Enter' && handleFileDoubleClick(file)}
                  >
                    <span class="finder-list-icon" style="width:{columnWidths.name}px">
                      <span class="finder-list-icon-wrapper">
                        <FinderIcon {file} isLightTheme={theme.isLightTheme} />
                      </span>
                      <span class="finder-list-text-name">{file.name}</span>
                    </span>
                    <span class="finder-list-size" style="width:{columnWidths.size}px">{file.size}</span>
                    <span class="finder-list-modified" style="width:{columnWidths.modified}px">{formatDate(file.modified)}</span>
                  </div>
                {/each}
              {/if}
            </div>

            {#if selectedItem}
              {@render filePreview(selectedItem, 'finder-preview-panel')}
            {/if}
          </div>
        {/if}
      </div>

      <div class="finder-status-bar">
        {currentFiles.length} item{currentFiles.length !== 1 ? 's' : ''}{selectedFiles.length > 0 ? ` • ${selectedFiles.length} selected` : ''}
      </div>
    </div>

    {#if contextMenu.state}
      <ContextMenu
        x={contextMenu.state.x}
        y={contextMenu.state.y}
        items={contextMenu.state.items}
        onClose={contextMenu.close}
      />
    {/if}
  </div>
</div>

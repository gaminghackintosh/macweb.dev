<script module lang="ts">
  import { APPS } from '$lib/config/apps';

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

  const columnWidths = { name: 300, size: 100, modified: 150 };

  const sidebar = {
    favorites: [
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
      { name: 'Macintosh HD', action: 'macintoshHD' },
      { name: 'iPhone', action: 'iphone' },
      { name: 'Network', action: 'network' }
    ],
    tags: [
      { name: 'Gray', color: '#8e8e93', action: 'gray' },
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
      {
        name: 'Applications',
        type: 'folder',
        iconType: 'applications',
        size: '--',
        modified: 'Today',
        path: '/Applications'
      },
      {
        name: 'Library',
        type: 'folder',
        iconType: 'library',
        size: '--',
        modified: 'Today',
        path: '/Library'
      },
      {
        name: 'System',
        type: 'folder',
        iconType: 'system',
        size: '--',
        modified: 'Yesterday',
        path: '/System'
      },
      {
        name: 'Users',
        type: 'folder',
        iconType: 'users',
        size: '--',
        modified: 'Today',
        path: '/Users'
      },
      {
        name: 'README.md',
        type: 'file',
        iconType: 'code',
        size: '4.2 KB',
        modified: 'Today',
        preview:
          '# macweb.dev\n\nA web-native macOS experience built with React.\n\n## Features\n- Native-like macOS interface\n- Working Finder with file preview\n- Terminal emulator\n- Notes app'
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
      {
        name: 'Finder.app',
        type: 'app',
        icon: appIcon('finder'),
        size: '12 MB',
        modified: 'Today',
        exec: 'finder',
        isImageIcon: true
      },
      {
        name: 'Safari.app',
        type: 'app',
        icon: appIcon('safari'),
        size: '28 MB',
        modified: 'Today',
        exec: 'safari',
        isImageIcon: true
      },
      {
        name: 'Notes.app',
        type: 'app',
        icon: appIcon('notes'),
        size: '6 MB',
        modified: 'Yesterday',
        exec: 'notes',
        isImageIcon: true
      },
      {
        name: 'Terminal.app',
        type: 'app',
        icon: appIcon('terminal'),
        size: '4 MB',
        modified: 'Today',
        exec: 'terminal',
        isImageIcon: true
      },
      {
        name: 'Settings.app',
        type: 'app',
        icon: appIcon('settings'),
        size: '8 MB',
        modified: 'Today',
        exec: 'settings',
        isImageIcon: true
      },
      {
        name: 'Music.app',
        type: 'app',
        icon: appIcon('music'),
        size: '45 MB',
        modified: 'Yesterday',
        exec: 'music',
        isImageIcon: true
      }
    ],
    desktop: [
      {
        name: 'Macintosh HD',
        type: 'alias',
        iconType: 'drive',
        size: '--',
        modified: 'Today',
        target: 'macos'
      },
      {
        name: 'macweb.dev',
        type: 'file',
        iconType: 'code',
        size: '2 KB',
        modified: 'Just now',
        preview: 'macOS web simulation built with React'
      },
      {
        name: 'Projects',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: '2 days ago',
        path: 'projects'
      },
      {
        name: 'README.md',
        type: 'file',
        iconType: 'code',
        size: '4.2 KB',
        modified: 'Today',
        preview: '# macweb.dev...'
      }
    ],
    documents: [
      {
        name: 'Projects',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: '2 days ago',
        path: 'projects'
      },
      {
        name: 'Resume.pdf',
        type: 'file',
        iconType: 'file',
        size: '128 KB',
        modified: 'Last week',
        preview: 'Professional experience in full-stack development...'
      },
      {
        name: 'Notes.txt',
        type: 'file',
        iconType: 'file',
        size: '2 KB',
        modified: 'Yesterday',
        preview: '- Coffee\n- Matcha\n- More RAM'
      }
    ],
    downloads: [
      {
        name: 'macweb-dev.zip',
        type: 'archive',
        iconType: 'archive',
        size: '8.2 MB',
        modified: 'Today',
        preview: 'Archive contents...'
      },
      {
        name: 'wallpaper.png',
        type: 'image',
        iconType: 'image',
        size: '3.1 MB',
        modified: 'Yesterday',
        preview: 'macOS default wallpaper'
      }
    ],
    projects: [
      {
        name: 'macweb.dev',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: 'Just now',
        path: 'macweb.dev'
      },
      {
        name: 'portfolio',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: '3 days ago',
        path: 'portfolio'
      }
    ],
    'macweb.dev': [
      {
        name: 'src',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: 'Just now',
        path: 'src'
      },
      {
        name: 'public',
        type: 'folder',
        iconType: 'folder',
        size: '--',
        modified: 'Just now',
        path: 'public'
      },
      {
        name: 'package.json',
        type: 'file',
        iconType: 'code',
        size: '1.2 KB',
        modified: 'Just now',
        preview: JSON.stringify({ name: 'macweb.dev', version: '1.0.0' }, null, 2)
      },
      {
        name: 'README.md',
        type: 'file',
        iconType: 'code',
        size: '3.4 KB',
        modified: 'Just now',
        preview: '# macweb.dev'
      }
    ],
    portfolio: [
      {
        name: 'index.html',
        type: 'file',
        iconType: 'code',
        size: '9 KB',
        modified: '3 days ago',
        preview: '<!DOCTYPE html>...'
      },
      {
        name: 'style.css',
        type: 'file',
        iconType: 'code',
        size: '15 KB',
        modified: '3 days ago',
        preview: 'body { margin: 0; }'
      }
    ],
    recents: [],
    network: [
      {
        name: 'macweb.dev.local',
        type: 'computer',
        iconType: 'computer',
        size: '--',
        modified: 'Today'
      }
    ],
    icloud: [],
    shared: []
  };

  const folderMap: Record<string, string> = {
    'macintosh HD': 'macos',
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
</script>

<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import { useWindowContext } from '$lib/context/window';
  import { contextMenu } from '$lib/stores/contextMenu.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import type { ContextMenuItem } from '$lib/types';
  import SidebarIcon from './SidebarIcon.svelte';
  import FinderIcon from './FinderIcon.svelte';

  interface Props {
    openApp?: (appId: string) => void;
    onClose?: () => void;
    onMinimize?: () => void;
    onMaximize?: () => void;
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
  let viewMode = $state<'list' | 'grid' | 'columns'>('grid');
  let searchQuery = $state('');
  let debouncedSearchQuery = $state('');

  let isSelecting = $state(false);
  let selectionBox = $state<SelectionBox | null>(null);
  let fileArea: HTMLDivElement | null = $state(null);
  let rafId: number | null = null;
  let dragStart: Point | null = null;
  let dragEnd: Point | null = null;
  let selectionOrigin = { left: 0, top: 0 };
  let fileRects: { name: string; rect: DOMRect }[] = [];
  let fileRectIndexByName = new Map<string, number>();
  let selectionIndices: number[] = [];

  function isClosest(target: EventTarget | null, selector: string): boolean {
    return target instanceof Element && !!target.closest(selector);
  }

  function computeSelectionBox(start: Point, end: Point): SelectionBox {
    return {
      left: Math.min(start.x, end.x) - selectionOrigin.left,
      top: Math.min(start.y, end.y) - selectionOrigin.top,
      width: Math.abs(end.x - start.x),
      height: Math.abs(end.y - start.y)
    };
  }

  function measureFileRects() {
    if (!fileArea) {
      fileRects = [];
      fileRectIndexByName = new Map();
      return;
    }
    fileRects = Array.from(fileArea.querySelectorAll<HTMLElement>('[data-filename]')).map(
      (item) => ({
        name: item.dataset.filename ?? '',
        rect: item.getBoundingClientRect()
      })
    );
    fileRectIndexByName = new Map(fileRects.map((item, index) => [item.name, index]));
  }

  function handleFileAreaMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target !== fileArea && !isClosest(target, '.finder-grid-container, .finder-list-container'))
      return;

    if (!event.ctrlKey && !event.metaKey) {
      selectedFile = null;
      selectedFiles = [];
    }

    isSelecting = true;
    dragStart = { x: event.clientX, y: event.clientY };
    dragEnd = dragStart;

    const areaRect = fileArea?.getBoundingClientRect();
    selectionOrigin = { left: areaRect?.left ?? 0, top: areaRect?.top ?? 0 };
    selectionIndices = selectedFiles
      .map((name) => fileRectIndexByName.get(name))
      .filter((index): index is number => index !== undefined);

    selectionBox = computeSelectionBox(dragStart, dragEnd);
  }

  function handleFileAreaMouseMove(event: MouseEvent) {
    if (!isSelecting) return;

    dragEnd = { x: event.clientX, y: event.clientY };

    if (rafId !== null) return;

    rafId = requestAnimationFrame(() => {
      rafId = null;

      const start = dragStart;
      const end = dragEnd;
      if (!start || !end) return;

      selectionBox = computeSelectionBox(start, end);

      const box = {
        left: Math.min(start.x, end.x),
        right: Math.max(start.x, end.x),
        top: Math.min(start.y, end.y),
        bottom: Math.max(start.y, end.y)
      };

      const nextIndices: number[] = [];
      for (let i = 0; i < fileRects.length; i++) {
        const { name, rect } = fileRects[i];
        const intersects = !(
          rect.right < box.left ||
          rect.left > box.right ||
          rect.bottom < box.top ||
          rect.top > box.bottom
        );
        if (intersects && name) nextIndices.push(i);
      }

      if (
        nextIndices.length !== selectionIndices.length ||
        nextIndices.some((index, i) => index !== selectionIndices[i])
      ) {
        selectionIndices = nextIndices;
        selectedFiles = nextIndices.map((index) => fileRects[index].name);
      }
    });
  }

  function handleFileAreaMouseUp() {
    if (!isSelecting) return;

    isSelecting = false;
    dragStart = null;
    dragEnd = null;
    selectionIndices = [];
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
    dragStart = null;
    dragEnd = null;
    selectionIndices = [];
    selectionBox = null;
  }

  onMount(() => {
    document.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('resize', measureFileRects);
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('resize', measureFileRects);
    };
  });

  onDestroy(() => {
    if (rafId !== null) cancelAnimationFrame(rafId);
  });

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
        const found = items.find(
          (entry) => entry.name === currentFolder && entry.type === 'folder'
        );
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

  $effect(() => {
    currentFiles;
    viewMode;
    const area = fileArea;
    if (!area) return;
    measureFileRects();
    const handleScroll = () => measureFileRects();
    area.addEventListener('scroll', handleScroll, true);
    return () => area.removeEventListener('scroll', handleScroll, true);
  });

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

  function handleContextMenu(event: MouseEvent, file: FileEntry) {
    event.stopPropagation();
    const items: ContextMenuItem[] = [
      { label: 'Open', action: () => openApplication(file.exec) },
      { label: 'Open with...' },
      { type: 'divider' },
      { label: 'Cut' },
      { label: 'Copy' },
      { label: 'Paste' },
      { type: 'divider' },
      { label: 'Move to Trash' },
      { label: 'Get Info' }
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
      <div>
        <strong>Kind:</strong>
        {file.type === 'folder' ? 'Folder' : file.type === 'app' ? 'Application' : 'Document'}
      </div>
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
        onmousedown={(event) =>
          !isClosest(event.target, '.finder-traffic-light') && ctx.onTitleMouseDown(event)}
      >
        <button
          class="finder-traffic-light finder-traffic-light--close"
          onclick={closeWindow}
          title="Close"
        ></button>
        <button
          class="finder-traffic-light finder-traffic-light--minimize"
          onclick={minimizeWindow}
          title="Minimize"
        ></button>
        <button
          class="finder-traffic-light finder-traffic-light--maximize"
          onclick={zoomWindow}
          title="Maximize"
        ></button>
      </div>

      <div class="finder-sidebar-inner">
        <div class="finder-sidebar-section finder-sidebar-section--favorites">
          <div class="finder-sidebar-title">Favorites</div>
          {#each sidebar.favorites as item (item.name)}
            <div
              class="finder-sidebar-item finder-sidebar-item--favorites finder-sidebar-item--{item.action} {currentFolder ===
              item.action
                ? 'active'
                : ''}"
              data-sidebar-section="favorites"
              data-sidebar-item={item.action}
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

        <div class="finder-sidebar-section finder-sidebar-section--icloud">
          <div class="finder-sidebar-title">iCloud</div>
          {#each sidebar.icloud as item (item.name)}
            <div
              class="finder-sidebar-item finder-sidebar-item--icloud finder-sidebar-item--{item.action} {currentFolder ===
              item.action
                ? 'active'
                : ''}"
              data-sidebar-section="icloud"
              data-sidebar-item={item.action}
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

        <div class="finder-sidebar-section finder-sidebar-section--locations">
          <div class="finder-sidebar-title">Locations</div>
          {#each sidebar.locations as item (item.name)}
            <div
              class="finder-sidebar-item finder-sidebar-item--locations finder-sidebar-item--{item.action} {currentFolder ===
              item.action
                ? 'active'
                : ''}"
              data-sidebar-section="locations"
              data-sidebar-item={item.action}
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

        <div class="finder-sidebar-section finder-sidebar-section--tags">
          <div class="finder-sidebar-title">Tags</div>
          {#each sidebar.tags as tag (tag.name)}
            <div
              class="finder-sidebar-item finder-sidebar-item--tags finder-sidebar-item--tag-{tag.action}"
              data-sidebar-section="tags"
              data-sidebar-item={tag.action}
            >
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
          !isClosest(event.target, 'button, input') && ctx.onTitleMouseDown(event)}
      >
        <div class="finder-toolbar-nav">
          <button
            class="finder-toolbar-button"
            title="Back"
            aria-label="Back"
            onclick={() => navigateToFolder('macos')}
          >
            <UiIcon name="ChevronLeft" size={16} strokeWidth={2.2} />
          </button>
          <button class="finder-toolbar-button" title="Forward" aria-label="Forward" disabled>
            <UiIcon name="ChevronRight" size={16} strokeWidth={2.2} />
          </button>
        </div>

        <div class="finder-toolbar-title">{folderDisplayName}</div>

        <div class="finder-toolbar-actions">
          <div class="finder-view-controls" role="group" aria-label="View mode">
            <button
              class="finder-view-button {viewMode === 'list' ? 'active' : ''}"
              title="List View"
              aria-label="List View"
              onclick={() => (viewMode = 'list')}
            >
              <UiIcon name="List" size={15} strokeWidth={2} />
            </button>
            <button
              class="finder-view-button {viewMode === 'grid' ? 'active' : ''}"
              title="Icon View"
              aria-label="Icon View"
              onclick={() => (viewMode = 'grid')}
            >
              <UiIcon name="LayoutGrid" size={15} strokeWidth={2} />
            </button>
            <button
              class="finder-view-button {viewMode === 'columns' ? 'active' : ''}"
              title="Column View"
              aria-label="Column View"
              onclick={() => (viewMode = 'columns')}
            >
              <UiIcon name="Columns3" size={15} strokeWidth={2} />
            </button>
          </div>
          <button class="finder-toolbar-action" title="Share" aria-label="Share">
            <UiIcon name="Share2" size={15} strokeWidth={1.9} />
          </button>
          <button class="finder-toolbar-action" title="Tags" aria-label="Tags">
            <UiIcon name="Tag" size={15} strokeWidth={1.9} />
          </button>
          <button class="finder-toolbar-action" title="More" aria-label="More">
            <UiIcon name="Ellipsis" size={15} strokeWidth={2} />
          </button>
          <div class="finder-search-container">
            <UiIcon name="Search" size={13} strokeWidth={2} class="finder-search-icon" />
            <input
              type="text"
              placeholder="Search"
              aria-label="Search"
              class="finder-search-input"
              value={searchQuery}
              oninput={(event) => (searchQuery = (event.currentTarget as HTMLInputElement).value)}
            />
          </div>
        </div>
      </div>

      <div
        class="finder-file-area"
        bind:this={fileArea}
        onmousedown={handleFileAreaMouseDown}
        onmousemove={handleFileAreaMouseMove}
        onmouseup={handleFileAreaMouseUp}
        role="presentation"
      >
        {#if isSelecting && selectionBox}
          <div
            class="finder-selection-box"
            style="left:{selectionBox.left}px;top:{selectionBox.top}px;width:{selectionBox.width}px;height:{selectionBox.height}px"
          ></div>
        {/if}

        {#if !isGridView && !isColumnView}
          <div class="finder-column-headers">
            <span class="finder-column-header" style="width:{columnWidths.name}px">Name</span>
            <span class="finder-column-header" style="width:{columnWidths.size}px">Size</span>
            <span class="finder-column-header" style="width:{columnWidths.modified}px">
              Date Modified
            </span>
          </div>
        {/if}

        {#if isGridView}
          <div
            class="finder-grid-container"
            onmousedown={(event) => event.stopPropagation()}
            role="presentation"
          >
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
                    <span class="finder-list-size" style="width:{columnWidths.size}px">
                      {file.size}
                    </span>
                    <span class="finder-list-modified" style="width:{columnWidths.modified}px">
                      {formatDate(file.modified)}
                    </span>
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
    </div>
  </div>
</div>

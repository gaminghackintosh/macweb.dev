<script lang="ts">
  interface Entry {
    name: string;
    size: string;
    modified: string;
    kind: string;
  }

  const locations = [
    { id: 'hard-disk', label: 'Macintosh HD' },
    { id: 'documents', label: 'Documents' },
    { id: 'applications', label: 'Applications' },
    { id: 'desktop', label: 'Desktop' }
  ];

  const contents: Record<string, Entry[]> = {
    'hard-disk': [
      { name: 'Applications', size: '—', modified: 'Today', kind: 'Folder' },
      { name: 'Library', size: '—', modified: 'Yesterday', kind: 'Folder' },
      { name: 'System', size: '—', modified: 'Jan 1, 1991', kind: 'Folder' },
      { name: 'Users', size: '—', modified: 'Today', kind: 'Folder' }
    ],
    documents: [
      { name: 'Read Me', size: '4 KB', modified: 'Today', kind: 'Document' },
      { name: 'Notes', size: '12 KB', modified: 'Yesterday', kind: 'Document' },
      { name: 'Pixel Sketches', size: '38 KB', modified: 'Nov 28', kind: 'Folder' }
    ],
    applications: [
      { name: 'Calculator', size: '72 KB', modified: 'Today', kind: 'Application' },
      { name: 'Finder', size: '128 KB', modified: 'Jan 1, 1991', kind: 'Application' },
      { name: 'Notes', size: '64 KB', modified: 'Today', kind: 'Application' },
      { name: 'Settings', size: '96 KB', modified: 'Yesterday', kind: 'Application' }
    ],
    desktop: [
      { name: 'Project Notes', size: '8 KB', modified: 'Today', kind: 'Document' },
      { name: 'Scrapbook', size: '24 KB', modified: 'Nov 30', kind: 'Document' }
    ]
  };

  let location = $state('hard-disk');
  let view = $state<'list' | 'icons'>('list');
  let selected = $state<string | null>(null);

  const items = $derived(contents[location] ?? []);
  const locationLabel = $derived(locations.find((item) => item.id === location)?.label ?? 'Macintosh HD');
</script>

<div class="classic-app classic-finder">
  <div class="classic-finder__toolbar">
    <span class="classic-finder__path">{locationLabel}</span>
    <div class="classic-finder__views">
      <button
        type="button"
        class:pressed={view === 'icons'}
        onclick={() => (view = 'icons')}
        title="Icon view"
      >Icons</button>
      <button
        type="button"
        class:pressed={view === 'list'}
        onclick={() => (view = 'list')}
        title="List view"
      >List</button>
    </div>
  </div>

  <div class="classic-finder__body">
    <div class="classic-finder__sidebar">
      <div class="classic-finder__side-title">Locations</div>
      {#each locations as item (item.id)}
        <button
          type="button"
          class:selected={location === item.id}
          onclick={() => {
            location = item.id;
            selected = null;
          }}
        >
          <span class="classic-finder__disk" aria-hidden="true"></span>
          {item.label}
        </button>
      {/each}
    </div>

    <div class="classic-finder__content" class:is-icons={view === 'icons'}>
      {#if view === 'list'}
        <div class="classic-finder__row classic-finder__row--head">
          <span>Name</span><span>Size</span><span>Modified</span><span>Kind</span>
        </div>
      {/if}
      {#each items as item (item.name)}
        <button
          type="button"
          class="classic-finder__row"
          class:selected={selected === item.name}
          onclick={() => (selected = item.name)}
          ondblclick={() => {
            if (item.kind === 'Folder' && item.name === 'Applications') location = 'applications';
          }}
        >
          <span>{item.name}</span>
          <span>{item.size}</span>
          <span>{item.modified}</span>
          <span>{item.kind}</span>
        </button>
      {/each}
    </div>
  </div>

  <div class="classic-finder__status">
    {items.length} item{items.length === 1 ? '' : 's'}{selected ? ` · ${selected} selected` : ''}
  </div>
</div>

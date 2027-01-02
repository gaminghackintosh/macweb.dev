<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import { useWindowContext } from '$lib/context/window';

  const ctx = useWindowContext();

  interface Note {
    id: number;
    title: string;
    content: string;
    modified: string;
  }

  const initialNotes: Note[] = [
    {
      id: 1,
      title: 'Developer Life Plan',
      content:
        '# Roadmap 🚀\n\n✔ Learn React\n✔ Understand useEffect (sometimes)\n✔ Stop breaking layouts by 2px\n✔ Build something that looks like Apple UI\n\n🔲 Become rich\n🔲 Sleep 8 hours (optional feature)\n🔲 Stop using console.log as a debugger framework',
      modified: 'Just now'
    },
    {
      id: 2,
      title: 'Debugging Thoughts',
      content:
        "useEffect(() => {\n  // why is this running 17 times?\n  // I didn't change anything\n  // it just started working differently\n}, [])\n\n// 2 hours later:\n// turns out I did change everything",
      modified: 'Yesterday'
    },
    {
      id: 3,
      title: 'Essential Survival Kit',
      content:
        '- Coffee ☕\n- More coffee ☕☕\n- Motivation (not found)\n- npm install --force\n- Hope\n- 1% battery and blind confidence',
      modified: '2 days ago'
    },
    {
      id: 4,
      title: 'JavaScript Summary',
      content:
        'let life = undefined;\n\nsetTimeout(() => {\n  life = null;\n}, 0);\n\nconsole.log(life);\n\n// expected: meaning\n// actual: undefined',
      modified: 'Today'
    },
    {
      id: 5,
      title: 'Developer Philosophy',
      content:
        "If it works — don't touch it.\n\nIf it doesn't work — you didn't touch anything.\n\nIf everything breaks — it's webpack's fault.",
      modified: 'Today'
    },
    {
      id: 6,
      title: 'Git Commit Reality',
      content:
        "feat: added feature\nfix: fixed feature\nchore: touched something I don't understand\nrefactor: moved code around and prayed\n\n// everything works until you push to production",
      modified: 'Today'
    }
  ];

  let notes = $state<Note[]>(initialNotes);
  let activeId = $state(1);

  const activeNote = $derived(notes.find((note) => note.id === activeId));

  function updateContent(content: string) {
    const note = notes.find((item) => item.id === activeId);
    if (!note) return;
    note.content = content;
    note.modified = 'Just now';
  }

  function notePreview(content: string) {
    return content.split('\n').find((line) => line.trim()) || 'Empty note';
  }

  function handleTitleMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (target?.closest('.finder-traffic-light')) return;
    ctx.onTitleMouseDown(event);
  }
</script>

<div class="notes">
  <!-- ── Custom Title Bar ── -->
  <div class="notes-titlebar" onmousedown={handleTitleMouseDown}>
    <div class="notes-traffic-lights finder-traffic-lights">
      <button
        class="finder-traffic-light finder-traffic-light--close"
        onclick={ctx.onClose}
        title={t('Close')}
      ></button>
      <button
        class="finder-traffic-light finder-traffic-light--minimize"
        onclick={ctx.onMinimize}
        title={t('Minimize')}
      ></button>
      <button
        class="finder-traffic-light finder-traffic-light--maximize"
        onclick={ctx.onZoom}
        title={t('Maximize')}
      ></button>
    </div>
    <span class="notes-title">{t("Notes")}</span>
  </div>

  <!-- ── Main Content ── -->
  <div class="notes-body">
    <div class="notes-sidebar">
      <div class="notes-sidebar-header">ALL NOTES — {notes.length}</div>
      <div class="notes-list">
        {#each notes as note (note.id)}
          <div
            class="notes-list-item {activeId === note.id ? 'active' : ''}"
            onclick={() => (activeId = note.id)}
          >
            <div class="notes-item-title">{note.title}</div>
            <div class="notes-item-modified">{note.modified}</div>
            <div class="notes-item-preview">{notePreview(note.content)}</div>
          </div>
        {/each}
      </div>
    </div>

    <div class="notes-editor-panel">
      <div class="notes-editor-header">
        <div class="notes-editor-heading">
          <div class="notes-editor-kicker">Editing note</div>
          <div class="notes-editor-title">{activeNote?.title || 'Untitled Note'}</div>
        </div>
        <div class="notes-editor-date">{activeNote?.modified || ''}</div>
      </div>
      <textarea
        class="notes-editor"
        value={activeNote?.content || ''}
        oninput={(event) => updateContent((event.currentTarget as HTMLTextAreaElement).value)}
        placeholder="Start writing..."></textarea>
    </div>
  </div>
</div>

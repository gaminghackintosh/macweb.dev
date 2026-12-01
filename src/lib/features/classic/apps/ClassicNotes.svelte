<script lang="ts">
  import { browser } from '$app/environment';

  interface Note {
    id: number;
    body: string;
  }

  const STORAGE_KEY = 'classic-notes';

  const starter: Note[] = [
    { id: 1, body: 'Welcome\n\nA small note pad for the System 7 build.' },
    { id: 2, body: 'Ideas\n\nReplace the temporary dock icons with the new artwork.' }
  ];

  function load(): Note[] {
    if (!browser) return starter;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return starter;
      const parsed = JSON.parse(raw) as Note[];
      return Array.isArray(parsed) && parsed.length ? parsed : starter;
    } catch {
      return starter;
    }
  }

  const initialNotes = load();
  let notes = $state<Note[]>(initialNotes);
  let activeId = $state(initialNotes[0]?.id ?? 1);

  const activeNote = $derived(notes.find((note) => note.id === activeId));
  const titleOf = (body: string) => body.split('\n')[0]?.trim() || 'Untitled Note';

  $effect(() => {
    if (!browser) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  });

  function addNote() {
    const id = Date.now();
    notes = [{ id, body: 'New Note\n\n' }, ...notes];
    activeId = id;
  }

  function updateBody(value: string) {
    const note = notes.find((item) => item.id === activeId);
    if (note) note.body = value;
  }

  function deleteNote() {
    if (notes.length === 1) {
      notes = [{ id: Date.now(), body: 'New Note\n\n' }];
      activeId = notes[0].id;
      return;
    }
    notes = notes.filter((note) => note.id !== activeId);
    activeId = notes[0].id;
  }
</script>

<div class="classic-app classic-notes">
  <div class="classic-notes__list">
    <div class="classic-notes__actions">
      <button type="button" onclick={addNote}>New Note</button>
      <button type="button" onclick={deleteNote}>Delete</button>
    </div>
    {#each notes as note (note.id)}
      <button
        type="button"
        class="classic-notes__item"
        class:selected={note.id === activeId}
        onclick={() => (activeId = note.id)}
      >
        <strong>{titleOf(note.body)}</strong>
        <span>{note.body.split('\n').slice(1).join(' ').trim() || 'Empty note'}</span>
      </button>
    {/each}
  </div>
  <div class="classic-notes__editor">
    <textarea
      aria-label="Note text"
      value={activeNote?.body ?? ''}
      oninput={(event) => updateBody(event.currentTarget.value)}
      spellcheck="false"
    ></textarea>
  </div>
</div>

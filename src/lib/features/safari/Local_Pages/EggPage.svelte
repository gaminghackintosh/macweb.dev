<script lang="ts">
  import { onDestroy } from 'svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
interface Props {
    egg: string;
    onNavigate: (command: string) => void;
  }

  interface EggLink {
    command: string;
    label: string;
    emoji: string;
  }

  let { egg, onNavigate }: Props = $props();

  const EGGS: EggLink[] = [
    { command: 'secret', label: 'Secret Commands', emoji: '🍳' },
    { command: 'answer', label: 'The Answer', emoji: '🔢' },
    { command: 'matrix', label: 'Matrix', emoji: '🟩' },
    { command: 'konami', label: 'Konami Code', emoji: '🎮' },
    { command: 'hello', label: 'Hello', emoji: '👋' },
    { command: 'sudo', label: 'Sudo', emoji: '🔐' },
    { command: 'dance', label: 'Dance', emoji: '🕺' },
    { command: 'time', label: 'Time', emoji: '🕰️' },
    { command: 'dice', label: 'Dice', emoji: '🎲' },
    { command: '404', label: 'Lost Page', emoji: '🧭' },
    { command: 'view-source', label: 'View Source', emoji: '📄' }
  ];

  const MATRIX_COLUMNS = Array.from({ length: 18 }, (_, column) => {
    const seed = (column + 1) * 7919;
    const glyphs = 'アイウエオカキクケコサシスセソ01MACWEB';
    return Array.from({ length: 18 }, (_, row) => glyphs[(seed + row * 13) % glyphs.length]).join('');
  });

  let clock = $state('');
  let die = $state(4);
  let rolling = $state(false);
  let rollTimer: ReturnType<typeof setTimeout> | null = null;

  const greeting = $derived(
    new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'
  );

  $effect(() => {
    clock = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  });

  function rollDice() {
    if (rollTimer) clearTimeout(rollTimer);
    rolling = true;
    rollTimer = setTimeout(() => {
      die = Math.floor(Math.random() * 6) + 1;
      rolling = false;
      rollTimer = null;
    }, 320);
  }

  onDestroy(() => {
    if (rollTimer) clearTimeout(rollTimer);
  });
</script>

<div class="sf-egg">
  {#if egg === 'secret'}
    <div class="sf-egg__card sf-egg__card--wide">
      <div class="sf-egg__emoji">🍳</div>
      <h1>Secret Commands</h1>
      <p>You found the list. Type any of these in the address bar.</p>
      <div class="sf-egg__links">
        {#each EGGS.filter((item) => item.command !== 'secret') as item (item.command)}
          <button onclick={() => onNavigate(item.command)}>
            <span>{item.emoji}</span>
            <strong>{item.label}</strong>
            <code>{item.command}</code>
          </button>
        {/each}
      </div>
      <p class="sf-egg__hint">Hint: try ↑ ↑ ↓ ↓ ← → ← → B A in the address bar.</p>
    </div>
  {:else if egg === 'answer'}
    <div class="sf-egg__card sf-egg__card--answer">
      <div class="sf-egg__emoji">🔢</div>
      <div class="sf-egg__answer">42</div>
      <h1>The Answer</h1>
      <p>To Life, the Universe, and Everything. Now you just need the question.</p>
    </div>
  {:else if egg === 'matrix'}
    <div class="sf-egg__matrix">
      {#each MATRIX_COLUMNS as column, i (i)}
        <span class="sf-egg__matrix-col" style={`animation-delay: -${(i * 0.37) % 4}s; animation-duration: ${3 + (i % 5) * 0.6}s`}>
          {column}{column}
        </span>
      {/each}
      <div class="sf-egg__matrix-label"><UiIcon name="Sparkles" size={14} /> Follow the white rabbit</div>
    </div>
  {:else if egg === 'konami'}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji">🎮</div>
      <h1>Konami Code Accepted</h1>
      <p>30 lives granted. Use them wisely.</p>
      <div class="sf-egg__code">↑ ↑ ↓ ↓ ← → ← → B A</div>
      <div class="sf-egg__confetti" aria-hidden="true">
        {#each ['🍎', '⭐', '🎲', '🍕', '🚀', '🐱', '💎', '🎮'] as icon, i (i)}
          <span style={`--i:${i}`}>{icon}</span>
        {/each}
      </div>
    </div>
  {:else if egg === 'hello'}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji">👋</div>
      <h1>{greeting}!</h1>
      <p>Welcome to macweb.dev — a little piece of macOS living in your browser.</p>
      <button class="sf-egg__btn" onclick={() => onNavigate('secret')}>
        Show me secrets <UiIcon name="ArrowRight" size={14} />
      </button>
    </div>
  {:else if egg === 'sudo'}
    <div class="sf-egg__card sf-egg__terminal">
      <div class="sf-egg__terminal-bar"><span></span><span></span><span></span><strong>bash</strong></div>
      <pre><span class="sf-egg__prompt">guest@macweb ~ %</span> sudo su
Password:
<span class="sf-egg__error">guest is not in the sudoers file. This incident has been reported.</span>
<span class="sf-egg__prompt">guest@macweb ~ %</span> <span class="sf-egg__cursor">▋</span></pre>
    </div>
  {:else if egg === 'dance'}
    <div class="sf-egg__card sf-egg__dance">
      <h1>Nobody: </h1>
      <div class="sf-egg__dancers">
        {#each ['🕺', '💃', '🕺', '💃', '🕺'] as dancer, i (i)}
          <span style={`--i:${i}`}>{dancer}</span>
        {/each}
      </div>
      <p>Everybody: <span class="sf-egg__now">dance now</span></p>
    </div>
  {:else if egg === 'time'}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji">🕰️</div>
      <h1>Local Time</h1>
      <div class="sf-egg__clock">{clock || '--:--:--'}</div>
      <p>{new Date().toDateString()}</p>
    </div>
  {:else if egg === 'dice'}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji"><UiIcon name="Dices" size={34} /></div>
      <h1>Feeling lucky?</h1>
      <div class={`sf-egg__die${rolling ? ' sf-egg__die--rolling' : ''}`}>{die}</div>
      <button class="sf-egg__btn" onclick={rollDice} disabled={rolling}>Roll the dice</button>
    </div>
  {:else if egg === '404'}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji"><UiIcon name="Compass" size={38} /></div>
      <div class="sf-egg__answer">404</div>
      <h1>This page took a vacation</h1>
      <p>It might have been here a moment ago. Try the Start Page instead.</p>
      <button class="sf-egg__btn" onclick={() => onNavigate('')}>Go to Start Page</button>
    </div>
  {:else if egg === 'view-source'}
    <div class="sf-egg__card sf-egg__card--wide">
      <div class="sf-egg__emoji">📄</div>
      <h1>View Source</h1>
      <pre class="sf-egg__source"><span class="sf-egg__tag">&lt;!DOCTYPE html&gt;</span>
<span class="sf-egg__tag">&lt;html&gt;</span>
  <span class="sf-egg__tag">&lt;body&gt;</span>
    <span class="sf-egg__comment">&lt;!-- made with curiosity + Svelte 5 --&gt;</span>
    <span class="sf-egg__tag">&lt;h1&gt;</span>Hello, world<span class="sf-egg__tag">&lt;/h1&gt;</span>
    <span class="sf-egg__tag">&lt;script&gt;</span>
      console.log(<span class="sf-egg__string">"42"</span>);
    <span class="sf-egg__tag">&lt;/script&gt;</span>
  <span class="sf-egg__tag">&lt;/body&gt;</span>
<span class="sf-egg__tag">&lt;/html&gt;</span></pre>
      <p class="sf-egg__hint"><UiIcon name="ShieldCheck" size={13} /> Nothing dangerous here, promise.</p>
    </div>
  {:else}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji">🥚</div>
      <h1>Hidden egg</h1>
      <p>Type <code>secret</code> to see everything hidden in this browser.</p>
    </div>
  {/if}
</div>

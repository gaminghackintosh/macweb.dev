<script lang="ts">
  import { onDestroy } from 'svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import errorPageImage from '$lib/assets/icons/error-page/favicons/error-icon.png';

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
    return Array.from({ length: 18 }, (_, row) => glyphs[(seed + row * 13) % glyphs.length]).join(
      ''
    );
  });

  let clock = $state('');
  let die = $state(4);
  let rolling = $state(false);
  let rollTimer: ReturnType<typeof setTimeout> | null = null;

  const greeting = $derived(
    new Date().getHours() < 12
      ? 'Good morning'
      : new Date().getHours() < 18
        ? 'Good afternoon'
        : 'Good evening'
  );

  $effect(() => {
    clock = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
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
        <span
          class="sf-egg__matrix-col"
          style={`animation-delay: -${(i * 0.37) % 4}s; animation-duration: ${3 + (i % 5) * 0.6}s`}
        >
          {column}{column}
        </span>
      {/each}
      <div class="sf-egg__matrix-label">
        <UiIcon name="Sparkles" size={14} /> Follow the white rabbit
      </div>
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
      <div class="sf-egg__terminal-bar">
        <span></span><span></span><span></span><strong>bash</strong>
      </div>
      <pre><span class="sf-egg__prompt">guest@macweb ~ %</span> sudo su
Password:
<span class="sf-egg__error">guest is not in the sudoers file. This incident has been reported.</span
        >
<span class="sf-egg__prompt">guest@macweb ~ %</span> <span class="sf-egg__cursor">▋</span></pre>
    </div>
  {:else if egg === 'dance'}
    <div class="sf-egg__card sf-egg__dance">
      <h1>Nobody:</h1>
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
    <div class="sf-egg__error-page">
      <div class="sf-egg__error-code">diagnostic / 404</div>
      <section class="sf-egg__error-card">
        <div class="sf-egg__error-chrome">
          <span></span><span></span><span></span><code>macweb://404</code>
        </div>
        <div class="sf-egg__error-badge">STATUS 404 · NOT FOUND</div>
        <h1>signal<br />lost</h1>
        <code class="sf-egg__error-path">macweb://404</code>
        <div class="sf-egg__error-image">
          <img src={errorPageImage} alt="Sad Finder icon" />
        </div>
        <p class="sf-egg__error-message">The requested signal is outside the current map.</p>
        <p class="sf-egg__error-caption">The system is intact. The route is not.</p>
        <div class="sf-egg__error-actions">
          <button onclick={() => onNavigate('')}>return to desktop</button>
          <button onclick={() => onNavigate('about')}>open macweb</button>
        </div>
      </section>
      <aside class="sf-egg__error-aside">
        <span>navigation assist</span>
        <strong>The address exists outside this desktop environment.</strong>
        <p>Use the Start Page or keep exploring local macweb destinations.</p>
      </aside>
    </div>
  {:else if egg === 'view-source'}
    <div class="sf-egg__card sf-egg__card--wide">
      <div class="sf-egg__emoji">📄</div>
      <h1>View Source</h1>
      <pre class="sf-egg__source"><span class="sf-egg__tag">&lt;!DOCTYPE html&gt;</span>
<span class="sf-egg__tag">&lt;html&gt;</span>
  <span class="sf-egg__tag">&lt;body&gt;</span>
    <span class="sf-egg__comment">&lt;!-- made with curiosity + Svelte 5 --&gt;</span>
    <span class="sf-egg__tag">&lt;h1&gt;</span>Hello, world<span class="sf-egg__tag"
          >&lt;/h1&gt;</span
        >
    <span class="sf-egg__tag">&lt;script&gt;</span>
      console.log(<span class="sf-egg__string">"42"</span>);
    <span class="sf-egg__tag">&lt;/script&gt;</span>
  <span class="sf-egg__tag">&lt;/body&gt;</span>
<span class="sf-egg__tag">&lt;/html&gt;</span></pre>
      <p class="sf-egg__hint">
        <UiIcon name="ShieldCheck" size={13} /> Nothing dangerous here, promise.
      </p>
    </div>
  {:else}
    <div class="sf-egg__card">
      <div class="sf-egg__emoji">🥚</div>
      <h1>Hidden egg</h1>
      <p>Type <code>secret</code> to see everything hidden in this browser.</p>
    </div>
  {/if}
</div>

<style>
  .sf-egg__error-page {
    --error-ink: #172b4d;
    --error-muted: #52647f;
    display: grid;
    grid-template-columns: minmax(90px, 0.45fr) minmax(250px, 330px) minmax(150px, 0.8fr);
    gap: 24px;
    align-items: center;
    min-height: 100%;
    padding: 34px clamp(18px, 5vw, 64px);
    box-sizing: border-box;
    background:
      radial-gradient(circle at 70% 12%, rgba(53, 93, 155, 0.16), transparent 30%), #dbe3e8;
    color: var(--error-ink);
  }

  .sf-egg__error-code,
  .sf-egg__error-chrome,
  .sf-egg__error-badge,
  .sf-egg__error-path,
  .sf-egg__error-aside > span {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .sf-egg__error-code {
    align-self: start;
    color: var(--error-muted);
    font-size: 10px;
  }

  .sf-egg__error-card {
    padding: 24px 26px 18px;
    border: 1px solid rgba(23, 43, 77, 0.18);
    border-radius: 18px;
    background: rgba(247, 248, 244, 0.9);
    box-shadow:
      12px 22px 42px rgba(23, 43, 77, 0.2),
      0 2px 4px rgba(23, 43, 77, 0.12);
    transform: rotate(0.8deg);
  }

  .sf-egg__error-chrome {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: -24px -26px 20px;
    padding: 10px 15px;
    border-bottom: 1px solid rgba(23, 43, 77, 0.18);
    border-radius: 18px 18px 0 0;
    color: var(--error-muted);
    font-size: 9px;
  }

  .sf-egg__error-chrome span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #7c3aed;
  }

  .sf-egg__error-chrome span:nth-child(2) {
    background: #2f80ed;
  }
  .sf-egg__error-chrome span:nth-child(3) {
    background: #52b788;
  }
  .sf-egg__error-chrome code {
    margin-left: auto;
  }

  .sf-egg__error-badge {
    color: #7c3aed;
    font-size: 10px;
    font-weight: 700;
  }

  .sf-egg__error-card h1 {
    margin: 5px 0 8px;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(3.8rem, 7vw, 5.4rem);
    font-style: italic;
    letter-spacing: -0.1em;
    line-height: 0.78;
  }

  .sf-egg__error-path {
    display: block;
    overflow: hidden;
    margin-bottom: 12px;
    color: var(--error-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sf-egg__error-image {
    overflow: hidden;
    border: 1px solid rgba(23, 43, 77, 0.18);
    border-radius: 10px;
    background: #cbd5db;
  }

  .sf-egg__error-image img {
    display: block;
    width: 100%;
    height: 170px;
    object-fit: cover;
    filter: grayscale(1) contrast(1.08);
    mix-blend-mode: multiply;
  }

  .sf-egg__error-message {
    margin: 14px 0 5px;
    font-size: 13px;
    font-weight: 700;
  }

  .sf-egg__error-caption,
  .sf-egg__error-aside p {
    margin: 0;
    color: var(--error-muted);
    font-size: 11px;
    line-height: 1.45;
  }

  .sf-egg__error-actions {
    display: flex;
    gap: 8px;
    margin-top: 18px;
  }

  .sf-egg__error-actions button {
    padding: 8px 10px;
    border: 1px solid var(--error-ink);
    border-radius: 6px;
    background: transparent;
    color: var(--error-ink);
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    cursor: pointer;
  }

  .sf-egg__error-actions button:first-child {
    background: var(--error-ink);
    color: #f7f8f4;
  }

  .sf-egg__error-aside {
    align-self: end;
    max-width: 250px;
  }

  .sf-egg__error-aside > span {
    color: var(--error-muted);
    font-size: 10px;
  }

  .sf-egg__error-aside strong {
    display: block;
    margin: 16px 0;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 20px;
    font-style: italic;
    line-height: 1.1;
  }

  @media (max-width: 700px) {
    .sf-egg__error-page {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 18px;
      padding: 24px 16px 32px;
    }

    .sf-egg__error-card {
      width: min(100%, 360px);
      margin: 0 auto;
      box-sizing: border-box;
    }
    .sf-egg__error-image img {
      height: min(48vw, 170px);
    }
    .sf-egg__error-aside {
      max-width: 360px;
      margin: 0 auto;
    }
  }
</style>

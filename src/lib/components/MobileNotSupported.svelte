<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  type MiniApp = 'home' | 'terminal' | 'notes' | 'about';

  let activeApp = $state<MiniApp>('home');
  let copied = $state(false);
  let shared = $state(false);
  let currentTime = $state('');

  // ── Quick Notes State ──────────────────────────────────
  const STORAGE_KEY = 'macweb_mobile_quick_note';
  let noteText = $state('Ideas for macweb.dev:\n• Learn Svelte 5\n•');
  let noteSaved = $state(false);

  // ── Quick Terminal State ───────────────────────────────
  interface TermLine {
    type: 'cmd' | 'out';
    text: string;
  }

  let termInput = $state('');
  let termHistory = $state<TermLine[]>([
    { type: 'out', text: 'macweb.dev Companion Shell v2.0 (mobile-arm64)' },
    { type: 'out', text: 'Tap a command below or type "help"' }
  ]);

  const quickCommands = ['neofetch', 'whoami', 'ls apps', 'date'];

  const resetTimers = new Set<ReturnType<typeof setTimeout>>();

  function scheduleReset(reset: () => void, ms = 2200) {
    const timer = setTimeout(() => {
      resetTimers.delete(timer);
      reset();
    }, ms);
    resetTimers.add(timer);
  }

  function updateClock() {
    const now = new Date();
    currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  onMount(() => {
    updateClock();
    const clockInterval = setInterval(updateClock, 15000);

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) noteText = saved;
    } catch {
      // ignore
    }

    return () => clearInterval(clockInterval);
  });

  onDestroy(() => {
    for (const timer of resetTimers) clearTimeout(timer);
    resetTimers.clear();
  });

  function handleNoteInput(e: Event) {
    const value = (e.currentTarget as HTMLTextAreaElement).value;
    noteText = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
      noteSaved = true;
      scheduleReset(() => (noteSaved = false), 1400);
    } catch {
      // ignore
    }
  }

  function runCommand(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;

    const next: TermLine[] = [...termHistory, { type: 'cmd', text: cmd }];
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      termHistory = [];
      termInput = '';
      return;
    } else if (lower === 'help') {
      next.push({
        type: 'out',
        text: 'Available: neofetch, whoami, ls apps, date, clear'
      });
    } else if (lower === 'whoami') {
      next.push({
        type: 'out',
        text: 'guest@macweb.dev (iOS Companion Session)'
      });
    } else if (lower === 'ls apps' || lower === 'ls') {
      next.push({
        type: 'out',
        text: 'Finder.app  Terminal.app  Notes.app  Settings.app  Safari.app'
      });
    } else if (lower === 'date') {
      next.push({
        type: 'out',
        text: new Date().toUTCString()
      });
    } else if (lower === 'neofetch') {
      next.push(
        { type: 'out', text: 'OS: macOS Tahoe Web Edition (Svelte 5)' },
        { type: 'out', text: 'Mode: Mobile Companion (< 1024px)' },
        { type: 'out', text: 'Author: marivessence · macweb.dev' }
      );
    } else {
      next.push({
        type: 'out',
        text: `zsh: command not found: ${cmd}`
      });
    }

    termHistory = next.slice(-10);
    termInput = '';
  }

  function copyLink() {
    navigator.clipboard?.writeText(window.location.href);
    copied = true;
    scheduleReset(() => (copied = false));
  }

  async function shareLink() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'macweb.dev',
          text: 'Open macweb.dev on a Mac or desktop browser',
          url: window.location.href
        });
      } else {
        navigator.clipboard?.writeText(window.location.href);
      }
      shared = true;
      scheduleReset(() => (shared = false));
    } catch {
      return;
    }
  }

  const miniApps: Array<{
    id: Exclude<MiniApp, 'home'>;
    icon: IconName;
    name: string;
    desc: string;
    tint: string;
  }> = [
    {
      id: 'terminal',
      icon: 'TerminalSquare',
      name: 'Quick Terminal',
      desc: 'Run live shell commands right now',
      tint: '#30d158'
    },
    {
      id: 'notes',
      icon: 'List',
      name: 'Scratchpad Notes',
      desc: 'Jot down notes saved in your browser',
      tint: '#ffd60a'
    },
    {
      id: 'about',
      icon: 'Monitor',
      name: 'About This Mac',
      desc: 'System specs, stack & repository',
      tint: '#0a84ff'
    }
  ];
</script>

<div class="mns-backdrop">
  <div class="mns-ambient" aria-hidden="true"></div>

  <div class="mns-phone-frame" role="dialog" aria-modal="true" aria-labelledby="mns-heading">
    <!-- iOS-style top status bar -->
    <div class="mns-statusbar" aria-hidden="true">
      <span class="mns-time">{currentTime || '09:41'}</span>
      <div class="mns-island">
        <span class="mns-island-dot"></span>
        <span>Companion</span>
      </div>
      <span class="mns-status-badge">iOS</span>
    </div>

    {#if activeApp === 'home'}
      <!-- ── HOME / CONTINUITY VIEW ───────────────────────── -->
      <div class="mns-view">
        <header class="mns-hero">
          <div class="mns-app-icon" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
              <defs>
                <linearGradient
                  id="iosIconBg"
                  x1="32"
                  y1="0"
                  x2="32"
                  y2="64"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stop-color="#2C2C2E" />
                  <stop offset="100%" stop-color="#161618" />
                </linearGradient>
                <linearGradient
                  id="iosScreenGlow"
                  x1="14"
                  y1="14"
                  x2="50"
                  y2="44"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stop-color="#5AC8FA" stop-opacity="0.4" />
                  <stop offset="100%" stop-color="#0A84FF" stop-opacity="0.2" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#iosIconBg)" />
              <rect
                x="2.5"
                y="2.5"
                width="59"
                height="59"
                rx="14.5"
                stroke="white"
                stroke-opacity="0.16"
              />
              <rect
                x="13"
                y="14"
                width="38"
                height="30"
                rx="5.5"
                fill="url(#iosScreenGlow)"
                stroke="white"
                stroke-opacity="0.26"
              />
              <circle cx="17.5" cy="18.2" r="1.15" fill="white" fill-opacity="0.55" />
              <circle cx="21" cy="18.2" r="1.15" fill="white" fill-opacity="0.35" />
              <circle cx="24.5" cy="18.2" r="1.15" fill="white" fill-opacity="0.2" />
              <rect
                x="20"
                y="48"
                width="24"
                height="4.5"
                rx="2.25"
                fill="white"
                fill-opacity="0.28"
              />
            </svg>
          </div>

          <h1 id="mns-heading" class="mns-title">Full Desktop Needs a Mac</h1>
          <p class="mns-subtitle">
            Multi-window macOS requires a screen ≥ 1024 px — but you can still use built-in
            companion tools right here.
          </p>
        </header>

        <!-- Interactive Mini-Apps Launcher -->
        <section class="mns-section" aria-label="Available mobile tools">
          <div class="mns-section-label">AVAILABLE ON MOBILE</div>
          <div class="mns-group">
            {#each miniApps as app (app.id)}
              <button type="button" class="mns-app-row" onclick={() => (activeApp = app.id)}>
                <span class="mns-app-badge" style="--app-tint: {app.tint}" aria-hidden="true">
                  <UiIcon name={app.icon} size={17} strokeWidth={2} />
                </span>
                <span class="mns-app-info">
                  <span class="mns-app-name">{app.name}</span>
                  <span class="mns-app-desc">{app.desc}</span>
                </span>
                <span class="mns-chevron" aria-hidden="true">
                  <UiIcon name="ChevronRight" size={16} strokeWidth={2} />
                </span>
              </button>
            {/each}
          </div>
        </section>

        <!-- Handoff / Desktop Link -->
        <section class="mns-section" aria-label="Continue on desktop">
          <div class="mns-section-label">HANDOFF TO DESKTOP</div>
          <div class="mns-handoff-row">
            <button
              type="button"
              class="mns-btn mns-btn--primary"
              class:is-done={copied}
              onclick={copyLink}
            >
              {#if copied}
                <UiIcon name="Check" size={15} strokeWidth={2.2} />
                <span>Link Copied</span>
              {:else}
                <UiIcon name="Copy" size={15} strokeWidth={1.9} />
                <span>Copy Link</span>
              {/if}
            </button>

            <button
              type="button"
              class="mns-btn mns-btn--secondary"
              onclick={shareLink}
              aria-label="Send link to another device"
            >
              <UiIcon name="Share2" size={15} strokeWidth={1.9} />
              <span>{shared ? 'Sent' : 'Send'}</span>
            </button>
          </div>
        </section>
      </div>
    {:else if activeApp === 'terminal'}
      <!-- ── MINI TERMINAL VIEW ───────────────────────────── -->
      <div class="mns-view">
        <div class="mns-nav">
          <button type="button" class="mns-back" onclick={() => (activeApp = 'home')}>
            <UiIcon name="ChevronLeft" size={18} strokeWidth={2.2} />
            <span>Back</span>
          </button>
          <span class="mns-nav-title">Terminal</span>
          <button type="button" class="mns-nav-action" onclick={() => runCommand('clear')}>
            Clear
          </button>
        </div>

        <div class="mns-terminal-box" role="log" aria-live="polite">
          {#each termHistory as line, i (i)}
            <div class="mns-term-line" class:is-cmd={line.type === 'cmd'}>
              {#if line.type === 'cmd'}
                <span class="mns-prompt">~ %</span>
              {/if}
              <span>{line.text}</span>
            </div>
          {/each}
        </div>

        <div class="mns-chips">
          {#each quickCommands as cmd (cmd)}
            <button type="button" class="mns-chip" onclick={() => runCommand(cmd)}>
              {cmd}
            </button>
          {/each}
        </div>

        <form
          class="mns-term-form"
          onsubmit={(e) => {
            e.preventDefault();
            runCommand(termInput);
          }}
        >
          <span class="mns-prompt">~ %</span>
          <input
            type="text"
            class="mns-term-input"
            placeholder="Type a command..."
            bind:value={termInput}
            autocapitalize="off"
            autocomplete="off"
            spellcheck="false"
          />
          <button type="submit" class="mns-term-run">Run</button>
        </form>
      </div>
    {:else if activeApp === 'notes'}
      <!-- ── MINI NOTES VIEW ──────────────────────────────── -->
      <div class="mns-view">
        <div class="mns-nav">
          <button type="button" class="mns-back" onclick={() => (activeApp = 'home')}>
            <UiIcon name="ChevronLeft" size={18} strokeWidth={2.2} />
            <span>Back</span>
          </button>
          <span class="mns-nav-title">Quick Notes</span>
          <span class="mns-saved-pill" class:visible={noteSaved}>Saved</span>
        </div>

        <textarea
          class="mns-notes-area"
          value={noteText}
          oninput={handleNoteInput}
          placeholder="Write a quick note..."
          rows="8"></textarea>

        <p class="mns-hint">Automatically stored locally in your mobile browser.</p>
      </div>
    {:else if activeApp === 'about'}
      <!-- ── ABOUT THIS MAC VIEW ──────────────────────────── -->
      <div class="mns-view">
        <div class="mns-nav">
          <button type="button" class="mns-back" onclick={() => (activeApp = 'home')}>
            <UiIcon name="ChevronLeft" size={18} strokeWidth={2.2} />
            <span>Back</span>
          </button>
          <span class="mns-nav-title">About This Mac</span>
          <span class="mns-nav-spacer"></span>
        </div>

        <div class="mns-about-card">
          <div class="mns-about-name">macweb.dev</div>
          <div class="mns-about-ver">macOS Tahoe · Web Edition</div>

          <div class="mns-specs-table">
            <div class="mns-spec-item">
              <span>Framework</span>
              <span>Svelte 5 (Runes) + TS</span>
            </div>
            <div class="mns-spec-item">
              <span>Desktop Min Width</span>
              <span>1024 px</span>
            </div>
            <div class="mns-spec-item">
              <span>Author</span>
              <span>marivessence</span>
            </div>
          </div>
        </div>

        <a
          href="https://github.com/gaminghackintosh/macweb.dev"
          target="_blank"
          rel="noopener noreferrer"
          class="mns-btn mns-btn--secondary mns-link-btn"
        >
          <UiIcon name="ExternalLink" size={15} strokeWidth={1.9} />
          <span>View Source on GitHub</span>
        </a>
      </div>
    {/if}

    <div class="mns-home-indicator" aria-hidden="true"></div>
  </div>
</div>

<script lang="ts">
  import { onMount } from 'svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import { useWindowContext } from '$lib/context/window';
  import { githubStatus } from '$lib/stores/githubStatus.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';

  interface Props {
    openApp?: (appId: string) => void;
  }

  interface TerminalEntry {
    id: number;
    type: 'output' | 'prompt';
    text: string;
    segments: AnsiSegment[];
  }

  type TerminalEntryInput = Omit<TerminalEntry, 'id' | 'segments'>;

  interface AnsiSegment {
    text: string;
    color?: string;
    background?: string;
  }

  interface CommandResult {
    clear: boolean;
    lines: string[];
  }

  let { openApp }: Props = $props();

  const ctx = useWindowContext();

  const FORTUNES = [
    'The best way to predict the future is to invent it.',
    'When in doubt, use brute force.',
    'Start small, think big.',
    'The code is not the problem. The comment is.',
    'sudo make me a sandwich.',
    "git commit -m 'Fixed everything'",
    'The only thing constant in life is change... and bugs.'
  ];

  const randomMatrixString = (length = 20) => {
    const chars = '01アイウエオカキクケコサシスセソタチツテト';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  };

  // ─── ANSI PARSER ────────────────────────────────────────────────────

  const ANSI_COLOR_DARK: Record<string, string | undefined> = {
    '30': '#1d1d1f',
    '31': '#ff5f56',
    '32': '#27c93f',
    '33': '#ffbd2e',
    '34': '#0a84ff',
    '35': '#bf5af2',
    '36': '#5ac8fa',
    '37': '#f2f2f7'
  };

  const ANSI_COLOR_LIGHT: Record<string, string | undefined> = {
    ...ANSI_COLOR_DARK,
    '37': '#282a36'
  };

  const ANSI_BACKGROUND_MAP: Record<string, string | undefined> = {
    '40': '#000000',
    '41': '#ff5f56',
    '42': '#27c93f',
    '43': '#ffbd2e',
    '44': '#0a84ff',
    '45': '#bf5af2',
    '46': '#5ac8fa',
    '47': '#f2f2f7'
  };

  const ANSI_LEVELS = [0, 95, 135, 175, 215, 255];

  const parseAnsi = (text: string): AnsiSegment[] => {
    const isLight =
      typeof document !== 'undefined' && document.documentElement.classList.contains('light-theme');
    const ansiColorMap = isLight ? ANSI_COLOR_LIGHT : ANSI_COLOR_DARK;
    const ansiBackgroundMap = ANSI_BACKGROUND_MAP;

    const ansi256 = (code: string): string | undefined => {
      const value = Number(code);
      if (!Number.isInteger(value) || value < 16 || value > 255) return undefined;
      if (value >= 232) {
        const gray = 8 + (value - 232) * 10;
        return `rgb(${gray}, ${gray}, ${gray})`;
      }
      const cube = value - 16;
      const r = ANSI_LEVELS[Math.floor(cube / 36)] ?? 0;
      const g = ANSI_LEVELS[Math.floor((cube % 36) / 6)] ?? 0;
      const b = ANSI_LEVELS[cube % 6] ?? 0;
      return `rgb(${r}, ${g}, ${b})`;
    };

    const ansiTrueColor = (code: string): string | undefined => {
      const parts = code.split(';').map(Number);
      if (parts.length !== 3 || parts.some((v) => !Number.isInteger(v) || v < 0 || v > 255)) {
        return undefined;
      }
      return `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`;
    };

    const ansiEscape = '\x1b';
    const segments: AnsiSegment[] = [];
    let currentColor: string | undefined;
    let currentBackground: string | undefined;
    let buffer = '';

    const flush = () => {
      if (buffer.length === 0) return;
      segments.push({ text: buffer, color: currentColor, background: currentBackground });
      buffer = '';
    };

    for (let i = 0; i < text.length; i++) {
      if (text[i] === ansiEscape && text[i + 1] === '[') {
        const endIdx = text.indexOf('m', i + 2);
        if (endIdx === -1) {
          buffer += text[i];
          continue;
        }

        flush();

        const code = text.slice(i + 2, endIdx);
        if (code === '0') {
          currentColor = undefined;
          currentBackground = undefined;
        } else if (code === '39') {
          currentColor = undefined;
        } else if (code === '49') {
          currentBackground = undefined;
        } else if (code.startsWith('38;5;')) {
          currentColor = ansi256(code.slice(5));
        } else if (code.startsWith('48;5;')) {
          currentBackground = ansi256(code.slice(5));
        } else if (code.startsWith('38;2;')) {
          currentColor = ansiTrueColor(code.slice(5));
        } else if (code.startsWith('48;2;')) {
          currentBackground = ansiTrueColor(code.slice(5));
        } else if (ansiColorMap[code] !== undefined) {
          currentColor = ansiColorMap[code];
        } else if (ansiBackgroundMap[code] !== undefined) {
          currentBackground = ansiBackgroundMap[code];
        }

        i = endIdx;
        continue;
      }
      buffer += text[i];
    }

    flush();
    return segments;
  };

  const segmentStyle = (segment: AnsiSegment): string =>
    [
      segment.color ? `color: ${segment.color}` : '',
      segment.background ? `background-color: ${segment.background}` : ''
    ]
      .filter(Boolean)
      .join('; ');

  let nextEntryId = 0;
  const createEntry = (entry: TerminalEntryInput): TerminalEntry => ({
    ...entry,
    id: nextEntryId++,
    segments: parseAnsi(entry.text)
  });

  let history = $state<TerminalEntry[]>(
    (
      [
        {
          type: 'output',
          text: `\x1b[33mLast login:\x1b[0m ${new Date().toDateString()} on ttys001`
        },
        { type: 'output', text: '' },
        { type: 'output', text: '\x1b[32mWelcome to macweb.dev terminal!\x1b[0m' },
        { type: 'output', text: 'Type "help" for available commands.' },
        { type: 'output', text: '' }
      ] as TerminalEntryInput[]
    ).map(createEntry)
  );

  const MAX_HISTORY = 200;
  const appendHistory = (entries: TerminalEntryInput[]) => {
    history = [...history, ...entries.map(createEntry)].slice(-MAX_HISTORY);
  };

  let input = $state('');
  let cmdHistory = $state<string[]>([]);
  let cmdIdx = $state(-1);

  let matrixInterval: ReturnType<typeof setInterval> | null = null;

  let gitLogLines = $state<string[]>([]);
  let gitLogLoading = $state(true);
  let gitLogError = $state<string | null>(null);

  let bottomEl = $state<HTMLDivElement | null>(null);
  let inputEl = $state<HTMLInputElement | null>(null);

  let scrollFrame = 0;
  $effect(() => {
    if (history.length === 0) return;
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const body = bottomEl?.closest('.terminal-window-body') as HTMLElement | null;
      if (body) body.scrollTop = body.scrollHeight;
    });
    return () => cancelAnimationFrame(scrollFrame);
  });

  onMount(() => {
    inputEl?.focus();

    const controller = new AbortController();
    async function fetchGitLog() {
      try {
        const response = await fetch(
          'https://api.github.com/repos/gaminghackintosh/macweb.dev/commits?sha=svelte-new&per_page=10',
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
        const commits: any[] = await response.json();
        const lines = commits.flatMap((commit) => {
          const author = commit.commit.author || {};
          const date = author.date ? new Date(author.date) : new Date();
          const message = commit.commit.message?.split('\n')[0] || '(no commit message)';
          return [
            `\x1b[33mcommit ${commit.sha.slice(0, 7)}\x1b[0m`,
            `Author: ${author.name || 'Unknown'}`,
            `Date:   ${date.toUTCString()}`,
            '',
            `    ${message}`,
            ''
          ];
        });
        gitLogLines = lines.length ? lines : ['No commits found.'];
      } catch (error) {
        const err = error as Error;
        if (err.name !== 'AbortError') {
          gitLogError = err.message;
          gitLogLines = [];
        }
      } finally {
        gitLogLoading = false;
      }
    }
    fetchGitLog();

    return () => {
      controller.abort();
      if (matrixInterval) clearInterval(matrixInterval);
    };
  });

  // ─── COMMAND HELPERS ──────────────────────────────────────────

  const openAppHelper = (appName: string) => {
    const appMap: Record<string, string> = {
      finder: 'finder',
      settings: 'settings',
      notes: 'notes',
      terminal: 'terminal',
      music: 'music',
      safari: 'safari'
    };
    const appId = appMap[appName.toLowerCase()];
    const opener = openApp ?? windowManager.openApp;
    if (appId && opener) {
      opener(appId);
      return `Opening ${appName}...`;
    } else {
      return `\x1b[31mError:\x1b[0m Application '${appName}' not found.`;
    }
  };

  // ─── COMMAND HANDLER ──────────────────────────

  const runCommand = (raw: string): CommandResult => {
    const parts = raw.trim().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);
    const joinArgs = args.join(' ');

    // === HELP ===
    if (cmd === 'help') {
      return {
        clear: false,
        lines: [
          '\x1b[36mAvailable commands:\x1b[0m',
          '  ls          – list directory contents',
          '  pwd         – print working directory',
          '  whoami      – current user',
          '  uname       – system information',
          '  date        – current date & time',
          '  echo        – print text',
          '  cat         – print file contents',
          '  neofetch    – system info with ASCII art',
          '  clear       – clear the terminal',
          '  open <app>  – open an application (e.g., open finder)',
          '  git log     – repository commit history',
          '  gh status   – GitHub repository status',
          '  history     – show command history',
          '  fortune     – show a random quote',
          '  cowsay      – display a cow saying something',
          '  matrix      – matrix rain effect (ctrl+c to stop)',
          '  hi          – say hello',
          '  figlet <text> – display ASCII art text',
          '  sl          – display a steam locomotive animation',
          '  tree        – display directory tree',
          '  df          – display disk space',
          '  du          – display disk usage',
          '  uname -a    – display all system info',
          '  who         – display logged-in users'
        ]
      };
    }

    // === FILESYSTEM COMMANDS ===
    if (cmd === 'ls') {
      const light = document.documentElement.classList.contains('light-theme');
      const cyan = light ? '\x1b[38;2;0;135;176m' : '\x1b[38;2;154;237;255m';
      const white = light ? '\x1b[38;2;40;42;54m' : '\x1b[38;2;239;240;235m';
      const reset = '\x1b[0m';
      const entries: [string, boolean][] = [
        ['.vscode', true],
        ['.zcompdump-macweb.dev-5.8', false],
        ['.zprofile', false],
        ['.zsh', false],
        ['.zsh_history', false],
        ['.zsh_sessions', false],
        ['.zshrc', false],
        ['Desktop', true],
        ['Documents', true],
        ['Downloads', true],
        ['Library', true],
        ['Movies', true],
        ['Music', true],
        ['Pictures', true],
        ['Public', true],
        ['flutter', true],
        ['git', true],
        ['jandedobbeleer.omp.json', false],
        ['stelbent.minimal.omp-json', false]
      ];
      return {
        clear: false,
        lines: entries.map(([name, isDir]) => `${isDir ? cyan : white}${name}${reset}`)
      };
    }

    if (cmd === 'pwd') return { clear: false, lines: ['/Users/marivessence'] };
    if (cmd === 'whoami') return { clear: false, lines: ['marivessence'] };

    if (cmd === 'uname') {
      if (args[0] === '-a') {
        return {
          clear: false,
          lines: [
            'Darwin macweb.dev 24.0.0 Darwin Kernel Version 24.0.0; root:xnu/RELEASE_ARM64 macweb.dev'
          ]
        };
      }
      return { clear: false, lines: ['Darwin'] };
    }

    if (cmd === 'date') return { clear: false, lines: [new Date().toString()] };
    if (cmd === 'echo') return { clear: false, lines: [joinArgs || ''] };

    if (cmd === 'cat' && joinArgs === 'readme.md') {
      return {
        clear: false,
        lines: [
          '# macweb.dev',
          '',
          'A web-native macOS experience built with Svelte (early React).',
          '',
          '## Features',
          '- Draggable windows with glassmorphism',
          '- Dock with magnification',
          '- Finder, Terminal, Notes, Music, Settings',
          '- Live clock and menu bar'
        ]
      };
    }

    if (cmd === 'cat' && joinArgs === '.git/config') {
      return {
        clear: false,
        lines: [
          '[core]',
          '  repositoryformatversion = 0',
          '  filemode = true',
          '  bare = false',
          '  logallrefupdates = true',
          '[remote "origin"]',
          '  url = https://github.com/gaminghackintosh/macweb.dev.git',
          '  fetch = +refs/heads/*:refs/remotes/origin/*'
        ]
      };
    }

    if (cmd === 'cat') {
      return {
        clear: false,
        lines: [`\x1b[31mcat: ${joinArgs}: No such file or directory\x1b[0m`]
      };
    }

    // === GIT ===
    if (cmd === 'git' && args[0] === 'log') {
      if (gitLogLoading)
        return { clear: false, lines: ['\x1b[33mFetching commit history from GitHub...\x1b[0m'] };
      if (gitLogError) return { clear: false, lines: [`\x1b[31merror:\x1b[0m ${gitLogError}`] };
      return {
        clear: false,
        lines: gitLogLines.length ? gitLogLines : ['No commit history available.']
      };
    }

    // === NEOFETCH (FULL) ===
    if (cmd === 'neofetch') {
      const resolution = `${window.innerWidth}x${window.innerHeight}`;
      const uptime = Math.floor(performance.now() / 1000);
      const memoryApi = performance as Performance & { memory?: { usedJSHeapSize: number } };
      const memory =
        (memoryApi.memory?.usedJSHeapSize
          ? Math.round(memoryApi.memory.usedJSHeapSize / 1048576)
          : 128) + ' MB';

      return {
        clear: false,
        lines: [
          '',
          ' \x1b[38;5;39m                                     ,\x1b[0m                          \x1b[32mmarivessence\x1b[0m@\x1b[36mmacweb.dev\x1b[0m',
          ' \x1b[38;5;39m                                    ;o\\\x1b[0m                         ─────────────────────────────',
          ' \x1b[38;5;45m                                    ;Ob`.\x1b[0m                       OS:          \x1b[37mmacweb.dev 1.0.0\x1b[0m',
          ' \x1b[38;5;45m                                   ;OOOOb`.\x1b[0m                     Kernel:      \x1b[37mmacweb-core\x1b[0m',
          ' \x1b[38;5;51m                                  ;OOOOOY" )\x1b[0m                    Host:        \x1b[37mMac Studio (Simulated)\x1b[0m',
          " \x1b[38;5;51m                                 ;OOOO' ,%%)\x1b[0m                    Shell:       \x1b[37mhacksh 1.0.0\x1b[0m",
          ' \x1b[38;5;87m                             \\  /OOO ,%%%%,%\\\x1b[0m                 Runtime:     \x1b[37mSvelte 5 / V8\x1b[0m',
          ' \x1b[38;5;87m                              |:  ,%%%%%%;%%/\x1b[0m                  Resolution:  \x1b[37m' +
            resolution +
            '\x1b[0m',
          ' \x1b[38;5;123m                              ||,%%%%%%%%%%/\x1b[0m                   Theme:       \x1b[35mmacweb Dark\x1b[0m',
          " \x1b[38;5;123m                              ;|%%%%%%%%%'/`-'\"`.\x1b[0m             Engine:      \x1b[37mChromium Terminal\x1b[0m",
          " \x1b[38;5;159m                             /: %%%%%%%%'/ c$$$$.`.\x1b[0m            Memory:      \x1b[37m" +
            memory +
            '\x1b[0m',
          ' \x1b[38;5;159m                `.______     \\ \\%%%%%%%\'/.$$YF"Y$: )\x1b[0m          Uptime:      \x1b[37m' +
            uptime +
            's\x1b[0m',
          " \x1b[38;5;195m              _________ \"`.\\`\\o \\`%%' ,',$F,.   $F )\x1b[0m         Packages:    \x1b[37m1337 (npm)\x1b[0m",
          " \x1b[38;5;195m     ___,--\"\"'dOOO;,:%%`-._ o_,O_   ,',\"',d88)  '  )\x1b[0m",
          " \x1b[38;5;45m  -\"'. YOOOOOOO';%%%%%%%%%;`-O   )_     ,X888F   _/\x1b[0m",
          ' \x1b[38;5;45m      \\ YOOOO\',%%%%%%%%%%Y    \\__;`),-.  `""F  ,\'\x1b[0m',
          " \x1b[38;5;51m       \\ `\" ,%%%%%%%%%%,' _,-   \\-' \\_ `------'\x1b[0m",
          " \x1b[38;5;51m        \\_ %%%%',%%%%%_,-' ,;    ( _,-\\\x1b[0m",
          " \x1b[38;5;87m          `-.__`%%',-' .c$$'     |\\-_,-\\\x1b[0m",
          ' \x1b[38;5;87m               `""; ,$$$\',md8oY  : `\\_,\')\x1b[0m',
          " \x1b[38;5;123m                 ( ,$$$F `88888  ;   `--'\x1b[0m",
          ' \x1b[38;5;123m                  \\`$$(    `""\' /\x1b[0m',
          " \x1b[38;5;159m                   \\`\"$$c'   _,'\x1b[0m",
          " \x1b[38;5;159m                    `.____,-'\x1b[0m",
          '',
          '',
          ' \x1b[40m   \x1b[0m\x1b[41m   \x1b[0m\x1b[42m   \x1b[0m\x1b[43m   \x1b[0m\x1b[44m   \x1b[0m\x1b[45m   \x1b[0m\x1b[46m   \x1b[0m\x1b[47m   \x1b[0m',
          ''
        ]
      };
    }

    // === NEW INTERACTIVE COMMANDS ===
    if (cmd === 'open') {
      if (!args[0])
        return { clear: false, lines: ['\x1b[31mError:\x1b[0m Usage: open <app_name>'] };
      return { clear: false, lines: [openAppHelper(args[0])] };
    }

    if (cmd === 'history') {
      if (cmdHistory.length === 0) return { clear: false, lines: ['No command history.'] };
      return {
        clear: false,
        lines: cmdHistory.map((c, i) => `  ${cmdHistory.length - i}  ${c}`)
      };
    }

    if (cmd === 'fortune') {
      return {
        clear: false,
        lines: [`\x1b[35m${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}\x1b[0m`]
      };
    }

    if (cmd === 'cowsay') {
      const text = joinArgs || 'Moo!';
      const maxLength = 40;
      const formatted = text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
      return {
        clear: false,
        lines: [
          ` ${'_'.repeat(formatted.length + 2)}`,
          `< ${formatted} >`,
          ` ${'-'.repeat(formatted.length + 2)}`,
          '        \\   ^__^',
          '         \\  (oo)\\_______',
          '            (__)\\       )\\/\\',
          '                ||----w |',
          '                ||     ||'
        ]
      };
    }

    if (cmd === 'matrix') {
      if (matrixInterval) {
        clearInterval(matrixInterval);
        matrixInterval = null;
        return { clear: false, lines: ['\x1b[31mMatrix effect stopped.\x1b[0m'] };
      }
      const id = setInterval(() => {
        appendHistory([{ type: 'output', text: `\x1b[32m${randomMatrixString()}\x1b[0m` }]);
      }, 280);
      matrixInterval = id;
      return {
        clear: false,
        lines: ["\x1b[32mMatrix rain started. (Type 'matrix' again to stop)\x1b[0m"]
      };
    }

    if (cmd === 'hi') {
      return {
        clear: false,
        lines: ['\x1b[33mHello! Welcome to the macweb.dev terminal! 🍏\x1b[0m']
      };
    }

    // === FUN ASCII ART ===
    if (cmd === 'figlet') {
      const text = joinArgs || 'Hello';
      const frames = [
        "'     ('-. .-.   ('-.                                          (` .-') /`             _  .-')            _ .-') _   ",
        "'    ( OO )  / _(  OO)                                          \\`.( OO ),'            ( \\\\( -O )          ( (  OO) )  ",
        "'    ,--. ,--.(,------.,--.      ,--.      .-'),-----.       ,--./  .--.   .-'),-----. ,------.  ,--.     \\\\     .'_  ",
        "'    |  | |  | |  .---'|  |.-')  |  |.-') ( OO'  .-.  '      |      |  |  ( OO'  .-.  '|   /\\\\\\. ' |  |.-') ,\\\\`'--..._) ",
        "'    |   .|  | |  |    |  | OO ) |  | OO )/   |  | |  |      |  |   |  |, /   |  | |  ||  /  | | |  | OO )|  |  \\\\  ' ",
        "'    |       |(|  '--. |  |\\\\`-' | |  |\\\\`-' |\\\\_) |  |\\\\|  |      |  |.'.|  |_)\\\\_) |  |\\\\|  ||  |_.' | |  |\\\\`-' ||  |   ' | ",
        "'    |  .-.  | |  .--'(|  '---.'(|  '---.'  \\\\ |  | |  |      |         |    \\\\ |  | |  ||  .  '.'(|  '---.'|  |   / : ",
        "'    |  | |  | |  \\\\`---.|      |  |      |    \\\\`'  '-'  '      |   ,'.   |     \\\\`'  '-'  '|  |\\\\  \\\\  |      | |  '--'  / ",
        "'    \\\\`--' \\\\`--' \\\\`------'\\\\`------'  \\\\`------'      \\\\`-----'       '--'   '--'       \\\\`-----' \\\\`--' '--' \\\\`------' \\\\`-------'  "
      ];
      return { clear: false, lines: frames };
    }

    if (cmd === 'sl') {
      const frames = [
        '    ___________       ',
        '   /   |   |   \\      ',
        '  /    |   |    \\     ',
        ' /     |   |     \\    ',
        '/______|___|______\\   ',
        '|      |   |      |   ',
        '|      |   |      |   ',
        '|______|___|______|   ',
        '   \\______________/   '
      ];
      return { clear: false, lines: frames };
    }

    if (cmd === 'tree') {
      return {
        clear: false,
        lines: [
          '.',
          '├── Desktop',
          '├── Documents',
          '│   ├── Projects',
          '│   └── Resume.pdf',
          '├── Downloads',
          '├── Music',
          '├── Pictures',
          '├── Projects',
          '│   ├── macweb.dev',
          '│   └── portfolio',
          '└── Public'
        ]
      };
    }

    // === NETWORK COMMANDS ===
    if (cmd === 'wget') {
      const url = args[0] || 'https://example.com';
      return {
        clear: false,
        lines: [
          `--2025-01-01 12:00:00--  ${url}`,
          `Resolving ${new URL(url).hostname}... 93.184.216.34`,
          `Connecting to ${new URL(url).hostname}:443... connected.`,
          'HTTP request sent, awaiting response... 200 OK',
          'Length: 12345 (12K) [text/html]',
          "Saving to: 'index.html'",
          'index.html 100%[===================>]  12.34K  --.-KB/s',
          "2025-01-01 12:00:01 (12.3 MB/s) - 'index.html' saved [12345/12345]"
        ]
      };
    }

    if (cmd === 'curl') {
      const url = args[0] || 'https://api.github.com';
      return {
        clear: false,
        lines: [
          '*   Trying 140.82.121.6:443...',
          '* Connected to api.github.com (140.82.121.6) port 443',
          '* SSL connection using TLSv1.3 / AEAD-AES256-GCM-SHA384',
          '> GET / HTTP/1.1',
          '> Host: api.github.com',
          '> User-Agent: curl/8.5.0',
          '> Accept: */*',
          '>',
          '< HTTP/1.1 200 OK',
          '< Server: GitHub API',
          '< Content-Type: application/json; charset=utf-8',
          '< Content-Length: 12345',
          '* Connection #0 to host api.github.com left intact'
        ]
      };
    }

    // === SYSTEM INFO COMMANDS ===
    if (cmd === 'top') {
      const now = new Date().toLocaleTimeString();
      return {
        clear: false,
        lines: [
          'Processes: 42 total, 2 running, 40 sleeping, 0 zombie',
          'CPU: 12% user, 8% sys, 80% idle',
          'Memory: 16 GB total, 8.2 GB used, 7.8 GB free',
          'Networks: 5 packets in, 3 packets out',
          '',
          'PID  COMMAND      %CPU  TIME     MEM  USER',
          '1234 hacksh      0.0   0:00.01  12M  marivessence',
          '5678 node        0.8   0:12.34  256M marivessence',
          '9012 react       0.2   0:04.56  128M marivessence'
        ]
      };
    }

    if (cmd === 'df') {
      return {
        clear: false,
        lines: [
          'Filesystem     1K-blocks    Used Available Use% Mounted on',
          '/dev/disk1s1   102400000 20480000  81920000  25% /',
          '/dev/disk1s2   102400000 10240000  92160000  10% /home',
          'tmpfs          16384000    204800  16179200   2% /tmp'
        ]
      };
    }

    if (cmd === 'du') {
      return {
        clear: false,
        lines: [
          '12K    ./Projects/macweb.dev/src',
          '8K     ./Projects/macweb.dev/public',
          '4K     ./Projects/macweb.dev/assets',
          '24K    ./Projects/macweb.dev',
          '16K    ./Documents/Projects',
          '8K     ./Downloads',
          '4K     ./Music'
        ]
      };
    }

    if (cmd === 'who') {
      return {
        clear: false,
        lines: [
          'marivessence   tty1         2025-01-01 12:00',
          'marivessence   tty2         2025-01-01 13:30'
        ]
      };
    }

    if (cmd === 'clear') {
      if (matrixInterval) {
        clearInterval(matrixInterval);
        matrixInterval = null;
      }
      return { clear: true, lines: [] };
    }

    return {
      clear: false,
      lines: [`\x1b[31m${cmd}: command not found\x1b[0m. Type 'help' for available commands.`]
    };
  };

  // ─── COMMAND SUBMIT ──────────────────────────────────────────────

  const handleSubmit = () => {
    const cmd = input.trim();
    if (!cmd) return;

    if (cmd.split(/\s+/)[0] === 'gh' && cmd.split(/\s+/)[1] === 'status') {
      appendHistory([
        { type: 'prompt', text: cmd },
        { type: 'output', text: '\x1b[33mFetching GitHub status...\x1b[0m' }
      ]);
      cmdHistory = [cmd, ...cmdHistory].slice(0, 100);
      cmdIdx = -1;
      input = '';
      void githubStatus.load(true).then((status) => {
        const commit = status.latestCommit.sha ? `${status.latestCommit.sha} ` : '';
        const release = status.latestRelease ?? 'none';
        const updated = status.updatedAt
          ? new Date(status.updatedAt).toLocaleString()
          : 'waiting for first sync';
        if (githubStatus.error) {
          appendHistory([
            {
              type: 'output',
              text: `\x1b[31mGitHub sync unavailable:\x1b[0m ${githubStatus.error}`
            }
          ]);
        }
        appendHistory([
          { type: 'output', text: '\x1b[36mgaminghackintosh/macweb.dev — GitHub Status\x1b[0m' },
          { type: 'output', text: '' },
          { type: 'output', text: `Repository:     ${status.repository}` },
          { type: 'output', text: `Stars:          ${status.stars}    Forks: ${status.forks}` },
          {
            type: 'output',
            text: `Open issues:    ${status.openIssues}    Contributors: ${status.contributors}`
          },
          {
            type: 'output',
            text: `Latest commit:  \x1b[33m${commit}\x1b[0m${status.latestCommit.message}`
          },
          { type: 'output', text: `Latest release: ${release}` },
          { type: 'output', text: `CI:             ${status.ciStatus}` },
          { type: 'output', text: `Updated:        ${updated}` },
          { type: 'output', text: '' },
          { type: 'output', text: `Source: ${status.url}` }
        ]);
      });
      return;
    }

    const result = runCommand(cmd);

    if (result.clear) {
      history = [createEntry({ type: 'output', text: '' })];
    } else {
      appendHistory([
        { type: 'prompt', text: cmd },
        ...result.lines.map((t) => ({ type: 'output' as const, text: t }))
      ]);
    }

    cmdHistory = [cmd, ...cmdHistory].slice(0, 100);
    cmdIdx = -1;
    input = '';
  };

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') handleSubmit();
    if (event.key === 'ArrowUp') {
      const ni = Math.min(cmdIdx + 1, cmdHistory.length - 1);
      cmdIdx = ni;
      input = cmdHistory[ni] || '';
    }
    if (event.key === 'ArrowDown') {
      const ni = Math.max(cmdIdx - 1, -1);
      cmdIdx = ni;
      input = ni === -1 ? '' : cmdHistory[ni];
    }
  }

  function handleHeaderMouseDown(event: MouseEvent) {
    const target = event.target;
    if (target instanceof Element && target.closest('.finder-traffic-light')) return;
    ctx.onTitleMouseDown(event);
  }
</script>

<div class="terminal-container">
  <div class="terminal-window-header" role="presentation" onmousedown={handleHeaderMouseDown}>
    <div class="terminal-traffic-lights finder-traffic-lights">
      <button class="finder-traffic-light finder-traffic-light--close" onclick={ctx.onClose} aria-label="Close"></button>
      <button
        class="finder-traffic-light finder-traffic-light--minimize"
        onclick={ctx.onMinimize}
        aria-label="Minimize"
      ></button>
      <button class="finder-traffic-light finder-traffic-light--maximize" onclick={ctx.onZoom} aria-label="Maximize"></button>
    </div>
    <div class="terminal-window-title">
      <UiIcon name="TerminalSquare" class="terminal-header-icon" size={14} />
      <span>marivessence — -hacksh - 80x24</span>
    </div>
  </div>

  <div class="terminal-window-body" role="presentation" onclick={() => inputEl?.focus()}>
    <div class="terminal-history-area">
      {#each history as entry (entry.id)}
        <div class="terminal-output-line">
          {#if entry.type === 'prompt'}
            <span>
              <span class="prompt-user">marivessence</span><span class="prompt-divider">
                @
              </span><span class="prompt-host">macweb.dev</span><span class="prompt-sign">
                {' ~ % '}
              </span><span class="prompt-text">{entry.text}</span>
            </span>
          {:else}
            <span style="white-space: pre">
              {#each entry.segments as seg, idx (idx)}<span style={segmentStyle(seg) || undefined}>
                  {seg.text}
                </span>{/each}
            </span>
          {/if}
        </div>
      {/each}
      <div bind:this={bottomEl}></div>

      <div class="terminal-input-wrapper">
        <span class="prompt-user">marivessence</span><span class="prompt-divider">@</span><span
          class="prompt-host"
        >
          macweb.dev
        </span><span class="prompt-sign">{' ~ % '}</span>
        <input
          bind:this={inputEl}
          value={input}
          maxlength={2000}
          oninput={(e) => (input = e.currentTarget.value)}
          onkeydown={handleKeyDown}
          class="terminal-interactive-input"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
        />
      </div>
    </div>
  </div>
</div>

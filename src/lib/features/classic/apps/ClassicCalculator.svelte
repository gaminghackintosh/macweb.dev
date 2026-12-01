<script lang="ts">
  import { onMount } from 'svelte';

  type Operation = '+' | '−' | '×' | '÷';

  const keys = [
    'C', '÷', '×', '←',
    '7', '8', '9', '−',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.'
  ];

  let display = $state('0');
  let accumulator = $state<number | null>(null);
  let pending = $state<Operation | null>(null);
  let fresh = $state(true);

  const displaySize = $derived(Math.max(20, 40 - (display.length - 1) * 2));

  function calculate(a: number, b: number, op: Operation): number {
    let result: number;
    if (op === '+') result = a + b;
    else if (op === '−') result = a - b;
    else if (op === '×') result = a * b;
    else result = b === 0 ? NaN : a / b;
    return Number.isNaN(result) ? NaN : Math.round(result * 1e10) / 1e10;
  }

  function clear() {
    display = '0';
    accumulator = null;
    pending = null;
    fresh = true;
  }

  function digit(value: string) {
    if (display === 'Error') clear();
    if (fresh) {
      display = value;
      fresh = false;
      return;
    }
    display = display === '0' ? value : display + value;
  }

  function decimal() {
    if (display === 'Error') clear();
    if (fresh) {
      display = '0.';
      fresh = false;
    } else if (!display.includes('.')) {
      display += '.';
    }
  }

  function backspace() {
    if (display === 'Error' || fresh) return;
    display = display.length > 1 ? display.slice(0, -1) : '0';
  }

  function operation(op: Operation) {
    const value = Number(display);
    if (pending && accumulator !== null && !fresh) {
      const result = calculate(accumulator, value, pending);
      display = Number.isNaN(result) ? 'Error' : String(result);
      accumulator = Number.isNaN(result) ? null : result;
    } else {
      accumulator = value;
    }
    pending = op;
    fresh = true;
  }

  function equals() {
    if (!pending || accumulator === null) return;
    const result = calculate(accumulator, Number(display), pending);
    display = Number.isNaN(result) ? 'Error' : String(result);
    accumulator = null;
    pending = null;
    fresh = true;
  }

  function press(key: string) {
    if (/^\d$/.test(key)) return digit(key);
    if (key === '.') return decimal();
    if (key === '←') return backspace();
    if (key === 'C') return clear();
    if (key === '=') return equals();
    if (key === '+' || key === '−' || key === '×' || key === '÷') return operation(key);
  }

  onMount(() => {
    const handleKey = (event: KeyboardEvent) => {
      const map: Record<string, string> = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C', Backspace: '←' };
      const key = map[event.key] ?? event.key;
      if (!/^[0-9.+\-×÷=C←]$/.test(key)) return;
      event.preventDefault();
      press(key);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });
</script>

<div class="classic-app classic-calculator">
  <div class="classic-calculator__display">
    <span style="font-size:{displaySize}px">{display}</span>
  </div>
  <div class="classic-calculator__keys">
    {#each keys as key (key)}
      <button
        type="button"
        class:op={key === '+' || key === '−' || key === '×' || key === '÷' || key === '='}
        class:utility={key === 'C' || key === '←'}
        onclick={() => press(key)}
      >{key}</button>
    {/each}
    <span class="classic-calculator__blank" aria-hidden="true"></span>
  </div>
</div>

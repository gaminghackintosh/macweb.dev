<script lang="ts">
  import { useWindowContext } from '$lib/context/window';

  const ctx = useWindowContext();

  interface Props {
    onClose?: () => void;
    onMinimize?: () => void;
  }

  let { onClose = ctx.onClose, onMinimize = ctx.onMinimize }: Props = $props();

  let rootEl: HTMLDivElement | null = null;

  let display = $state('0');
  let previousValue = $state<number | null>(null);
  let operation = $state<string | null>(null);
  let waitingForOperand = $state(false);
  let history = $state('');

  function inputDigit(digit: number) {
    if (waitingForOperand) {
      display = String(digit);
      waitingForOperand = false;
    } else {
      display = display === '0' ? String(digit) : display + digit;
    }
  }

  function inputDecimal() {
    if (waitingForOperand) {
      display = '0.';
      waitingForOperand = false;
    } else if (!display.includes('.')) {
      display = display + '.';
    }
  }

  function clear() {
    display = '0';
    previousValue = null;
    operation = null;
    waitingForOperand = false;
    history = '';
  }

  function toggleSign() {
    display = display.startsWith('-') ? display.slice(1) : `-${display}`;
  }

  function inputPercent() {
    const value = parseFloat(display);
    display = String(value / 100);
  }

  function performOperation(nextOperation: string) {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      previousValue = inputValue;
      history = `${inputValue} ${nextOperation}`;
    } else if (operation) {
      const currentValue = previousValue || 0;
      let result: number;

      switch (operation) {
        case '+':
          result = currentValue + inputValue;
          break;
        case '-':
          result = currentValue - inputValue;
          break;
        case '×':
          result = currentValue * inputValue;
          break;
        case '÷':
          result = currentValue / inputValue;
          break;
        default:
          result = inputValue;
      }

      display = String(result);
      previousValue = result;
      history = `${result} ${nextOperation}`;
    }

    waitingForOperand = true;
    operation = nextOperation;
  }

  function calculate() {
    if (!operation || previousValue === null) return;

    const inputValue = parseFloat(display);
    let result: number;

    switch (operation) {
      case '+':
        result = previousValue + inputValue;
        break;
      case '-':
        result = previousValue - inputValue;
        break;
      case '×':
        result = previousValue * inputValue;
        break;
      case '÷':
        result = previousValue / inputValue;
        break;
      default:
        result = inputValue;
    }

    history = `${previousValue} ${operation} ${inputValue} =`;
    display = String(result);
    previousValue = null;
    operation = null;
    waitingForOperand = true;
  }

  function backspace() {
    if (display.length > 1) {
      display = display.slice(0, -1);
    } else {
      display = '0';
    }
  }

  $effect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      if (rootEl) {
        const win = rootEl.closest('.app-window');
        if (win && !win.classList.contains('app-window--active')) return;
      }

      const { key } = event;
      if (/\d/.test(key)) {
        event.preventDefault();
        inputDigit(parseInt(key, 10));
      } else if (key === '.') {
        event.preventDefault();
        inputDecimal();
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
      } else if (key === 'Escape') {
        event.preventDefault();
        clear();
      } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
      } else if (key === '+') {
        event.preventDefault();
        performOperation('+');
      } else if (key === '-') {
        event.preventDefault();
        performOperation('-');
      } else if (key === '*') {
        event.preventDefault();
        performOperation('×');
      } else if (key === '/') {
        event.preventDefault();
        performOperation('÷');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function handleTitleMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button')) return;
    ctx.onTitleMouseDown(event);
  }

  const formattedDisplay = $derived.by(() => {
    const negative = display.startsWith('-');
    const raw = negative ? display.slice(1) : display;
    const [integer, fraction] = raw.split('.');
    const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const withFraction = raw.includes('.') ? `.${fraction ?? ''}` : '';
    return `${negative ? '−' : ''}${grouped}${withFraction}`;
  });

  const displayFontSize = $derived.by(() => {
    const length = formattedDisplay.length;
    if (length <= 8) return 46;
    if (length <= 10) return 42;
    if (length <= 12) return 35;
    if (length <= 14) return 30;
    if (length <= 16) return 26;
    if (length <= 18) return 23;
    return 20;
  });
</script>

<div class="calculator" bind:this={rootEl}>
  <div class="calculator__header" onmousedown={handleTitleMouseDown}>
    <div class="finder-traffic-lights">
      <button class="finder-traffic-light finder-traffic-light--close" onclick={onClose} aria-label="Close" type="button"></button>
      <button class="finder-traffic-light finder-traffic-light--minimize" onclick={onMinimize} aria-label="Minimize" type="button"></button>
      <button class="finder-traffic-light finder-traffic-light--maximize finder-traffic-light--disabled" disabled aria-label="Maximize" type="button"></button>
    </div>
  </div>

  <div class="calculator__display">
    <div class="calculator__history">{history}</div>
    <div class="calculator__value" style="font-size: {displayFontSize}px">{formattedDisplay}</div>
  </div>

  <div class="calculator__buttons">
    <button class="calc__btn calc__btn--function" onclick={clear} type="button">AC</button>
    <button class="calc__btn calc__btn--function" onclick={toggleSign} type="button">+/−</button>
    <button class="calc__btn calc__btn--function" onclick={inputPercent} type="button">%</button>
    <button
      class="calc__btn calc__btn--operator {operation === '÷' ? 'calc__btn--active' : ''}"
      onclick={() => performOperation('÷')}
      type="button"
    >
      ÷
    </button>
    <button class="calc__btn" onclick={() => inputDigit(7)} type="button">7</button>
    <button class="calc__btn" onclick={() => inputDigit(8)} type="button">8</button>
    <button class="calc__btn" onclick={() => inputDigit(9)} type="button">9</button>
    <button
      class="calc__btn calc__btn--operator {operation === '×' ? 'calc__btn--active' : ''}"
      onclick={() => performOperation('×')}
      type="button"
    >
      ×
    </button>
    <button class="calc__btn" onclick={() => inputDigit(4)} type="button">4</button>
    <button class="calc__btn" onclick={() => inputDigit(5)} type="button">5</button>
    <button class="calc__btn" onclick={() => inputDigit(6)} type="button">6</button>
    <button
      class="calc__btn calc__btn--operator {operation === '-' ? 'calc__btn--active' : ''}"
      onclick={() => performOperation('-')}
      type="button"
    >
      −
    </button>
    <button class="calc__btn" onclick={() => inputDigit(1)} type="button">1</button>
    <button class="calc__btn" onclick={() => inputDigit(2)} type="button">2</button>
    <button class="calc__btn" onclick={() => inputDigit(3)} type="button">3</button>
    <button
      class="calc__btn calc__btn--operator {operation === '+' ? 'calc__btn--active' : ''}"
      onclick={() => performOperation('+')}
      type="button"
    >
      +
    </button>
    <button class="calc__btn calc__btn--large" onclick={() => inputDigit(0)} type="button">
      0
    </button>
    <button class="calc__btn" onclick={inputDecimal} type="button">.</button>
    <button class="calc__btn calc__btn--operator" onclick={calculate} type="button">=</button>
  </div>
</div>

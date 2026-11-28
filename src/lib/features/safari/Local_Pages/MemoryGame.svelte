<script lang="ts">
  import { onDestroy } from 'svelte';

  const EMOJIS = ['🍎', '🚀', '🐱', '🍕', '💻', '🎨', '🔒', '✨'];

  let cards = $state<string[]>([]);
  let flipped = $state<number[]>([]);
  let solved = $state<number[]>([]);
  let flipTimer: ReturnType<typeof setTimeout> | null = null;

  const isWon = $derived(solved.length === cards.length && cards.length > 0);

  $effect(() => {
    cards = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
  });

  function handleCardClick(index: number) {
    if (flipped.length === 2 || solved.includes(index) || flipped.includes(index)) return;
    const newFlipped = [...flipped, index];
    flipped = newFlipped;

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        solved = [...solved, ...newFlipped];
      }
      if (flipTimer) clearTimeout(flipTimer);
      flipTimer = setTimeout(() => {
        flipped = [];
        flipTimer = null;
      }, 1000);
    }
  }

  onDestroy(() => {
    if (flipTimer) clearTimeout(flipTimer);
  });
</script>

<div class="memory-game">
  <h1>Memory Match</h1>
  <div class="grid">
    {#each cards as emoji, i (i)}
      <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
      <div
        class={`card ${flipped.includes(i) || solved.includes(i) ? 'flipped' : ''}`}
        onclick={() => handleCardClick(i)}
      >
        {flipped.includes(i) || solved.includes(i) ? emoji : '?'}
      </div>
    {/each}
  </div>
  {#if isWon}
    <h2>You Won! 🎉</h2>
  {/if}
</div>

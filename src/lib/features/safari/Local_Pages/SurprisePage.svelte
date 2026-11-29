<script lang="ts">
  import { onDestroy } from 'svelte';

  interface Surprise {
    emoji: string;
    title: string;
    text: string;
  }

  const SURPRISES: Surprise[] = [
    {
      emoji: '🐱',
      title: 'Cat Approved!',
      text: "You've clicked the button 42 times today? The cat is impressed."
    },
    {
      emoji: '🍕',
      title: 'Secret Pizza',
      text: "There's a hidden pizza in macOS. Just kidding. Or is there?"
    },
    {
      emoji: '🚀',
      title: "You're a Hacker!",
      text: 'You just hacked the mainframe. (Just kidding)'
    },
    { emoji: '🎲', title: 'Randomness', text: "The chance you're reading this is exactly 100%." },
    {
      emoji: '🐢',
      title: 'Slow Internet?',
      text: "It's not Safari lagging – a turtle got stuck in the router."
    },
    {
      emoji: '💻',
      title: 'Fun Fact',
      text: 'This Safari window is completely fake, but it feels real, right?'
    },
    { emoji: '🎭', title: 'Surprise!', text: 'You expected an error, but got another surprise!' },
    {
      emoji: '🧠',
      title: 'Knowledge',
      text: "Apple M3 Max in a browser? That's React magic, not silicon."
    }
  ];

  const getRandomSurprise = () => SURPRISES[Math.floor(Math.random() * SURPRISES.length)];

  let surprise = $state<Surprise>(getRandomSurprise());
  let isAnimating = $state(false);
  let timer: ReturnType<typeof setTimeout> | null = null;

  function handleNewSurprise() {
    isAnimating = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      surprise = getRandomSurprise();
      isAnimating = false;
      timer = null;
    }, 250);
  }

  onDestroy(() => {
    if (timer) clearTimeout(timer);
  });
</script>

<div class="sf-local-page sf-surprise-bg">
  <div class={`sf-glass-card surprise-card ${isAnimating ? 'fade-out' : 'fade-in'}`}>
    <div class="surprise-emoji">{surprise.emoji}</div>
    <h1 class="sf-title">{surprise.title}</h1>
    <p class="sf-description">{surprise.text}</p>
    <button class="sf-btn sf-btn-primary surprise-btn" onclick={handleNewSurprise}>
      Roll Again
    </button>
  </div>
</div>

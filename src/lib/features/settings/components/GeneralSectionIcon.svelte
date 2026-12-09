<script lang="ts">
  // macOS 26 Tahoe General pane row glyphs: flat outline symbols, no badges.
  // Grey for utility rows, blue for connectivity/system rows, red for AppleCare.
  interface Props {
    name:
      | 'about'
      | 'update'
      | 'storage'
      | 'applecare'
      | 'airdrop'
      | 'autofill'
      | 'datetime'
      | 'language'
      | 'loginitems';
  }

  let { name }: Props = $props();

  const BLUE = ['airdrop', 'autofill', 'datetime', 'language'];
  const RED = ['applecare'];

  const tone = $derived(RED.includes(name) ? 'red' : BLUE.includes(name) ? 'blue' : 'grey');
</script>

<span class="gen-icon gen-icon--{tone}" aria-hidden="true">
  {#if name === 'about'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="2.6" y="4.4" width="18.8" height="15.2" rx="2.8" />
      <path d="M2.6 9.6h18.8" />
    </svg>
  {:else if name === 'update'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M20.2 12a8.2 8.2 0 1 1-2.6-6.02" />
      <path d="M20.5 3.4v4.6h-4.6" />
    </svg>
  {:else if name === 'storage'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="3.4" y="4.2" width="17.2" height="15.6" rx="2.6" />
      <path d="M9.1 4.2v15.6M14.9 4.2v15.6" />
    </svg>
  {:else if name === 'applecare'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 3.6 4.2 8.1v6.2c0 3.5 3.2 5.7 7.8 6.1 4.6-.4 7.8-2.6 7.8-6.1V8.1z" />
      <path d="M12 9.4v5.4M9.3 12.1h5.4" />
    </svg>
  {:else if name === 'airdrop'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M8.6 16.6a5.6 5.6 0 0 1 0-9.2M15.4 7.4a5.6 5.6 0 0 1 0 9.2" />
      <path d="M5.7 19.6a9.6 9.6 0 0 1 0-15.2M18.3 4.4a9.6 9.6 0 0 1 0 15.2" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  {:else if name === 'autofill'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="8" cy="8.2" r="3.9" />
      <path d="M10.8 10.9 20.4 20.5" />
      <path d="m16.6 16.7 2.1-2.1M14 14.1l1.7-1.7" />
    </svg>
  {:else if name === 'datetime'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="8.7" />
      <path d="M12 6.9V12l3.4 2.1" />
    </svg>
  {:else if name === 'language'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="8.8" />
      <path d="M3.2 12h17.6" />
      <path
        d="M12 3.2c2.5 2.6 3.7 5.5 3.7 8.8s-1.2 6.2-3.7 8.8c-2.5-2.6-3.7-5.5-3.7-8.8s1.2-6.2 3.7-8.8z"
      />
    </svg>
  {:else if name === 'loginitems'}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M9.4 6.3h11.2M9.4 12h11.2M9.4 17.7h11.2" />
      <path d="M4.1 6.3h.01M4.1 12h.01M4.1 17.7h.01" />
    </svg>
  {/if}
</span>

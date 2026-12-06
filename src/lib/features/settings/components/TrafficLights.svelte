<script lang="ts">
  interface Props {
    onClose?: () => void;
    onMinimize?: () => void;
    onZoom?: () => void;
  }

  let { onClose, onMinimize, onZoom }: Props = $props();
</script>

<div class="sidebar-traffic-lights">
  <button class="traffic-light traffic-light--close" onclick={onClose} aria-label="Close">
    <svg viewBox="0 0 8 8" width="7" height="7" aria-hidden="true">
      <path d="M1 1l6 6M7 1L1 7" stroke="#4c0000" stroke-width="1.25" stroke-linecap="round" />
    </svg>
  </button>
  <button class="traffic-light traffic-light--minimize" onclick={onMinimize} aria-label="Minimize">
    <svg viewBox="0 0 8 4" width="8" height="4" aria-hidden="true">
      <path d="M1 2h6" stroke="#5c4300" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  </button>
  <button class="traffic-light traffic-light--zoom" onclick={onZoom} aria-label="Zoom">
    <svg
      viewBox="0 0 12 12"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      stroke="#004d0b"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M1.5 4V1.5H4M8 1.5h2.5V4M10.5 8v2.5H8M4 10.5H1.5V8M1.5 1.5l3 3m6-3-3 3m3 6-3-3m-6 3 3-3" />
    </svg>
  </button>
</div>

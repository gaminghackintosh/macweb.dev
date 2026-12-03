<script lang="ts">
  type DeviceKind = 'macmini' | 'macbook' | 'iphone' | 'ipad' | 'watch';

  interface Props {
    kind: DeviceKind;
    name: string;
    meta: string;
  }

  let { kind, name, meta }: Props = $props();
</script>

<div class="apple-account-device">
  <span class="apple-account-device__icon" aria-hidden="true">
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.3"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {#if kind === 'macmini'}
        <rect x="3" y="5" width="14" height="8" rx="2" />
        <path d="M7.5 16h5" />
        <path d="M8.5 10.5h3" />
      {:else if kind === 'macbook'}
        <rect x="3.5" y="4.5" width="13" height="8.5" rx="1.5" />
        <path d="M2 15.5h16" />
        <path d="M8.5 13h3" />
      {:else if kind === 'iphone'}
        <rect x="5.5" y="2.5" width="9" height="15" rx="2" />
        <path d="M9 15h2" />
      {:else if kind === 'ipad'}
        <rect x="3.5" y="2.5" width="13" height="15" rx="2" />
        <path d="M9 15.5h2" />
      {:else}
        <rect x="5" y="5" width="10" height="10" rx="3" />
        <path d="M7 2.5h6" />
        <path d="M7 17.5h6" />
      {/if}
    </svg>
  </span>
  <span class="apple-account-device__text">
    <span class="apple-account-device__name">{name}</span>
    <span class="apple-account-device__meta">{meta}</span>
  </span>
  <span class="sr-chevron" aria-hidden="true">›</span>
</div>

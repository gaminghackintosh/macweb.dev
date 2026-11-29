<script lang="ts">
  import AssetIcon from '$components/AssetIcon.svelte';
  import folderIconPng from '$lib/assets/icons/desktop/folder_icon.png';

  interface FinderFileIconData {
    name: string;
    type: string;
    iconType?: string;
    isImageIcon?: boolean;
    icon?: {
      type?: string;
      path?: string | null;
      pathLight?: string | null;
      fallback?: string;
    };
  }

  interface Props {
    file?: FinderFileIconData | null;
    sizeOverride?: number | null;
    isGridView?: boolean;
    isLightTheme?: boolean;
    variant?: 'file' | 'empty';
  }

  let {
    file = null,
    sizeOverride = null,
    isGridView = false,
    isLightTheme = false,
    variant = 'file'
  }: Props = $props();

  const wrapperStyle = $derived(
    sizeOverride ? `width:${sizeOverride}px;height:${sizeOverride}px` : ''
  );
  const iconSize = $derived(sizeOverride || (isGridView ? 48 : 18));
</script>

{#if variant === 'empty'}
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 6C4 4.89543 4.89543 4 6 4H10L12 6H18C19.1046 6 20 6.89543 20 8V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6Z"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-dasharray="3 3"
      opacity="0.4"
    />
  </svg>
{:else if file?.isImageIcon && file.icon?.type === 'image'}
  <AssetIcon
    path={file.icon.path}
    pathLight={file.icon.pathLight}
    fallback={file.icon.fallback ?? '⚙️'}
    size={iconSize}
    alt={file.name}
    style="border-radius:{isGridView ? 10 : 4}px"
    imgStyle="object-fit:contain"
    {isLightTheme}
  />
{:else}
  <div class="finder-svg-wrapper" style={wrapperStyle}>
    {#if file?.iconType === 'folder'}
      <img
        src={folderIconPng}
        alt="Folder"
        style="width:100%;height:100%;object-fit:contain"
        draggable="false"
        loading="lazy"
      />
    {:else if file?.iconType === 'system'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 5.5C4 4.67157 4.67157 4 5.5 4H9.58579C9.98361 4 10.3652 4.15804 10.6464 4.43934L12.5607 6.35355C12.842 6.63485 13.2236 6.79289 13.6214 6.79289H18.5C19.3284 6.79289 20 7.46447 20 8.29289V18.5C20 19.3284 19.3284 20 18.5 20H5.5C4.67157 20 4 19.3284 4 18.5V5.5Z"
          fill="#ff453a"
          fill-opacity="0.2"
          stroke="#ff453a"
          stroke-width="1.5"
        />
        <circle cx="12" cy="13" r="2.5" stroke="#ff453a" stroke-width="1.5" />
      </svg>
    {:else if file?.iconType === 'users'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 5.5C4 4.67157 4.67157 4 5.5 4H9.58579C9.98361 4 10.3652 4.15804 10.6464 4.43934L12.5607 6.35355C12.842 6.63485 13.2236 6.79289 13.6214 6.79289H18.5C19.3284 6.79289 20 7.46447 20 8.29289V18.5C20 19.3284 19.3284 20 18.5 20H5.5C4.67157 20 4 19.3284 4 18.5V5.5Z"
          fill="#bf5af2"
          fill-opacity="0.2"
          stroke="#bf5af2"
          stroke-width="1.5"
        />
        <circle cx="12" cy="11" r="2" fill="#bf5af2" />
        <path d="M8 16.5C8 14.5 10 14 12 14C14 14 16 14.5 16 16.5V17H8V16.5Z" fill="#bf5af2" />
      </svg>
    {:else if file?.iconType === 'drive'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="3" y="14" width="18" height="6" rx="1.5" fill="#a2a2a7" />
        <circle cx="17.5" cy="17" r="1" fill="#34c759" />
        <path
          d="M5 14L7.5 5.5C7.75 4.5 8.5 4 9.5 4H14.5C15.5 4 16.25 4.5 16.5 5.5L19 14H5Z"
          fill="currentColor"
          opacity="0.25"
          stroke="#a2a2a7"
          stroke-width="1"
        />
      </svg>
    {:else if file?.iconType === 'archive'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 3.5C6 2.67157 6.67157 2 7.5 2H16.5C17.3284 2 18 2.67157 18 3.5V20.5C18 21.3284 17.3284 22 16.5 22H7.5C6.67157 22 6 21.3284 6 20.5V3.5Z"
          fill="#ff9f0a"
          fill-opacity="0.2"
          stroke="#ff9f0a"
          stroke-width="1.5"
        />
        <rect x="10" y="5" width="4" height="10" rx="0.5" fill="#ff9f0a" />
        <line x1="10" y1="7" x2="14" y2="7" stroke="#ffffff" stroke-width="1" />
        <line x1="10" y1="10" x2="14" y2="10" stroke="#ffffff" stroke-width="1" />
        <line x1="10" y1="13" x2="14" y2="13" stroke="#ffffff" stroke-width="1" />
      </svg>
    {:else if file?.iconType === 'image'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="3"
          fill="#34c759"
          fill-opacity="0.2"
          stroke="#34c759"
          stroke-width="1.5"
        />
        <circle cx="8.5" cy="8.5" r="1.5" fill="#34c759" />
        <path d="M4.5 18.5L9 13L13.5 17.5L16.5 14.5L19.5 17.5V18.5H4.5Z" fill="#34c759" />
      </svg>
    {:else if file?.iconType === 'code'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 3.5C6 2.67157 6.67157 2 7.5 2H13.5L18 6.5V20.5C18 21.3284 17.3284 22 16.5 22H7.5C6.67157 22 6 21.3284 6 20.5V3.5Z"
          fill="#3a3a3c"
          stroke="currentColor"
          stroke-width="1.5"
          opacity="0.4"
        />
        <path
          d="M13.5 2V5.5C13.5 6.05228 13.9477 6.5 14.5 6.5H18"
          fill="currentColor"
          opacity="0.35"
        />
        <path
          d="M8.5 12L7 13.5L8.5 15"
          stroke="#0a84ff"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.5 12L15 13.5L13.5 15"
          stroke="#0a84ff"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <line
          x1="11.832"
          y1="11.5"
          x2="10.168"
          y2="15.5"
          stroke="#0a84ff"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    {:else if file?.iconType === 'computer'}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="11"
          rx="1.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <path d="M9 19H15L14 15H10L9 19Z" fill="currentColor" opacity="0.5" />
        <line
          x1="7"
          y1="21"
          x2="17"
          y2="21"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    {:else}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 3.5C6 2.67157 6.67157 2 7.5 2H13.5L18 6.5V20.5C18 21.3284 17.3284 22 16.5 22H7.5C6.67157 22 6 21.3284 6 20.5V3.5Z"
          fill="currentColor"
          fill-opacity="0.15"
          stroke="currentColor"
          stroke-width="1.5"
          opacity="0.6"
        />
        <path
          d="M13.5 2V5.5C13.5 6.05228 13.9477 6.5 14.5 6.5H18"
          fill="currentColor"
          opacity="0.35"
        />
        <line
          x1="9"
          y1="11"
          x2="15"
          y2="11"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          opacity="0.6"
        />
        <line
          x1="9"
          y1="14"
          x2="15"
          y2="14"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          opacity="0.6"
        />
        <line
          x1="9"
          y1="17"
          x2="13"
          y2="17"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          opacity="0.6"
        />
      </svg>
    {/if}
  </div>
{/if}

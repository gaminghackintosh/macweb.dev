<script lang="ts">
	interface Props {
		name: string;
		className?: string;
	}

	let { name, className = '' }: Props = $props();
</script>

<span
	class="finder-sidebar-svg-wrapper {className}"
	style="width:16px;height:16px;display:flex;flex-shrink:0;"
	aria-hidden="true"
>
	{#if name === 'airdrop'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<circle cx="12" cy="12" r="2" fill="currentColor" />
			<path d="M12 7a5 5 0 0 1 5 5M7 12a5 5 0 0 1 5-5" />
			<path d="M12 3a9 9 0 0 1 9 9M3 12A9 9 0 0 1 12 3" />
		</svg>
	{:else if name === 'recents'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<circle cx="12" cy="12" r="9" />
			<polyline points="12 6 12 12 16 14" />
		</svg>
	{:else if name === 'applications'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<rect x="3" y="3" width="6" height="6" rx="1.5" />
			<rect x="15" y="3" width="6" height="6" rx="1.5" />
			<rect x="15" y="15" width="6" height="6" rx="1.5" />
			<rect x="3" y="15" width="6" height="6" rx="1.5" />
		</svg>
	{:else if name === 'desktop'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<rect x="2" y="4" width="20" height="11" rx="1.5" />
			<path d="M12 15v4M9 19h6" />
		</svg>
	{:else if name === 'documents'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
			<polyline points="14 2 14 8 20 8" />
		</svg>
	{:else if name === 'downloads'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
			<polyline points="7 10 12 15 17 10" />
			<line x1="12" y1="15" x2="12" y2="3" />
		</svg>
	{:else if name === 'icloud-drive' || name === 'icloud'}
		<!-- iCloud Drive -->
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path
				d="M6.2 18.2h11.55a4.1 4.1 0 0 0 .42-8.18 6.15 6.15 0 0 0-11.98-1.15 4.75 4.75 0 0 0 .01 9.33Z"
			/>
		</svg>
	{:else if name === 'shared'}
		<!-- Shared -->
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<!-- Folder body -->
			<path
				d="M3.1 8.6V6.75c0-.9.73-1.65 1.65-1.65h4.1l2.05 2.05h8.35c.9 0 1.65.73 1.65 1.65v.75"
			/>
			<path
				d="M3.1 8.6h13.1M3.1 8.6v9.65c0 1.25.85 2.25 2.1 2.25h12.3c1.25 0 2.1-1 2.1-2.25v-4.2"
			/>

			<!-- User badge -->
			<circle cx="18.1" cy="10.2" r="3.8" fill="none" />
			<circle cx="18.1" cy="9.2" r="0.85" fill="currentColor" stroke="none" />
			<path d="M16.65 12.45c.16-1.05.7-1.65 1.45-1.65s1.29.6 1.45 1.65" />
		</svg>
	{:else if name === 'macintoshHD' || name === 'macintoshHD'}
		<!-- Macintosh HD -->
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<!-- Drive body -->
			<path
				d="M7.1 3.7h9.8c1.8 0 3.2 1.1 3.7 2.8l2.1 8.2c.6 2.3-1.1 4.6-3.6 4.6H4.9c-2.5 0-4.2-2.3-3.6-4.6l2.1-8.2c.5-1.7 1.9-2.8 3.7-2.8Z"
			/>

			<!-- Horizontal separator -->
			<path d="M2.3 14.8h19.4" />

			<!-- Activity indicators -->
			<g stroke-width="1.3">
				<path d="M14.2 16.4v1.4" />
				<path d="M15.9 16.4v1.4" />
				<path d="M17.6 16.4v1.4" />
				<path d="M19.3 16.4v1.4" />
			</g>
		</svg>
	{:else if name === 'iphone'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<rect x="7" y="2" width="10" height="20" rx="2" />
			<line x1="10" y1="5" x2="14" y2="5" />
			<circle cx="12" cy="18" r="0.8" fill="currentColor" />
		</svg>
	{:else if name === 'network'}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<circle cx="12" cy="12" r="10" />
			<line x1="2" y1="12" x2="22" y2="12" />
			<path
				d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
			/>
		</svg>
	{:else}
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
		>
			<circle cx="12" cy="12" r="10" />
		</svg>
	{/if}
</span>

<script lang="ts">
	let { name }: { name: string } = $props();
</script>

<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
	stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{#if name === 'search'}
		<circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
	{:else if name === 'radio'}
		<circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
		<path d="M8.5 8.5a5 5 0 0 0 0 7m7-7a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13m13-13a9.2 9.2 0 0 1 0 13M3 3a12.8 12.8 0 0 0 0 18M21 3a12.8 12.8 0 0 1 0 18" />
	{:else if name === 'recently-added'}
		<circle cx="12" cy="12" r="9.3" /><path d="M12 5.8v6.5H7.8" />
	{:else if name === 'artists'}
		<path d="m4 19 8.5-8.5m-5 4.5 2 2 7-7M12 5.5l6.5 6.5" />
		<path d="M13 4.5a5.2 5.2 0 0 1 7.5 7.1z" fill="currentColor" stroke="none" />
		<path d="M12 15v6" />
	{:else if name === 'albums'}
		<path d="M8 2.7h8M5.5 5.7h13" /><rect x="4" y="8.5" width="16" height="13" rx="2.8" />
	{:else if name === 'songs'}
		<path d="M10 4.8 19 3v12.2c0 2.1-2.3 3.6-4.2 3.6-1.6 0-2.7-.9-2.7-2.2 0-1.9 2.3-3.5 4.4-3.4V7.1L12 8v10c0 2-2.4 3.5-4.4 3.5-1.7 0-2.7-.9-2.7-2.3 0-2 2.5-3.5 5.1-3.4z" fill="currentColor" stroke="none" />
	{:else if name === 'all-playlists'}
		{#each [4, 10, 16] as x}
			{#each [4, 10, 16] as y}<rect {x} {y} width="4" height="4" rx="0.8" />{/each}
		{/each}
	{:else}
		<path d="M3 6h12M3 11h9M3 16h6m8-8 4-1v9" />
		<ellipse cx="18" cy="17" rx="3" ry="2.3" fill="currentColor" stroke="none" />
	{/if}
</svg>

<script lang="ts">
	interface Props {
		onClose?: () => void;
		onMinimize?: () => void;
		onZoom?: () => void;
	}

	let { onClose, onMinimize, onZoom }: Props = $props();
</script>

<div class="finder-traffic-lights">
	<button class="finder-traffic-light finder-traffic-light--close" onclick={onClose} aria-label="Close" title="Close"></button>
	<button class="finder-traffic-light finder-traffic-light--minimize" onclick={onMinimize} aria-label="Minimize" title="Minimize"></button>
	<button class="finder-traffic-light finder-traffic-light--maximize" onclick={onZoom} aria-label="Maximize" title="Maximize"></button>
</div>

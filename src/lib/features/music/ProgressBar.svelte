<script lang="ts">
	import { t } from '$lib/i18n/locale.svelte';

	interface Props {
		audioEl: HTMLAudioElement | null;
		duration: number;
		externalElapsed?: number;
		onSeekExternal?: (seconds: number) => void;
		compact?: boolean;
	}

	let { audioEl, duration, externalElapsed, onSeekExternal, compact = false }: Props = $props();

	let progress = $state(0);
	let mediaDuration = $state(0);

	const totalDuration = $derived(mediaDuration > 0 ? mediaDuration : Math.max(duration || 0, 0));
	const progressPercent = $derived(Math.min(Math.max(progress, 0), 1) * 100);
	const elapsed = $derived((progressPercent / 100) * totalDuration);

	function clamp(value: number, min: number, max: number) {
		return Math.min(Math.max(value, min), max);
	}

	function formatTime(seconds: number): string {
		if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = Math.floor(seconds % 60);
		return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
	}

	$effect(() => {
		const audio = audioEl;
		const fallbackDuration = Math.max(duration || 0, 0);
		const externallyControlled = externalElapsed !== undefined;

		if (!audio) {
			mediaDuration = fallbackDuration;
			return;
		}

		const update = () => {
			const nativeDuration =
				Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
			mediaDuration = nativeDuration || fallbackDuration;
			if (externallyControlled) return;
			progress = mediaDuration > 0 ? clamp(audio.currentTime / mediaDuration, 0, 1) : 0;
		};

		audio.addEventListener('timeupdate', update);
		audio.addEventListener('durationchange', update);
		audio.addEventListener('loadedmetadata', update);
		audio.addEventListener('seeked', update);
		update();

		return () => {
			audio.removeEventListener('timeupdate', update);
			audio.removeEventListener('durationchange', update);
			audio.removeEventListener('loadedmetadata', update);
			audio.removeEventListener('seeked', update);
		};
	});

	$effect(() => {
		const currentElapsed = externalElapsed;
		if (currentElapsed === undefined) return;
		const total = Math.max(duration || 0, 0);
		mediaDuration = total;
		progress = total > 0 ? clamp(currentElapsed / total, 0, 1) : 0;
	});

	function seekTo(seconds: number) {
		if (totalDuration <= 0) return;
		const nextTime = clamp(seconds, 0, totalDuration);

		if (externalElapsed !== undefined) {
			if (!onSeekExternal) return;
			onSeekExternal(nextTime);
			progress = nextTime / totalDuration;
			return;
		}

		if (!audioEl) return;
		try {
			audioEl.currentTime = nextTime;
			progress = nextTime / totalDuration;
		} catch {
			// Metadata not loaded yet
		}
	}

	function handleSeek(event: MouseEvent) {
		const track = event.currentTarget as HTMLElement;
		const rect = track.getBoundingClientRect();
		if (rect.width <= 0 || totalDuration <= 0) return;
		const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
		seekTo(ratio * totalDuration);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (totalDuration <= 0) return;
		const step = event.shiftKey ? 10 : 5;
		switch (event.key) {
			case 'ArrowLeft':
				event.preventDefault();
				seekTo(elapsed - step);
				break;
			case 'ArrowRight':
				event.preventDefault();
				seekTo(elapsed + step);
				break;
			case 'Home':
				event.preventDefault();
				seekTo(0);
				break;
			case 'End':
				event.preventDefault();
				seekTo(totalDuration);
				break;
		}
	}
</script>

<div class="music-progress" class:compact>
	{#if !compact}
		<span class="music-progress-time">{formatTime(elapsed)}</span>
	{/if}

	<div
		class="music-progress-track"
		role="slider"
		tabindex={totalDuration > 0 ? 0 : -1}
		aria-label={t('Track progress')}
		aria-valuemin={0}
		aria-valuemax={Math.round(totalDuration)}
		aria-valuenow={Math.round(elapsed)}
		aria-valuetext={`${formatTime(elapsed)} of ${formatTime(totalDuration)}`}
		aria-disabled={totalDuration <= 0}
		onclick={handleSeek}
		onkeydown={handleKeydown}
	>
		<div class="music-progress-fill" style="width: {progressPercent}%"></div>
		<div class="music-progress-thumb" style="left: {progressPercent}%"></div>
	</div>

	{#if !compact}
		<span class="music-progress-time">{formatTime(totalDuration)}</span>
	{/if}
</div>

<style lang="scss">
	.music-progress {
		display: flex;
		width: 100%;
		min-width: 0;
		align-items: center;
		gap: 8px;
		user-select: none;

		&.compact {
			gap: 6px;
		}

		&-time {
			flex: 0 0 32px;
			min-width: 32px;
			color: var(--m-secondary);
			font-size: 10px;
			font-variant-numeric: tabular-nums;
			line-height: 1;
			white-space: nowrap;
		}

		&-time:first-child {
			color: var(--m-text);
			text-align: left;
		}

		&-time:last-child {
			text-align: right;
		}

		&-track {
			position: relative;
			height: 4px;
			min-width: 0;
			flex: 1;
			border-radius: 999px;
			background: color-mix(in srgb, var(--m-secondary) 30%, transparent);
			cursor: pointer;
			outline: none;
			touch-action: pan-y;

			&:hover .music-progress-fill {
				background: var(--m-accent);
			}

			&:hover .music-progress-thumb,
			&:focus-visible .music-progress-thumb {
				transform: translate(-50%, -50%) scale(1);
			}

			&:focus-visible {
				outline: 2px solid color-mix(in srgb, var(--m-accent) 70%, transparent);
				outline-offset: 4px;
			}

			&:active .music-progress-thumb {
				transform: translate(-50%, -50%) scale(1.15);
			}
		}

		&-fill {
			position: absolute;
			top: 0;
			left: 0;
			height: 100%;
			border-radius: inherit;
			background: var(--m-accent);
			pointer-events: none;
			transition: width 80ms linear;
		}

		&-thumb {
			position: absolute;
			top: 50%;
			width: 10px;
			height: 10px;
			border-radius: 50%;
			background: var(--m-accent);
			box-shadow:
				0 0 0 2px color-mix(in srgb, var(--m-text) 14%, transparent),
				0 1px 4px color-mix(in srgb, var(--m-text) 30%, transparent);
			pointer-events: none;
			transform: translate(-50%, -50%) scale(0);
			transition: transform 120ms ease;
		}
	}

	@media (hover: none) {
		.music-progress-thumb {
			transform: translate(-50%, -50%) scale(1);
		}
	}
</style>

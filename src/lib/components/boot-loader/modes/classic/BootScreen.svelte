<script lang="ts">
	import { onMount } from 'svelte';
	import AppleLogo from '$lib/assets/icons/preloader/Apple_Logo_Test.svg';

	interface Props {
		onComplete: () => void;
	}
	let { onComplete }: Props = $props();

	let completed = false;

	const finish = () => {
		if (completed) return;
		completed = true;
		onComplete();
	};

	const handleAnimationEnd = (event: AnimationEvent) => {
		if (event.target === event.currentTarget) finish();
	};

	onMount(() => {
		const fallback = setTimeout(finish, 4000);
		return () => clearTimeout(fallback);
	});
</script>

<div
	class="classic-boot"
	role="status"
	aria-label="Starting macweb.dev System 7"
	onanimationend={handleAnimationEnd}
>
	<div class="classic-boot__dialog">
		<div class="classic-boot__titlebar">
			<span class="classic-boot__title">Welcome to macweb.dev</span>
		</div>
		<div class="classic-boot__body">
			<img
				src={AppleLogo}
				alt=""
				class="classic-boot__logo"
				draggable="false"
				fetchpriority="high"
				decoding="async"
			/>
			<span class="classic-boot__label">Starting up...</span>
			<div class="classic-boot__progress">
				<div class="classic-boot__progress-fill"></div>
			</div>
		</div>
	</div>
</div>

<script lang="ts">
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	// Enough repeats for one half of the track to be longer than a tall screen
	const REPEATS = 8;

	let label = $derived(miscLabels.currentlyInBeta[siteState.language]);
	// Drop the closing heart so repeats don't show two hearts in a row
	let phrase = $derived(label.replace(/\s*♡\s*$/, ''));
</script>

<div
	class="fixed top-0 right-0 z-1 h-[calc(100dvh-55px)] w-14 shrink-0 overflow-hidden border-b border-l bg-white"
>
	<div
		class="flex h-14 w-[calc(100dvh-55px)] origin-top-left translate-x-14 rotate-90 items-center whitespace-nowrap"
	>
		<span class="sr-only">{label}</span>
		<!-- Two identical halves: moving by exactly one half loops without a jump -->
		<div class="marquee flex w-max shrink-0" aria-hidden="true">
			{#each { length: REPEATS * 2 } as _, i (i)}
				<span class="pr-1">{phrase}</span>
			{/each}
		</div>
	</div>
</div>

<style>
	.marquee {
		animation: marquee 80s linear infinite;
	}

	.marquee:hover {
		animation-play-state: paused;
	}

	@keyframes marquee {
		to {
			transform: translateX(-50%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee {
			animation: none;
		}
	}
</style>

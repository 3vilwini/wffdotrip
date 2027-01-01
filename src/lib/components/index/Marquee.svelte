<script lang="ts">
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	const REPEATS = 8;

	let label = $derived(miscLabels.currentlyInBeta[siteState.language]);
	let phrase = $derived(label.replace(/\s*♡\s*$/, ''));
	let split = $derived(phrase.lastIndexOf('♡') + 1);
</script>

<span class="sr-only">{label}</span>
<div class="marquee flex h-full w-max shrink-0 items-center" aria-hidden="true">
	{#each { length: REPEATS * 2 } as _, i (i)}
		<span class="pr-1 text-[17.25px] leading-tight tracking-[-0.01em]"
			>{phrase.slice(0, split)}<span class="font-serif text-lg leading-tight tracking-[-0.01em]"
				>{phrase.slice(split)}</span
			></span
		>
	{/each}
</div>

<style>
	.marquee {
		animation: marquee 160s linear infinite;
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

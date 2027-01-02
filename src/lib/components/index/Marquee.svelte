<script lang="ts">
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';
	import { page } from '$app/state';

	let { title = '', icon = '♡', isActive = false } = $props();

	let repeats = $derived(title ? Math.ceil(480 / (title.length + 3)) : 8);
	let beta = $derived(miscLabels.currentlyInBeta[siteState.language]);
	let resident = $derived(
		page.data.resident &&
			`♡ ${miscLabels.currentResident[siteState.language]} ♡ ${page.data.resident.name}`
	);
	let label = $derived(title || resident || beta);
	let phrase = $derived(label.replace(/\s*♡\s*$/, ''));
	let split = $derived(phrase.lastIndexOf('♡') + 1);
</script>

<span class="sr-only">{label}</span>
<div
	class="marquee flex h-full w-max shrink-0 items-center"
	class:still={title}
	class:active={isActive}
	aria-hidden="true"
>
	{#each { length: repeats * 2 } as _, i (i)}
		{#if title}
			<span class="pr-2 font-mono text-xs">{title} {icon}</span>
		{:else}
			<span class="pr-1 text-[17.25px] leading-tight tracking-[-0.01em]"
				>{phrase.slice(0, split)}<span class="font-serif text-lg leading-tight tracking-[-0.01em]"
					>{phrase.slice(split)}</span
				></span
			>
		{/if}
	{/each}
</div>

<style>
	.marquee {
		animation: marquee 160s linear infinite;
	}

	.marquee:hover,
	.still {
		animation-play-state: paused;
	}

	@media (width >= 40rem) {
		:global(h2:is(:hover, :has(+ :hover))) .still {
			animation-play-state: running;
		}
	}

	@media (width < 40rem) {
		.still.active {
			animation-play-state: running;
		}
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

<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { miscLabels } from '$lib/content/misc';
	import { setTheme, siteState, themes } from '$lib/states.svelte';

	let { class: className = '' } = $props();

	const options = {
		question: { label: miscLabels.questionMode, swatch: 'pink bg-lightgrey' },
		pink: { label: miscLabels.pinkMode, swatch: 'pink bg-white' },
		light: { label: miscLabels.lightMode, swatch: 'pink bg-[#f8f8f8]' }
	};

	onMount(() => {
		const { classList } = document.documentElement;
		siteState.theme = themes.find((theme) => classList.contains(theme)) ?? 'light';
	});
</script>

<div class="{page.url.pathname === '/residency' ? 'hidden' : 'flex'} gap-6 {className}">
	{#each Object.entries(options) as [theme, { label, swatch }]}
		<button
			onclick={() => setTheme(theme)}
			aria-label={label[siteState.language]}
			aria-pressed={siteState.theme === theme}
			class="cursor-pointer rounded-full border p-0.75 transition {siteState.theme === theme
				? 'border-current'
				: 'border-transparent'} hover:border-dashed hover:border-current"
		>
			<span class="{swatch} block size-4 rounded-full border border-black"></span>
		</button>
	{/each}
</div>

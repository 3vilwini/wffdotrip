<script lang="ts">
	import { onMount } from 'svelte';
	import { miscLabels } from '$lib/content/misc';
	import { setTheme, siteState, themes } from '$lib/states.svelte';

	let { class: className = '' } = $props();

	const options = {
		question: { label: miscLabels.questionMode, title: 'chaos mode', swatch: 'bg-purple' },
		pink: { label: miscLabels.pinkMode, title: 'the white pube', swatch: 'bg-[#ffcece]' },
		light: { label: miscLabels.lightMode, title: 'white is not neutral', swatch: 'bg-[#f8f8f8]' }
	};

	onMount(() => {
		const { classList } = document.documentElement;
		siteState.theme = themes.find((theme) => classList.contains(theme)) ?? 'light';
	});
</script>

<div class="flex gap-6 {className}">
	{#each Object.entries(options) as [theme, { label, title, swatch }]}
		<button
			onclick={() => setTheme(theme)}
			{title}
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

<script lang="ts">
	import { onMount } from 'svelte';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	let { class: className = '' } = $props();

	// The colours for each are in layout.css
	const themes = {
		light: miscLabels.lightMode,
		gradient: miscLabels.gradientMode,
		pink: miscLabels.pinkMode
	};

	// app.html sets the starting theme before the page is drawn
	onMount(() => {
		const { classList } = document.documentElement;
		siteState.theme = Object.keys(themes).find((theme) => classList.contains(theme)) ?? 'light';
	});

	const setTheme = (theme) => {
		siteState.theme = theme;
		document.documentElement.classList.remove(...Object.keys(themes));
		document.documentElement.classList.add(theme);
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Storage can be blocked: the choice then lasts until the page is reloaded
		}
	};
</script>

<div class="flex gap-6 {className}">
	{#each Object.entries(themes) as [theme, label]}
		<button
			onclick={() => setTheme(theme)}
			aria-label={label[siteState.language]}
			aria-pressed={siteState.theme === theme}
			class="cursor-pointer rounded-full border p-0.75 transition {siteState.theme === theme
				? 'border-current'
				: 'border-transparent'} hover:border-dashed hover:border-current"
		>
			<span class="{theme} block size-4 rounded-full border border-black bg-white"></span>
		</button>
	{/each}
</div>

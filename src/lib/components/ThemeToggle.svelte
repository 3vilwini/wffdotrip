<script lang="ts">
	import { onMount } from 'svelte';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	let { class: className = '' } = $props();

	// app.html sets the starting theme before the page is drawn
	onMount(() => {
		siteState.isDark = document.documentElement.classList.contains('dark');
	});

	const toggle = () => {
		siteState.isDark = !siteState.isDark;
		document.documentElement.classList.toggle('dark', siteState.isDark);
		try {
			localStorage.setItem('theme', siteState.isDark ? 'dark' : 'light');
		} catch {
			// Storage can be blocked: the choice then lasts until the page is reloaded
		}
	};
</script>

<button onclick={toggle} class="cursor-pointer {className}">
	{(siteState.isDark ? miscLabels.lightMode : miscLabels.darkMode)[siteState.language]}
</button>

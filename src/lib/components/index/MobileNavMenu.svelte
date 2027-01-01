<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import { navMenuItems } from '$lib/content/misc';
	import { resolve } from '$app/paths';
	import ThemeToggle from '../ThemeToggle.svelte';
</script>

<div class="w-full">
	<a
		href={resolve("/faq")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-4 text-lg text-white"
	>
		{navMenuItems.faq[siteState.language]}
	</a>
	<a
		href={resolve("/privacy")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-4 text-lg text-white"
	>
		{navMenuItems.privacy[siteState.language]}
	</a>
	<a
		href={resolve("/cost")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-4 text-lg text-white"
	>
		{navMenuItems.cost[siteState.language]}
	</a>
	<ThemeToggle
		class="flex w-full items-center justify-center border-b border-dashed border-white bg-black px-4 py-4 text-lg text-white"
	></ThemeToggle>
</div>

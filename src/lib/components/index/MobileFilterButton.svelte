<script lang="ts">
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	let { isOpen, onclick } = $props();
</script>

<button
	{onclick}
	aria-expanded={isOpen}
	class="flex h-10 w-full cursor-pointer items-center justify-center gap-3 border-b font-mono text-xs"
>
	{miscLabels.filter[siteState.language]}
	<svg
		viewBox="0 0 10 10"
		fill="none"
		stroke="currentColor"
		class="size-2.5 {isOpen ? 'rotate-180' : ''}"
	>
		<path d="M1 3L5 7L9 3" />
	</svg>
</button>

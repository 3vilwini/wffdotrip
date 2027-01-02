<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import { miscLabels, navMenuItems } from '$lib/content/misc';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<div class="w-full">
	<a
		href={resolve("/faq")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg text-white even:font-serif"
	>
		{navMenuItems.aboutTheProject[siteState.language]}
	</a>
	{#if page.data.resident}
		<a
			href={resolve('/residency')}
			class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg text-white even:font-serif"
		>
			{miscLabels.currentResident[siteState.language]}
		</a>
	{/if}
	<a
		href="{resolve('/faq')}#submissions-faq"
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg text-white even:font-serif"
	>
		{navMenuItems.privacy[siteState.language]}
	</a>
	<a
		href={resolve("/cost")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg text-white even:font-serif"
	>
		{navMenuItems.cost[siteState.language]}
	</a>
</div>

<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import { miscLabels, navMenuItems } from '$lib/content/misc';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<div class="w-full">
	<a
		href={resolve("/faq")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg leading-7 text-white even:font-serif even:text-[20.5px]"
	>
		{navMenuItems.aboutTheProject[siteState.language]}
	</a>
	{#if page.data.resident}
		<a
			href={resolve('/residency')}
			class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg leading-7 text-white even:font-serif even:text-[20.5px]"
		>
			{miscLabels.currentResident[siteState.language]}
		</a>
	{/if}
	<a
		href="{resolve('/faq')}#submissions-faq"
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg leading-7 text-white even:font-serif even:text-[20.5px]"
	>
		{navMenuItems.privacy[siteState.language]}
	</a>
	<a
		href={resolve("/cost")}
		class="flex cursor-pointer items-center justify-center border-b border-dashed border-white bg-black px-4 py-2.5 text-lg leading-7 text-white even:font-serif even:text-[20.5px]"
	>
		{navMenuItems.cost[siteState.language]}
	</a>
</div>

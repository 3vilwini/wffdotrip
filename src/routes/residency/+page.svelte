<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import DraggableImage from '$lib/components/DraggableImage.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import { resolve } from '$app/paths';
	import { siteState } from '$lib/states.svelte';

	let { data } = $props();
	let resident = $derived(data.resident);
	let images = $derived(resident.images?.filter((image) => image.asset).slice(0, 6) ?? []);
	let lifted = $state([]);

	const translated = (field) => field?.[siteState.language] ?? field?.EN;
</script>

<div class="sticky top-0 z-10 bg-white sm:hidden">
	<MobileIndexHeader></MobileIndexHeader>
</div>

<div class="hidden lg:block">
	<CurrentResidentBanner left></CurrentResidentBanner>
	<CurrentResidentBanner></CurrentResidentBanner>
</div>

<div class="grid gap-8 overflow-x-clip p-3 pt-6 sm:p-6 lg:grid-cols-2 lg:px-20">
	<div class="gap-16 lg:col-span-2 lg:flex">
		<a href={resolve('/')} class="mb-10 hidden shrink-0 self-start sm:block">
			<img src={logo} alt="WORKFORFREE.RIP" class="w-60" />
		</a>
		<div>
			<h1 class="sr-only">{resident.name}</h1>
			<p class="mb-3 font-serif text-xl">{translated(resident.intro)}</p>
			<h2 class="text-3xl leading-none text-balance sm:text-4xl sm:leading-none xl:text-6xl xl:leading-none">
				{translated(resident.question)}
			</h2>
		</div>
	</div>
	<div>
		<div class="max-w-md font-mono text-xs leading-[1.4]">
			{#if resident.formQuestions?.length}
				<div class="mb-8 flex flex-col gap-6 border border-dashed p-4">
					{#each resident.formQuestions as { _key, question, options } (_key)}
						<div>
							<p class="mb-2">{translated(question)}</p>
							<ul class="flex gap-x-4 gap-y-1 {options?.length > 2 ? 'flex-col' : ''}">
								{#each options ?? [] as option (option._key)}
									<li class="flex items-start gap-2">
										<span aria-hidden="true" class="mt-0.5 size-2.5 shrink-0 border"></span>
										{translated(option)}
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			{/if}
			<BlockContent value={translated(resident.text)}></BlockContent>
		</div>
	</div>
	<div class="isolate grid grid-cols-2 content-start items-start gap-3 sm:gap-6">
		{#each images as image, index (image._key)}
			<DraggableImage
				{image}
				zIndex={lifted.indexOf(index) + 1}
				onlift={() => (lifted = [...lifted.filter((i) => i !== index), index])}
			></DraggableImage>
		{/each}
	</div>
</div>

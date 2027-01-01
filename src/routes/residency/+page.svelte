<script lang="ts">
	import logo2 from '$lib/assets/logo2.png';
	import DraggableImage from '$lib/components/DraggableImage.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import SubmitEntryButton from '$lib/components/index/SubmitEntryButton.svelte';
	import { resolve } from '$app/paths';
	import { siteState } from '$lib/states.svelte';

	let { data } = $props();
	let resident = $derived(data.resident);
	let images = $derived(resident.images?.filter((image) => image.asset).slice(0, 9) ?? []);
	let lifted = $state([]);

	const translated = (field) => field?.[siteState.language] ?? field?.EN;
</script>

<div class="sticky top-0 z-10 bg-white sm:hidden">
	<MobileIndexHeader></MobileIndexHeader>
</div>

<div
	class="fixed top-0 left-0 z-1 hidden h-[calc(100dvh-3.5rem)] w-14 flex-col justify-end border-r bg-white font-mono sm:flex"
>
	<a href={resolve('/')}>
		<img
			src={logo2}
			alt="WORKFORFREE.RIP"
			class="absolute top-3 left-12.25 w-40 min-w-40 origin-top-left rotate-90"
		/>
	</a>
	<SubmitEntryButton
		class="mb-6 self-center px-4 py-2 text-xl leading-none whitespace-nowrap [writing-mode:vertical-rl]"
	></SubmitEntryButton>
</div>

<div class="hidden lg:block">
	<CurrentResidentBanner></CurrentResidentBanner>
</div>

<div
	class="relative isolate flex flex-col gap-8 overflow-x-clip p-3 pt-12 sm:p-6 sm:pt-12 sm:pl-20 lg:pr-20"
>
	<div class="flex flex-col gap-8 xl:min-h-[calc(100dvh-6.5rem)] xl:gap-4 xl:pb-3">
		<div class="relative pb-24 xl:grow xl:pb-0">
			<div class="pointer-events-none relative z-10 text-center">
				<h1 class="sr-only">{resident.name}</h1>
				<p class="mb-3 font-serif text-xl">{translated(resident.intro)}</p>
				<h2 lang="en" class="text-[14vw] leading-[0.9] font-bold tracking-tighter text-balance sm:text-[11vw] lg:text-[7.8vw]">
					{resident.question?.EN}
				</h2>
			</div>
			<div class="absolute inset-x-0 top-10 bottom-0">
				{#each images as image, index (image._key)}
					<DraggableImage
						{image}
						position={data.positions[index]}
						zIndex={lifted.indexOf(index) + 1}
						onlift={() => (lifted = [...lifted.filter((i) => i !== index), index])}
					></DraggableImage>
				{/each}
			</div>
		</div>
		<div
			class="pointer-events-none relative z-10 grid gap-4 font-mono text-xs leading-[1.4] *:pointer-events-auto xl:grid-cols-3 xl:gap-6"
		>
			{#each translated(resident.text) ?? [] as block (block._key)}
				<div
					class="max-w-md [&_a]:font-sans [&_a]:text-sm [&_a]:no-underline [&_a:hover]:underline [&_a:nth-of-type(even)]:font-serif"
				>
					<BlockContent value={[block]}></BlockContent>
				</div>
			{/each}
		</div>
	</div>
	{#if resident.formQuestions?.length}
		<div
			class="relative z-10 grid max-w-md items-start gap-3 font-mono text-xs leading-[1.4] xl:max-w-none xl:grid-cols-3 xl:gap-6"
		>
			{#each resident.formQuestions as { _key, question, options } (_key)}
				<div class="border border-dashed p-4 xl:w-11/12">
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
</div>

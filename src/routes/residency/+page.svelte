<script lang="ts">
	import logo2 from '$lib/assets/logo2.png';
	import DraggableBox from '$lib/components/DraggableBox.svelte';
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

{#snippet picture(image, index)}
	<DraggableImage
		{image}
		position={data.positions[index]}
		phonePosition={data.phonePositions[index]}
		zIndex={lifted.indexOf(index) + 2}
		onlift={() => (lifted = [...lifted.filter((i) => i !== index), index])}
	></DraggableImage>
{/snippet}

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
	class="relative isolate flex flex-col gap-8 overflow-x-clip p-3 pt-12 sm:p-6 sm:pt-12 sm:pl-20 lg:pr-20 xl:pb-0"
>
	<div class="relative flex flex-col gap-8 xl:min-h-[calc(100dvh-6.5rem)] xl:gap-4 xl:pb-3">
		<div class="relative sm:pb-24 xl:static xl:grow xl:pb-0">
			<div class="pointer-events-none relative z-1 text-center">
				<h1 class="sr-only">{resident.name}</h1>
				<p class="mb-3 font-serif text-xl">{translated(resident.intro)}</p>
				<h2 lang="en" class="text-[12.5vw] leading-[0.9] font-bold tracking-tighter text-balance sm:text-[9.5vw] lg:text-[6.8vw]">
					{resident.question?.EN}
				</h2>
			</div>
			<div class="relative mt-6 h-[65vw] max-sm:[&>:nth-child(n+4)]:hidden sm:absolute sm:inset-x-0 sm:top-10 sm:bottom-0 sm:mt-0 sm:h-auto">
				{#each images as image, index (image._key)}
					{@render picture(image, index)}
				{/each}
			</div>
		</div>
		<div
			class="pointer-events-none grid gap-8 font-mono text-xs leading-[1.4] xl:min-h-80 xl:grid-cols-3 xl:gap-6"
		>
			<div
				class="pointer-events-auto max-w-md xl:col-start-3 xl:mb-8 xl:self-end [&_a]:font-sans [&_a]:text-lg [&_a]:no-underline sm:[&_a]:text-sm"
			>
				<BlockContent value={translated(resident.text)}></BlockContent>
			</div>
			{#if resident.formQuestions?.length}
				<div
					class="grid max-w-md gap-3 max-sm:order-first xl:col-span-2 xl:col-start-1 xl:row-start-1 xl:max-w-none xl:grid-cols-3 xl:gap-10"
				>
					{#each resident.formQuestions as { _key, question, options } (_key)}
						<DraggableBox
							class="pointer-events-auto border border-dashed bg-purple/50 p-4 hover:bg-transparent xl:max-w-64 xl:self-end xl:nth-[3n]:self-start"
						>
							<p class="mb-2">{translated(question)}</p>
							<ul class="flex gap-x-4 gap-y-1 {options?.length > 2 ? 'flex-col' : ''}">
								{#each options ?? [] as option (option._key)}
									<li class="flex items-start gap-2">
										<span aria-hidden="true" class="mt-0.5 size-2.5 shrink-0 border"></span>
										{translated(option)}
									</li>
								{/each}
							</ul>
						</DraggableBox>
					{/each}
				</div>
			{/if}
			{#if images.length > 3}
				<div class="pointer-events-auto relative order-first h-[65vw] sm:hidden">
					{#each images.slice(3, 6) as image, index (image._key)}
						{@render picture(image, index + 3)}
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

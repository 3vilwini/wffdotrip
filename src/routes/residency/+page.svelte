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
	let images = $derived(resident.images?.filter((image) => image.asset).slice(0, 6) ?? []);
	let lifted = $state([]);
	let words = $derived(resident.question?.EN?.split(/\s+/) ?? []);
	let inlineImages = $derived([...images, ...images.slice(0, 4)]);
	let gap = $derived(words.length / (inlineImages.length + 1));

	const translated = (field) => field?.[siteState.language] ?? field?.EN;

	let text = $derived(translated(resident.text) ?? []);
	let bio = $derived(text.filter((block) => !block.markDefs?.length));
	let links = $derived(
		text
			.filter((block) => block.markDefs?.length)
			.map(({ _key, children, markDefs }) => {
				const spans = children.map(({ text: label, marks }) => ({
					label: label.trim(),
					href: markDefs.find((mark) => marks?.includes(mark._key))?.href
				}));
				const first = spans.findIndex((span) => span.href);
				return { _key, icon: spans[first - 1]?.label, ...spans[first], by: spans[first + 1] };
			})
	);
</script>

{#snippet picture(image, index, position, className)}
	<DraggableImage
		{image}
		{position}
		class={className}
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
	class="relative isolate flex flex-col gap-8 overflow-x-clip p-3 pt-12 sm:p-6 sm:pt-12 sm:pl-20 lg:pr-20 xl:pt-6 xl:pb-0"
>
	<div
		class="relative flex flex-col gap-8 xl:min-h-[calc(100dvh-5rem)] xl:gap-4"
		data-bounds
	>
		<div class="xl:grow">
			<div class="pointer-events-none relative z-1 text-center">
				<h1 class="sr-only">{resident.name}</h1>
				<p class="mb-3 font-serif text-xl">{translated(resident.intro)}</p>
				<h2 lang="en" class="text-[12.5vw] leading-[0.9] font-bold tracking-tighter text-balance sm:text-[9.5vw] lg:text-[6.8vw]">
					{#each words as word, idx (idx)}
						{@const index = inlineImages.findIndex((_, i) => Math.round((i + 1) * gap) === idx + 1)}
						{word}
						{#if index >= 0}
							<span
								class="pointer-events-auto relative hidden h-[0.72em] sm:inline-block"
								style:aspect-ratio={inlineImages[index].asset._ref.split('-')[2].replace('x', '/')}
							>
								{@render picture(inlineImages[index], index, undefined, 'w-full')}
							</span>
							{' '}
						{/if}
					{/each}
				</h2>
			</div>
			<div class="relative mt-6 h-[65vw] sm:hidden" data-bounds>
				{#each images.slice(0, 3) as image, index (image._key)}
					{@render picture(image, index, data.positions[index], 'w-40')}
				{/each}
			</div>
		</div>
		<div
			class="pointer-events-none grid gap-8 font-mono text-xs leading-[1.4] xl:-mx-6 xl:grid-cols-4 xl:gap-0 xl:border-t"
		>
			<div class="pointer-events-auto max-w-md xl:col-start-4 xl:max-w-none xl:border-l xl:p-4">
				<BlockContent value={bio}></BlockContent>
			</div>
			<div
				class="pointer-events-auto max-w-md max-xl:border-t xl:col-start-3 xl:row-start-1 xl:max-w-none xl:border-l"
			>
				{#each links as { _key, icon, label, href, by }, idx (_key)}
					<div class="relative flex gap-2 border-b py-2.5 last:border-b-0 leading-tight hover:bg-purple/50 xl:px-4">
						{#if icon}<span class="font-sans text-lg leading-tight">{icon}</span>{/if}
						<div>
							<a
								{href}
								target="_blank"
								rel="noopener noreferrer"
								class="mr-1 after:absolute after:inset-0 {!icon
									? 'underline'
									: idx % 2 === 0
										? 'font-sans text-lg leading-tight tracking-[-0.01em]'
										: 'font-serif text-[20.5px] leading-tight tracking-[-0.01em]'}">{label}</a
							>
							{#if by?.href}
								<a
									href={by.href}
									target="_blank"
									rel="noopener noreferrer"
									class="relative z-1 underline hover:no-underline">{by.label}</a
								>
							{:else if by}
								<span class="inline-block">{by.label}</span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
			{#if resident.formQuestions?.length}
				<div
					class="max-w-md max-sm:order-first xl:col-span-2 xl:col-start-1 xl:row-start-1 xl:max-w-none xl:p-4"
				>
					<div class="grid gap-3 xl:grid-cols-2 xl:h-full xl:grid-rows-[auto_1fr]">
						{#each resident.formQuestions as { _key, question, options } (_key)}
							<DraggableBox
								class="pointer-events-auto border border-dashed bg-purple/50 p-4 hover:bg-transparent xl:first:row-span-2"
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
				</div>
			{/if}
			{#if images.length > 3}
				<div class="pointer-events-auto relative order-first h-[65vw] sm:hidden" data-bounds>
					{#each images.slice(3) as image, index (image._key)}
						{@render picture(image, index + 3, data.positions[index + 3], 'w-40')}
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

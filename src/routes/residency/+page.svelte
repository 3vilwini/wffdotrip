<script lang="ts">
	import logo2 from '$lib/assets/logo2.png';
	import DraggableBox from '$lib/components/DraggableBox.svelte';
	import EnlargingImage from '$lib/components/EnlargingImage.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import SubmitEntryButton from '$lib/components/index/SubmitEntryButton.svelte';
	import { resolve } from '$app/paths';
	import { siteState } from '$lib/states.svelte';
	import { getThumbnailImg } from '$lib/sanity';

	let { data } = $props();
	let resident = $derived(data.resident);
	let images = $derived(resident.images?.filter((image) => image.asset).slice(0, 6) ?? []);

	let questionSize = $derived.by(() => {
		const sizes = [2, 3, 4, 5, 6].map((lines) => {
			const width = (195 * lines) / (resident.question?.EN?.length || 1);
			return `min(${width}cqw, (100cqh - 3rem) / ${0.9 * lines + 0.1})`;
		});
		return `max(${sizes.join(', ')})`;
	});

	let activeImage = $state(0);
	$effect(() => {
		if (
			!images.length ||
			!matchMedia('(width >= 40rem) and (prefers-reduced-motion: no-preference)').matches
		)
			return;
		const timer = setInterval(() => (activeImage = (activeImage + 1) % images.length), 500);
		return () => clearInterval(timer);
	});

	const translated = (field) => field?.[siteState.language] ?? field?.EN;

	let bio = $derived(translated(resident.text)?.filter((block) => !block.markDefs?.length));
	let links = $derived(
		(resident.text?.EN ?? [])
			.filter((block) => block.markDefs?.length)
			.map(({ _key, children, markDefs }) => {
				const spans = children.map(({ text: label, marks }) => ({
					label: label.trim(),
					isItalic: marks?.includes('em'),
					href: markDefs.find((mark) => marks?.includes(mark._key))?.href
				}));
				const first = spans.findIndex((span) => span.href);
				return { _key, icon: spans[first - 1]?.label, ...spans[first], by: spans[first + 1] };
			})
	);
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
	class="relative isolate flex flex-col gap-8 overflow-x-clip p-3 pt-12 sm:p-6 sm:pt-12 sm:pl-20 md:pb-0 lg:pr-20"
>
	<div
		class="relative flex flex-col gap-8 md:min-h-[calc(100dvh-6.5rem)] md:gap-12"
	>
		<div class="relative z-1 md:min-h-72 md:grow">
			<div class="pointer-events-none text-center md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:[container-type:size]">
				<h1 class="sr-only">{resident.name}</h1>
				<p lang="en" class="mb-3 font-serif text-xl">{resident.intro?.EN}</p>
				<div class="relative">
					<h2 lang="en" style:--question-size={questionSize} class="text-[12.5vw] leading-[0.9] font-bold tracking-tighter text-balance sm:text-[9.5vw] md:text-(length:--question-size)">
						{resident.question?.EN}
					</h2>
					{#if images.length}
						<DraggableBox class="pointer-events-auto absolute inset-0 m-auto hidden h-fit w-[9vw] border transition-[width] hover:w-[22vw] sm:block">
							{#each images as image, idx (image._key)}
								<img
									src={getThumbnailImg(image)}
									alt={image.alt ?? ''}
									draggable="false"
									class="w-full {idx === activeImage ? '' : 'hidden'}"
								/>
							{/each}
						</DraggableBox>
					{/if}
				</div>
			</div>
			<div class="relative mt-6 h-[65vw] sm:hidden" data-bounds>
				{#each images.slice(0, 3) as image, index (image._key)}
					<EnlargingImage {image} position={data.positions[index]} class="w-32"></EnlargingImage>
				{/each}
			</div>
		</div>
		<div
			class="pointer-events-none grid gap-8 font-mono text-xs leading-[1.4] md:-mx-6 md:grid-cols-2 md:gap-0 md:border-t xl:grid-cols-4"
		>
			<div class="pointer-events-auto max-w-md md:col-start-2 md:row-start-2 md:max-w-none md:border-l md:p-4 max-xl:md:border-t xl:col-start-4 xl:row-start-1">
				<BlockContent value={bio}></BlockContent>
			</div>
			<div
				lang="en"
				class="pointer-events-auto max-w-md max-xl:border-t max-sm:-mx-3 max-sm:max-w-none md:row-start-2 md:max-w-none xl:col-start-3 xl:row-start-1 xl:border-l"
			>
				{#each links as { _key, icon, label, href, isItalic, by }, idx (_key)}
					<div class="relative flex gap-2 border-b py-2.5 last:border-b-0 leading-tight hover:bg-lightgrey max-sm:px-3 md:px-4">
						{#if icon}<span class="font-sans text-lg leading-tight">{icon}</span>{/if}
						<div>
							<a
								{href}
								target="_blank"
								rel="noopener noreferrer"
								class="mr-1 after:absolute after:inset-0 {isItalic ? 'italic' : ''} {!icon
									? ''
									: idx % 2 === 0
										? 'font-sans text-lg leading-tight tracking-[-0.01em]'
										: 'font-serif text-[20.5px] leading-tight tracking-[-0.01em]'}">{label}</a
							>
							{#if by}
								<span class="inline-block">{by.label}</span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
			{#if resident.formQuestions?.length}
				<div
					class="max-w-md max-sm:order-first md:col-span-2 md:col-start-1 md:row-start-1 md:max-w-none md:p-4"
				>
					<div class="grid gap-3 md:grid-cols-3 xl:grid-cols-2 xl:h-full xl:grid-rows-[auto_1fr]">
						{#each resident.formQuestions as { _key, question, options } (_key)}
							<div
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
							</div>
						{/each}
					</div>
				</div>
			{/if}
			{#if images.length > 3}
				<div class="pointer-events-auto relative order-first h-[65vw] sm:hidden" data-bounds>
					{#each images.slice(3) as image, index (image._key)}
						<EnlargingImage {image} position={data.positions[index + 3]} class="w-32"></EnlargingImage>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

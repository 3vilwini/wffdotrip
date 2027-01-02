<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import Marquee from '$lib/components/index/Marquee.svelte';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import { costColumns, costSummary } from '$lib/content/misc.js';
	import { fly } from 'svelte/transition';
	let { data } = $props();

	const isBlank = (block) => block.children?.every((child) => !child.text?.trim());
	const withoutBlankEnd = (blocks = []) =>
		blocks.slice(0, blocks.findLastIndex((block) => !isBlank(block)) + 1);

	const linesOf = (blocks = []) =>
		blocks
			.flatMap((block) => (block.children?.map((child) => child.text).join('') ?? '').split('\n'))
			.map((line) => line.trim())
			.filter(Boolean);

	const isPay = (text) =>
		/^\d+€|^(free|gratuit|gratuito|gratis|pro bono|open source|system font|police système|font di sistema|systeemlettertype)$/.test(
			text
		);

	const toItems = (section) => {
		return linesOf(section.description[siteState.language]).map((line) => {
			const parts = line.split('→').map((part) => part.trim());
			const pay = isPay(parts.at(-1)) ? parts.pop() : '';
			const [work, who] = parts;
			return { work, who, pay };
		});
	};

	const nameOf = (item) => item.who ?? item.work ?? linesOf(item.description[siteState.language])[0];
	const byName = (a, b) => nameOf(a).localeCompare(nameOf(b));

	const isTool = (section) => ['Infrastructure', 'Fonts'].includes(section.title.EN);
	let tools = $derived(data.costPage.sectionOne.filter(isTool));
	let workers = $derived(
		data.costPage.sectionOne
			.filter((section) => !isTool(section))
			.flatMap(toItems)
			.toSorted(byName)
	);
	let partners = $derived(data.costPage.sectionThree.toSorted(byName));

	let costLines = $derived(
		data.costPage.sectionOne.flatMap((section) => linesOf(section.description.EN))
	);
	const totalOf = (pattern) =>
		costLines.reduce((total, line) => total + Number(line.match(pattern)?.[1] ?? 0), 0);
	let fees = $derived(totalOf(/^(?!Residency).*→\s*(\d+)€\s*flat fee$/));
	let yearly = $derived(
		totalOf(/^Residency.*→\s*(\d+)€\s*flat fee$/) * 4 +
			totalOf(/→\s*(\d+)€\s*\/\s*month$/) * 12 +
			totalOf(/→\s*(\d+)€\s*\/\s*year$/)
	);

	const columns = [];
	let reached = $state(-1);

	const updateReached = () => {
		const tops = columns.map((column) => column.getBoundingClientRect().top);
		reached = tops.indexOf(Math.max(...tops.filter((top) => top <= 65)));
	};

	$effect(updateReached);
</script>

<svelte:window onscroll={updateReached} onresize={updateReached} />

{#snippet heading(index, icon)}
	<h2
		class="flex h-8 items-center overflow-hidden border-b font-mono text-xs whitespace-nowrap max-sm:sticky max-sm:top-16 max-sm:z-1 bg-lightgrey"
	>
		<Marquee title={costColumns[index][siteState.language]} {icon} isActive={reached === index}
		></Marquee>
	</h2>
{/snippet}

{#snippet line({ work, who, pay }, className, isSans = false)}
	{@const [amount, unit] = pay.match(/^(\d+€)\s*(.*)$/)?.slice(1) ?? ['', pay]}
	<div
		class="flex items-baseline justify-between gap-4 max-sm:items-center max-sm:border-b max-sm:p-3 max-sm:[--text-xs:10px] {className}"
	>
		<div>
			{#if who}
				<span
					class="mr-1 {isSans
						? 'font-sans text-lg'
						: 'font-serif text-[20.5px]'} leading-tight tracking-[-0.01em]">{who}</span
				>
				<span class="font-mono text-xs max-sm:block">{work}</span>
			{:else}
				<span class="text-lg leading-tight tracking-[-0.01em]">{work}</span>
			{/if}
		</div>
		{#if pay}
			<span
				class="rounded-full border px-2 py-1 font-mono text-xs leading-none whitespace-nowrap max-sm:flex max-sm:flex-col max-sm:items-center max-sm:rounded-none max-sm:border-dashed max-sm:leading-normal"
			>
				{#if amount}<span class="max-sm:font-sans max-sm:text-base">{amount}</span>{/if}
				{unit}
			</span>
		{/if}
	</div>
{/snippet}

<div class="hidden lg:block">
	<CurrentResidentBanner></CurrentResidentBanner>
</div>

<div class="flex">
	<div class="z-10 hidden bg-white sm:block">
		<IndexSidebar
			collapsed
			indexPage={data.indexPage}
			numRowsPerCountry={data.numRowsPerCountry}
		></IndexSidebar>
	</div>

	<div in:fly={{ y: '100%', duration: 150 }} class="w-0 grow lg:pr-14 lg:flex lg:min-h-[calc(100dvh-3.5rem)] lg:flex-col">
		<div class="sticky top-0 z-10 bg-white sm:hidden">
			<MobileIndexHeader></MobileIndexHeader>
		</div>
		<p class="border-b px-3 py-6 font-serif text-[20.5px] leading-tight tracking-[-0.01em] sm:px-8">
			{#each costSummary[siteState.language](fees, yearly).split(/(\d+€|WORKFORFREE\.RIP)/) as part, idx}
				{#if idx % 2}<span class="font-sans text-lg leading-none">{part}</span>{:else}{part}{/if}
			{/each}
		</p>
		<div class="grid sm:max-lg:border-b lg:grow lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
			<div bind:this={columns[0]} class="flex min-w-0 flex-col lg:col-span-2">
				{@render heading(0, '♡')}
				<div class="grow">
					{#each workers as worker, idx}
						{@render line(worker, 'border-b py-2.5 sm:px-8', idx % 2 === 0)}
					{/each}
				</div>
			</div>
			<div
				bind:this={columns[1]}
				class="flex min-w-0 flex-col max-sm:min-h-[calc(100dvh-4rem)] lg:col-span-2"
			>
				{@render heading(1, '꩜')}
				<div class="grow sm:grid sm:grid-cols-2 sm:max-lg:border-b">
					{#each tools as section}
						<div class="sm:px-8 sm:py-4 sm:not-first:border-l">
							<div class="mb-2 font-mono text-xs max-sm:hidden">{section.title[siteState.language]}</div>
							{#each toItems(section).toSorted(byName) as tool}
								{@render line(tool, 'py-0.5')}
							{/each}
						</div>
					{/each}
				</div>
			</div>
			<div
				bind:this={columns[2]}
				class="flex min-w-0 flex-col max-sm:order-first max-sm:border-b lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:border-l"
			>
				{@render heading(2, '☆')}
				<div class="grid grow content-start gap-3 p-3 sm:px-8 sm:py-6 sm:max-lg:grid-cols-2">
					{#each partners as item, idx}
						{@const [name, ...about] = withoutBlankEnd(item.description[siteState.language])}
						{@const [icon, ...country] = item.title[siteState.language].split(' ')}
						<div
							class="relative border border-dashed p-4 hover:bg-purple/50 [&_a]:no-underline [&_a]:after:absolute [&_a]:after:inset-0 [&_p]:static"
						>
							<div
								class="{idx % 2 === 0
									? 'font-sans text-lg'
									: 'font-serif text-[20.5px]'} mb-2 leading-tight tracking-[-0.01em] [&_p]:mr-1 [&_p]:inline"
							>
								{icon}
								<BlockContent value={[name]}></BlockContent>
								<span class="font-mono text-xs tracking-normal">{country.join(' ')}</span>
							</div>
							<div
								class="font-mono text-xs leading-[1.4] {item.sponsors?.length
									? '[&>p]:mb-2! [&>p:last-of-type]:inline [&>p:last-of-type]:italic'
									: ''}"
							>
								<BlockContent value={about}></BlockContent>
								{#if item.sponsors?.length}
									<span class="italic">
										{item.sponsors
											.map((sponsor) => (sponsor[siteState.language] ?? sponsor.EN).trim())
											.join(', ')}
									</span>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>

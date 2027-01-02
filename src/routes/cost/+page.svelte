<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import { costTotalLabels, navMenuItems } from '$lib/content/misc.js';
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

	const isPay = (text) => /^\d+€|^pro bono$/.test(text);

	const toRows = (section, language) => {
		const title = section.title[language];
		const lines = linesOf(section.description[language]);
		if (!lines.some((line) => line.includes('→'))) return [{ title, who: lines.join(', ') }];

		return lines.map((line, idx) => {
			const parts = line.split('→').map((part) => part.trim());
			const pays = isPay(parts.at(-1)) ? [parts.pop()] : [];
			const [work, who] = parts;
			return { title: idx === 0 ? title : '', work: work === title ? '' : work, who, pays };
		});
	};

	let rows = $derived(
		data.costPage.sectionOne.flatMap((section) => toRows(section, siteState.language))
	);

	const sumOf = (unit) =>
		data.costPage.sectionOne
			.flatMap((section) => toRows(section, 'EN'))
			.flatMap((row) => row.pays ?? [])
			.filter((pay) => pay.includes(unit))
			.reduce((sum, pay) => sum + parseFloat(pay), 0);

	let totalRow = $derived({
		work: costTotalLabels.total[siteState.language],
		pays: [
			`${sumOf('flat fee')}€ ${costTotalLabels.oneOff[siteState.language]}`,
			`${sumOf('year') + sumOf('month') * 12}€ ${costTotalLabels.yearly[siteState.language]}`
		]
	});
</script>

{#snippet costRow({ title = '', work = '', who = '', pays = [] }, className = '')}
	<div
		class="flex items-center justify-between gap-x-4 border-b p-4 pt-3 lg:grid lg:grid-cols-[1fr_1.5fr_1.5fr_1fr] lg:items-baseline lg:px-3 lg:py-1.5 {className}"
	>
		<div class="lg:contents">
			<div class="font-mono text-xs">{title}</div>
			<div class="text-[17.25px] leading-tight tracking-[-0.01em]">{work}</div>
			<div class="font-serif text-lg leading-tight tracking-[-0.01em]">{who}</div>
		</div>
		<div class="flex shrink-0 flex-col items-end gap-1 lg:flex-row lg:justify-end">
			{#each pays as pay}
				<div class="rounded-full border px-2 py-1 font-mono text-[9px] whitespace-nowrap">
					{pay}
				</div>
			{/each}
		</div>
	</div>
{/snippet}

<div in:fly={{ y: '100%', duration: 150 }}>
	<div class="sticky top-0 z-10 bg-white">
		<MobileIndexHeader></MobileIndexHeader>
	</div>
	<div class="flex items-center justify-center border-b px-3 py-8 font-mono text-xs sm:hidden">
		{navMenuItems.cost[siteState.language]}
	</div>
	<div>
		{#each rows as row}
			{@render costRow(row)}
		{/each}
		{@render costRow(totalRow, 'bg-lightgrey')}
	</div>
	<div class="mx-auto flex w-full max-w-[1500px] flex-col gap-16 p-3 pt-16 sm:p-16">
		<div class="mx-auto max-w-3xl text-center font-mono text-xs">
			<BlockContent value={data.costPage.sectionTwo[siteState.language]}></BlockContent>
		</div>

		<div class="flex flex-wrap justify-between gap-16 sm:gap-0">
			{#each data.costPage.sectionThree as item, idx}
				<div class="flex flex-col items-center sm:basis-1/5">
					{#if item.title}
						<div
							class="{idx % 2 === 0
								? 'font-sans text-[22px]'
								: 'font-serif text-2xl'} mb-2 text-center leading-8 tracking-[-0.01em]"
						>
							{item.title[siteState.language]}
						</div>
					{/if}
					{#if item.description}
						<div
							class="text-center font-mono text-xs leading-[1.4] {item.sponsors?.length
								? '[&>p:last-of-type]:inline'
								: ''}"
						>
							<BlockContent value={withoutBlankEnd(item.description[siteState.language])}
							></BlockContent>
							{#if item.sponsors?.length}
								<span>
									{item.sponsors
										.map((sponsor) => (sponsor[siteState.language] ?? sponsor.EN).trim())
										.join(', ')}
								</span>
							{/if}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</div>

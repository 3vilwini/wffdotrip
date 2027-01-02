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

	const withoutFlatFee = (pay) => (pay.includes('/') ? pay : pay.replace(/€.*/, '€'));

	const toItems = (section, language) => {
		const lines = linesOf(section.description[language]);
		if (!lines.some((line) => line.includes('→'))) return [{ who: lines.join(', ') }];

		return lines.map((line) => {
			const parts = line.split('→').map((part) => part.trim());
			const pays = isPay(parts.at(-1)) ? [parts.pop()] : [];
			const [work, who] = parts;
			return { work: work === section.title[language] ? '' : work, who, pays };
		});
	};

	const sumOf = (unit) =>
		data.costPage.sectionOne
			.flatMap((section) => toItems(section, 'EN'))
			.flatMap((item) => item.pays ?? [])
			.filter((pay) => pay.includes(unit))
			.reduce((sum, pay) => sum + parseFloat(pay), 0);

	let total = $derived({
		work: costTotalLabels.total[siteState.language],
		pays: [
			`${sumOf('flat fee')}€ ${costTotalLabels.oneOff[siteState.language]}`,
			`${sumOf('year') + sumOf('month') * 12}€ ${costTotalLabels.yearly[siteState.language]}`
		]
	});
</script>

{#snippet costItem({ work = '', who = '', pays = [] })}
	<div>
		{#if who}
			<span class="font-serif text-2xl leading-tight tracking-[-0.01em]">{who}</span>
			<span class="font-mono text-xs">{work}</span>
		{:else}
			<span class="text-[22px] leading-tight tracking-[-0.01em]">{work}</span>
		{/if}
		{#each pays as pay}
			<span
				class="ml-1 inline-block rounded-full border px-2 py-1 align-middle font-mono text-xs leading-none whitespace-nowrap"
			>
				{pay}
			</span>
		{/each}
	</div>
{/snippet}

<div in:fly={{ y: '100%', duration: 150 }}>
	<div class="sticky top-0 z-10 bg-white">
		<MobileIndexHeader></MobileIndexHeader>
	</div>
	<div class="flex items-center justify-center border-b px-3 py-8 font-mono text-xs sm:hidden">
		{navMenuItems.cost[siteState.language]}
	</div>
	{#each data.costPage.sectionOne as section}
		<div class="border-b p-4 lg:grid lg:grid-cols-[1fr_4fr] lg:items-baseline lg:px-3">
			<div class="mb-2 font-mono text-xs lg:mb-0">{section.title[siteState.language]}</div>
			<div class="flex flex-wrap items-baseline gap-x-8 gap-y-2">
				{#each toItems(section, siteState.language) as item}
					{@render costItem({ ...item, pays: item.pays?.map(withoutFlatFee) })}
				{/each}
			</div>
		</div>
	{/each}
	<div class="border-b bg-lightgrey p-4 lg:grid lg:grid-cols-[1fr_4fr] lg:px-3">
		<div class="lg:col-start-2">
			{@render costItem(total)}
		</div>
	</div>
	<div class="mx-auto flex w-full max-w-[1500px] flex-col gap-16 p-3 pt-16 sm:p-16">
		<div class="mx-auto max-w-3xl text-center font-mono text-xs">
			<BlockContent value={data.costPage.sectionTwo[siteState.language]}></BlockContent>
		</div>

		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each data.costPage.sectionThree as item, idx}
				<div class="flex flex-col items-center border border-dashed p-4">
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

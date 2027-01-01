<script lang="ts">
	import { fieldLabels, indexHeaderLabels, miscLabels } from '$lib/content/misc';
	import { countryOptions } from '$lib/content/country';
	import { contractTypeOptions } from '$lib/content/jobDetails';
	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { workerTypeOptions } from '$lib/content/workerType';
	import { employerTypeOptions } from '$lib/content/employerType';

	import { filteredResultsState, siteState } from '$lib/states.svelte';
	import FilterPanel from './FilterPanel.svelte';
	import DoubleArrowButton from './DoubleArrowButton.svelte';

	// Sits the employer and contract headings over the entries below, where the index is
	// wide enough (Italian headings are longer, so they need more room)
	const nudgeFrom = { EN: 640, IT: 900 };
	let nudge = $derived(siteState.indexW > nudgeFrom[siteState.language] ? 'translate-x-12' : '');

	// First click sorts A to Z, the next one reverses it
	const isNextDescending = (key) => siteState.sortKey === key && !siteState.sortDescending;
	const sortBy = (key) => {
		siteState.sortDescending = isNextDescending(key);
		siteState.sortKey = key;
		hoveredKey = null;
	};

	// Hovering a heading shows the arrow its next click would give
	let hoveredKey = $state(null);
</script>

{#snippet heading(key, className)}
	{@const isHovered = hoveredKey === key}
	<button
		onclick={() => sortBy(key)}
		onmouseenter={() => (hoveredKey = key)}
		onmouseleave={() => (hoveredKey = null)}
		class="relative cursor-pointer {className}"
	>
		{#if siteState.sortKey === key || isHovered}
			<svg
				viewBox="0 0 10 10"
				fill="none"
				stroke="currentColor"
				class="absolute top-1/2 left-full ml-2 size-2.5 -translate-y-1/2 {(
					isHovered ? isNextDescending(key) : siteState.sortDescending
				)
					? 'rotate-180'
					: ''}"
			>
				<path d="M1 3L5 7L9 3" />
			</svg>
		{/if}
		{indexHeaderLabels[key][siteState.language]}
	</button>
{/snippet}

<div class="sticky top-0 flex h-14 items-center border-b pr-2 pl-3 text-lg xl:text-2xl">
	<div class="flex {siteState.indexW > 768 ? 'w-33' : 'w-28'} shrink-0 grow-0 items-center gap-3">
		<div class="flex h-8 w-8 cursor-pointer border border-dashed">
			<button
				onclick={() => (siteState.showFilterPanel = !siteState.showFilterPanel)}
				class="cursor-pointer bg-black p-1.5 text-white hover:bg-transparent hover:text-black"
			>
				<svg class="size-4.5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
					<circle cx="8.32432" cy="8.32432" r="7.32432" stroke="currentColor" stroke-width="1.6" />
					<line
						x1="13.4093"
						y1="13.455"
						x2="21.193"
						y2="21.2388"
						stroke="currentColor"
						stroke-width="1.6"
					/>
				</svg>
			</button>
		</div>
		<!-- <div>
			<img src={sortIcon} />
		</div> -->
	</div>
	<div class="flex w-full items-baseline justify-between">
		{@render heading('worker', 'text-[17px] xl:text-[23px]')}
		{@render heading('employer', `font-serif tracking-tight ${nudge}`)}
		{@render heading('contract', `text-[17px] xl:text-[23px] ${nudge}`)}
		<!-- mr-4 keeps room for the caret at the edge -->
		{@render heading('wage', 'font-serif tracking-tight mr-4')}
	</div>
	<div
		class="absolute top-0 {siteState.showFilterPanel
			? 'translate-y-0'
			: '-translate-y-full'} left-0 z-1 w-full transition-transform"
	>
		<FilterPanel></FilterPanel>
		<button
			onclick={() => (siteState.showFilterPanel = false)}
			class="{siteState.showFilterPanel
				? ''
				: 'hidden'} absolute -bottom-6.25 left-[calc(50%-0.75rem)] rotate-90 cursor-pointer border border-dashed"
		>
			<DoubleArrowButton></DoubleArrowButton>
		</button>
	</div>
</div>
{#if filteredResultsState.rows}
	<div class="flex min-h-14 flex-col justify-center gap-4 border-b p-3">
		<div class="flex w-full items-center justify-between">
			<div class="font-mono text-xs">
				{filteredResultsState?.rows?.results?.length} {miscLabels.filteredResults[siteState.language]}
			</div>
			<div>
				<button
					onclick={() => {
						filteredResultsState.rows = null;
						filteredResultsState.filtersApplied = {
							country: [],
							workerType: [],
							employerType: [],
							contractType: [],
							compensationFrequency: []
						};
					}}
					class="cursor-pointer border border-dashed bg-black px-3 py-1 text-white"
				>
					{miscLabels.showAllRows[siteState.language]}
				</button>
			</div>
		</div>
		<div class="w-full font-mono text-xs">
			{#each Object.entries(filteredResultsState.filtersApplied) as [key, value] (key)}
				{#if value.length > 0}
					<div>
						<span>{fieldLabels[key][siteState.language]}: </span>
						{#each value as filterValue, idx (idx)}
							<span>
								{#if key === 'country'}
									{countryOptions[filterValue][siteState.language]}
								{:else if key === 'workerType'}
									{workerTypeOptions[filterValue].groupLabel[siteState.language]}
								{:else if key === 'employerType'}
									{employerTypeOptions[filterValue].groupLabel[siteState.language]}
								{:else if key === 'contractType'}
									{contractTypeOptions[filterValue][siteState.language]}
								{:else if key === 'compensationFrequency'}
									{compensationFrequencyOptions[filterValue][siteState.language]}
								{/if}
								{#if idx < value.length - 1}{', '}
								{/if}
							</span>
						{/each}
					</div>
				{/if}
			{/each}
		</div>
	</div>
{/if}

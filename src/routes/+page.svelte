<script lang="ts">
	import SubmitEntryButton from '$lib/components/index/SubmitEntryButton.svelte';
	import Row from '$lib/components/index/Row.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	import { onMount, tick } from 'svelte';
	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { contractTypeOptions } from '$lib/content/jobDetails';
	import { countryOptions } from '$lib/content/country';
	import { employerTypeOptions } from '$lib/content/employerType';
	import { fieldLabels, miscLabels } from '$lib/content/misc';
	import { workerTypeOptions } from '$lib/content/workerType';

	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexHeader from '$lib/components/index/IndexHeader.svelte';
	import SelectedRow from '$lib/components/index/SelectedRow.svelte';
	import { filteredResultsState, Language, siteState } from '$lib/states.svelte';
	import { sortRows } from '$lib/sortRows';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import MobileResidentBanner from '$lib/components/index/MobileResidentBanner.svelte';
	import MobileCountryButtons from '$lib/components/index/MobileCountryButtons.svelte';
	import MobileFilterButton from '$lib/components/index/MobileFilterButton.svelte';
	import MobileFilterPanel from '$lib/components/index/MobileFilterPanel.svelte';
	import MobileSelectedRow from '$lib/components/index/MobileSelectedRow.svelte';
	import MobileRow from '$lib/components/index/MobileRow.svelte';

	let { data } = $props();
	let numRowsPerCountry = $state({});
	let selectedRows = $state([]);
	let entriesCollapsed = $state(false);
	let selectedRowMobile = $state(null);
	let rows = $derived(
		sortRows(
			filteredResultsState.rows ? filteredResultsState.rows.results : data.rows.results,
			siteState.sortKey,
			siteState.sortDescending
		)
	);

	let rowContainerW = $state(0);
	$effect(() => {
		siteState.indexW = rowContainerW;
	});

	const addRow = (row) => {
		selectedRowMobile = row;
		if (selectedRows.length < 10) {
			if (selectedRows.find((r) => r.id === row.id)) {
				// if the row is already selected, deselect it
				selectedRows = selectedRows.filter((r) => r.id !== row.id);
				row.isSelected = false;
				return;
			}
			if (selectedRows.length > 0) {
				selectedRows.forEach((r) => {
					r.isExpanded = false;
				});
			}
			row.isExpanded = true;
			row.isSelected = true;

			selectedRows = [...selectedRows, row];
			entriesCollapsed = false;
		}
	};

	onMount(() => {
		for (let country of Object.keys(countryOptions)) {
			numRowsPerCountry[country] = data.rows.results.filter((row) => {
				return row.country.value === country;
			}).length;
		}
	});

	let showMobileFilterPanel = $state(false);
	let countries = $state(
		Object.fromEntries(Object.keys(countryOptions).map((country) => [country, false]))
	);
	let filterPanel = $state();
	let listStart = $state();

	let isScrollingUp = $state(true);
	let lastScrollY = 0;
	const onscroll = () => {
		const scrollY = Math.max(0, window.scrollY);
		if (Math.abs(scrollY - lastScrollY) < 5) return;
		isScrollingUp = scrollY < lastScrollY;
		lastScrollY = scrollY;
	};

	const backToListStart = async () => {
		await tick();
		if (listStart.getBoundingClientRect().top < 0) listStart.scrollIntoView();
	};
</script>

<svelte:window {onscroll} />

<div class="sticky top-0 z-10 bg-white sm:hidden">
	<MobileIndexHeader indexPage={data.indexPage}></MobileIndexHeader>
</div>

<div class="border-b p-4 font-mono text-xs leading-[1.3] sm:hidden">
	<a href="/faq">
		<BlockContent value={data.indexPage.siteDescription[siteState.language]}></BlockContent>
	</a>
</div>

<div bind:this={listStart} class="scroll-mt-16 sm:hidden"></div>
<div
	class="sticky z-4 bg-white transition-[top] sm:hidden {isScrollingUp ? 'top-16' : '-top-40'}"
>
	<MobileResidentBanner></MobileResidentBanner>
	<MobileCountryButtons {countries} onclick={(country) => filterPanel.toggleCountry(country)}
	></MobileCountryButtons>
	<MobileFilterButton
		isOpen={showMobileFilterPanel}
		onclick={() => (showMobileFilterPanel = !showMobileFilterPanel)}
	></MobileFilterButton>
</div>

<div class="sm:hidden">
	{#if filteredResultsState.rows}
		<div class="flex min-h-12 flex-col items-center justify-between gap-4 border-b p-3">
			<div class="flex w-full flex-row items-center justify-between">
				<div class="font-mono text-xs">
					{filteredResultsState?.rows?.results?.length}
					{miscLabels.filteredResults[siteState.language]}
				</div>
				<div>
					<button
						onclick={() => filterPanel.clearFilters()}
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
</div>

<div
	class="fixed top-16 z-5 grid w-full bg-white {showMobileFilterPanel
		? 'grid-rows-[1fr]'
		: 'grid-rows-[0fr]'} transition-[grid-template-rows] sm:hidden"
>
	<div class="overflow-hidden">
		<div class=" max-h-[calc(100dvh-56px)] w-full overflow-auto">
			<MobileFilterPanel
				bind:this={filterPanel}
				bind:showFilterPanel={showMobileFilterPanel}
				bind:countries
				onfilter={backToListStart}
			></MobileFilterPanel>
		</div>
	</div>
</div>

<div class="relative w-full sm:flex sm:flex-row">
	<div class="z-10 hidden bg-white sm:block">
		<IndexSidebar indexPage={data.indexPage} {numRowsPerCountry}></IndexSidebar>
	</div>

	<div class="relative grow">
		<div class="sticky top-0 z-1 hidden bg-white sm:block">
			<IndexHeader></IndexHeader>
		</div>
		<div bind:clientWidth={rowContainerW} class="flex flex-col">
			{#each rows as row}
				<div class="hidden sm:block">
					<Row
						{row}
						isSelected={selectedRows.find((r) => r.id === row.id)}
						onclick={() => addRow(row)}
					></Row>
				</div>
				<div class="sm:hidden">
					<MobileRow
						{row}
						isSelected={selectedRows.find((r) => r.id === row.id)}
						onclick={() => addRow(row)}
					></MobileRow>
				</div>
			{/each}
		</div>
	</div>
	<div class="hidden sm:block">
		<SelectedRow bind:rows={selectedRows} bind:collapsed={entriesCollapsed}></SelectedRow>
	</div>
	<div class="hidden sm:block">
		<CurrentResidentBanner></CurrentResidentBanner>
	</div>
</div>

<div class="pointer-events-none fixed bottom-3 flex w-full items-center justify-between gap-3 px-3 sm:hidden">
	<button
		onclick={() => (showMobileFilterPanel = !showMobileFilterPanel)}
		aria-label={miscLabels.search[siteState.language]}
		class="pointer-events-auto flex size-10 shrink-0 cursor-pointer items-center justify-center border border-dashed bg-white"
	>
		<svg class="size-5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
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
	<SubmitEntryButton
		class="pointer-events-auto flex min-h-10 items-center px-3 {siteState.language === Language.EN
			? 'text-xl'
			: 'text-sm'}"
	></SubmitEntryButton>
	<div class="max-w-10 grow"></div>
</div>

<div class="sm:hidden">
	<MobileSelectedRow bind:row={selectedRowMobile}></MobileSelectedRow>
</div>

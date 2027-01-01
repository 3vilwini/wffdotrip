<script lang="ts">
	import SubmitEntryButton from '$lib/components/index/SubmitEntryButton.svelte';
	import Row from '$lib/components/index/Row.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	import { onMount, tick } from 'svelte';
	import { countryOptions } from '$lib/content/country';

	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexHeader from '$lib/components/index/IndexHeader.svelte';
	import SelectedRow from '$lib/components/index/SelectedRow.svelte';
	import { filteredResultsState, Language, showTheme, siteState } from '$lib/states.svelte';
	import { sortRows } from '$lib/sortRows';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import MobileResidentBanner from '$lib/components/index/MobileResidentBanner.svelte';
	import FilteredResults from '$lib/components/index/FilteredResults.svelte';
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
		onscroll();
		for (let country of Object.keys(countryOptions)) {
			numRowsPerCountry[country] = data.rows.results.filter((row) => {
				return row.country.value === country;
			}).length;
		}
	});

	let showMobileFilterPanel = $state(false);
	let countries = $state(
		Object.fromEntries(
			Object.keys(countryOptions).map((country) => [
				country,
				filteredResultsState.filtersApplied.country.includes(country)
			])
		)
	);
	let filterPanel = $state();
	let listStart = $state();

	let logoCollapse = $state(0);
	let headerHeight = $derived(128 - 64 * logoCollapse);
	const onscroll = () => {
		logoCollapse = Math.min(Math.max(0, window.scrollY) / 64, 1);
	};

	const leaveQuestion = () => {
		if (data.resident?.question && siteState.theme === 'question') showTheme('pink');
	};

	const backToListStart = async () => {
		await tick();
		if (listStart.getBoundingClientRect().top < 0) listStart.scrollIntoView();
	};
</script>

<svelte:window {onscroll} />

<div class="sticky -top-16 z-10 bg-white sm:hidden">
	<MobileIndexHeader {logoCollapse}></MobileIndexHeader>
</div>

<div class="border-b p-4 font-mono text-xs leading-[1.3] sm:hidden">
	<a href="/faq">
		<BlockContent value={data.indexPage.siteDescription[siteState.language]}></BlockContent>
	</a>
</div>

<div bind:this={listStart} class="scroll-mt-16 sm:hidden"></div>
<div class="sticky top-16 z-4 bg-white sm:hidden">
	<MobileResidentBanner></MobileResidentBanner>
	<MobileCountryButtons {countries} onclick={(country) => filterPanel.toggleCountry(country)}
	></MobileCountryButtons>
	<MobileFilterButton
		isOpen={showMobileFilterPanel}
		onclick={() => (showMobileFilterPanel = !showMobileFilterPanel)}
	></MobileFilterButton>
</div>

<div class="sm:hidden">
	<FilteredResults></FilteredResults>
</div>

<div
	style:top="{headerHeight}px"
	class="fixed z-5 grid w-full bg-white {showMobileFilterPanel
		? 'grid-rows-[1fr]'
		: 'grid-rows-[0fr]'} transition-[grid-template-rows] sm:hidden"
>
	<div class="overflow-hidden">
		<div style:max-height="calc(100dvh - {headerHeight}px)" class="w-full overflow-auto">
			<MobileFilterPanel
				bind:this={filterPanel}
				bind:showFilterPanel={showMobileFilterPanel}
				bind:countries
				onfilter={backToListStart}
			></MobileFilterPanel>
		</div>
	</div>
</div>

<div onclick={leaveQuestion} class="relative w-full sm:flex sm:flex-row">
	<div class="z-10 hidden bg-white sm:block">
		<IndexSidebar indexPage={data.indexPage} {numRowsPerCountry}></IndexSidebar>
	</div>

	<div class="relative isolate grow">
		<div class="sticky top-0 z-1 hidden bg-white sm:block">
			<IndexHeader></IndexHeader>
		</div>
		{#if data.resident?.question}
			<div
				class="pink pointer-events-none sticky top-60 -z-1 -mb-[calc(100dvh-15rem)] hidden h-[calc(100dvh-15rem)] items-center overflow-hidden text-center [container-type:size] in-[.question]:flex sm:top-14 sm:-mb-[calc(100dvh-7rem)] sm:h-[calc(100dvh-7rem)]"
			>
				<p
					class="w-full text-[min(14cqw,13cqh)] leading-[0.9] font-bold tracking-tighter text-balance text-lightgrey sm:text-[min(7.8vw,13cqw,16cqh)]"
				>
					{data.resident.question[siteState.language] ?? data.resident.question.EN}
				</p>
			</div>
		{/if}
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

<SubmitEntryButton
	class="fixed bottom-3 left-1/2 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 px-3 py-2 sm:hidden {siteState.language ===
	Language.EN
		? 'text-xl'
		: 'text-base'}"
></SubmitEntryButton>

<div class="sm:hidden">
	<MobileSelectedRow bind:row={selectedRowMobile}></MobileSelectedRow>
</div>

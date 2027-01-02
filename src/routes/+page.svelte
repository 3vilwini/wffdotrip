<script lang="ts">
	import SubmitEntryButton from '$lib/components/index/SubmitEntryButton.svelte';
	import Row from '$lib/components/index/Row.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	import { onMount, tick } from 'svelte';
	import { countryOptions } from '$lib/content/country';

	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexHeader from '$lib/components/index/IndexHeader.svelte';
	import SelectedRow from '$lib/components/index/SelectedRow.svelte';
	import { filteredResultsState, Language, siteState } from '$lib/states.svelte';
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

	let scrolled = $state(0);
	let questionLength = $state(0);
	let isQuestionLeft = $derived(scrolled > questionLength / 4);

	let questionWords = $derived(data.resident?.question?.EN?.trim().split(/\s+/) ?? []);
	let descriptionHeight = $state(110);
	let questionSize = $derived.by(() => {
		const lines = Math.ceil((data.resident?.question?.EN?.length ?? 0) / 15);
		return [lines - 1, lines - 2, lines - 3]
			.filter((count) => count > 0)
			.map(
				(count) =>
					`min(${(11.5 * count) / lines}vw, (100svh - ${descriptionHeight + 317}px) / ${count * 0.9})`
			)
			.join(', ');
	});
	let activeWord = $state(0);
	$effect(() => {
		if (
			isQuestionLeft ||
			!questionWords.length ||
			!matchMedia('(width < 40rem) and (prefers-reduced-motion: no-preference)').matches
		)
			return;
		const timer = setInterval(() => {
			const others = questionWords.map((_, idx) => idx).filter((idx) => idx !== activeWord);
			activeWord = others[Math.floor(Math.random() * others.length)] ?? 0;
		}, 500);
		return () => clearInterval(timer);
	});
	let logoCollapse = $derived(Math.min(Math.max(0, scrolled - questionLength) / 40, 1));
	let headerHeight = $derived(104 - 40 * logoCollapse);
	const onscroll = () => {
		scrolled = Math.max(0, window.scrollY);
	};

	const backToListStart = async () => {
		await tick();
		if (listStart.getBoundingClientRect().top < 0) listStart.scrollIntoView();
		else if (!isQuestionLeft) window.scrollTo({ top: questionLength });
	};
</script>

<svelte:window {onscroll} />

<div class="max-sm:sticky max-sm:top-0 max-sm:min-h-dvh">
	<div class="sticky -top-10 z-10 bg-white sm:hidden">
		<MobileIndexHeader {logoCollapse}></MobileIndexHeader>
	</div>

	<div
		bind:offsetHeight={descriptionHeight}
		class="border-b p-4 font-mono text-xs leading-[1.3] sm:hidden"
	>
		<a href="/faq">
			<BlockContent value={data.indexPage.siteDescription[siteState.language]}></BlockContent>
		</a>
	</div>

	<div bind:this={listStart} class="scroll-mt-16 sm:hidden"></div>
	<div class="sticky top-16 z-4 bg-white sm:hidden">
		<MobileResidentBanner></MobileResidentBanner>
		{#if data.resident?.question?.EN}
			<p
				lang="en"
				style:--question-size="max({questionSize})"
				class="absolute inset-x-0 top-22.25 z-1 hidden h-lvh overflow-x-clip bg-black px-3 pt-8 text-center text-(length:--question-size) leading-[0.9] font-bold tracking-tighter text-balance text-lightgrey transition-[clip-path,visibility] duration-500 motion-reduce:transition-none after:fixed after:inset-x-0 after:-bottom-24 after:-z-1 after:h-43 after:bg-white in-[.question]:block {isQuestionLeft
					? 'invisible [clip-path:inset(0_0_100%)]'
					: '[clip-path:inset(0)]'}"
			>
				<span
					class="block transition-transform duration-500 motion-reduce:transition-none {isQuestionLeft
						? '-translate-y-[100lvh]'
						: ''}"
				>
					{#each questionWords as word, idx}
						<span
							data-word={word}
							class="relative inline-block {idx === activeWord
								? 'text-transparent after:absolute after:-inset-x-4 after:top-0 after:font-serif after:text-[1.15em] after:leading-[0.71] after:font-normal after:tracking-tight after:whitespace-nowrap after:text-purple after:content-[attr(data-word)]'
								: ''}">{word}</span
						>{' '}
					{/each}
				</span>
			</p>
		{/if}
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

	<div class="relative w-full sm:flex sm:flex-row">
		<div class="z-10 hidden bg-white sm:block">
			<IndexSidebar indexPage={data.indexPage} {numRowsPerCountry}></IndexSidebar>
		</div>

		<div class="relative grow">
			<div class="sticky top-0 z-1 hidden bg-white sm:block">
				<IndexHeader {rows}></IndexHeader>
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

	<SubmitEntryButton
		class="fixed inset-x-0 bottom-3 z-4 mx-auto w-max border border-dashed border-black bg-clip-padding outline-none! max-w-[calc(100%-1.5rem)] px-3 py-2 sm:hidden {siteState.language ===
		Language.EN
			? 'text-xl'
			: 'text-base'}"
	></SubmitEntryButton>

	<div class="sm:hidden">
		<MobileSelectedRow bind:row={selectedRowMobile}></MobileSelectedRow>
	</div>
</div>

{#if data.resident?.question?.EN}
	<div
		bind:clientHeight={questionLength}
		class="hidden h-[25svh] max-sm:in-[.question]:block"
	></div>
{/if}

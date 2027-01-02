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
		dropBanner();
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
	let banner = $state();
	let bannerDrop = $state(0);
	let isBannerDragged = $state(false);
	let bannerDuration = $state(400);
	let isBannerGone = $derived(bannerDrop === 1);
	let isBannerResting = $derived(bannerDrop === 0);

	let questionWords = $derived(data.resident?.question?.EN?.trim().split(/\s+/) ?? []);
	let activeWord = $state(0);
	$effect(() => {
		if (
			!isBannerResting ||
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
	let logoCollapse = $derived(Math.min(scrolled / 40, 1));
	let headerHeight = $derived(104 - 40 * logoCollapse);
	const onscroll = () => {
		scrolled = Math.max(0, window.scrollY);
		if (scrolled) dropBanner();
	};

	const dropBanner = () => {
		if (isBannerGone) return;
		isBannerDragged = false;
		bannerDuration = 400;
		bannerDrop = 1;
	};

	let lastTouchY = null;
	let lastTouchTime = 0;
	let swipeSpeed = 0;
	const bannerTravel = () => window.innerHeight - 104;

	const moveBanner = (event, distance) => {
		const canMove = distance > 0 ? bannerDrop < 1 : bannerDrop > 0;
		if (!canMove || !banner?.offsetHeight || selectedRowMobile || showMobileFilterPanel) return;
		if (event.cancelable) event.preventDefault();
		isBannerDragged = true;
		bannerDrop = Math.min(Math.max(bannerDrop + distance / bannerTravel(), 0), 1);
	};

	const onTouchStart = (event) => {
		lastTouchY = event.touches[0].clientY;
		lastTouchTime = event.timeStamp;
		swipeSpeed = 0;
	};
	const onTouchMove = (event) => {
		if (lastTouchY === null || event.touches.length > 1) return;
		const touchY = event.touches[0].clientY;
		const distance = lastTouchY - touchY;
		const elapsed = Math.max(event.timeStamp - lastTouchTime, 1);
		moveBanner(event, distance);
		swipeSpeed = swipeSpeed * 0.3 + (distance / elapsed) * 0.7;
		lastTouchY = touchY;
		lastTouchTime = event.timeStamp;
	};
	const onTouchEnd = () => {
		if (!isBannerDragged) return;
		const target = swipeSpeed < 0 ? 0 : 1;
		const remaining = Math.abs(target - bannerDrop) * bannerTravel();
		bannerDuration = Math.min(Math.max((3 * remaining) / Math.abs(swipeSpeed), 200), 700);
		isBannerDragged = false;
		bannerDrop = target;
	};
	const onWheel = (event) => moveBanner(event, event.deltaY);

	$effect(() => {
		if (scrolled) return;
		lastTouchY = null;
		const controller = new AbortController();
		const options = { passive: false, signal: controller.signal };
		window.addEventListener('touchstart', onTouchStart, options);
		window.addEventListener('touchmove', onTouchMove, options);
		window.addEventListener('touchend', onTouchEnd, options);
		window.addEventListener('touchcancel', onTouchEnd, options);
		window.addEventListener('wheel', onWheel, options);
		return () => controller.abort();
	});

	const backToListStart = async () => {
		dropBanner();
		await tick();
		if (listStart.getBoundingClientRect().top < 0) listStart.scrollIntoView();
	};
</script>

<svelte:window {onscroll} />

<div
	class="max-sm:relative max-sm:min-h-lvh max-sm:overflow-clip"
>
	{#if data.resident?.question?.EN}
		<p
			lang="en"
			bind:this={banner}
			style:transition-duration="{bannerDuration}ms"
			style:translate="0 calc((100lvh - 6.5rem) * {bannerDrop})"
			class="absolute inset-x-0 top-26 z-6 hidden h-lvh items-center will-change-transform overflow-x-clip bg-black px-3 pb-[calc(100lvh-100svh+6.5rem)] text-center text-[9.6vw] leading-[0.9] font-bold tracking-tighter text-balance text-lightgrey max-sm:in-[.question]:flex {isBannerDragged
				? ''
				: 'transition-[translate,visibility] ease-[cubic-bezier(0.2,0.6,0.35,1)]'} {isBannerGone ? 'invisible' : ''}"
		>
			<span class="w-full">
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

	<div class="sticky -top-10 z-10 bg-white sm:hidden">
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
			onclick={() => {
				dropBanner();
				showMobileFilterPanel = !showMobileFilterPanel;
			}}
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

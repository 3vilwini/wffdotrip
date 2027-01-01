<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import logo2 from '$lib/assets/logo2.png';
	import { siteState, yarndingsText } from '$lib/states.svelte';
	import { countryOptions, countryIcons } from '$lib/content/country';
	import BlockContent from '../blockContent/BlockContent.svelte';
	import DoubleArrowButton from './DoubleArrowButton.svelte';
	import SubmitEntryButton from './SubmitEntryButton.svelte';
	let { indexPage, numRowsPerCountry } = $props();

	let collapsed = $state(false);
	let innerContainerW = $state(0);
</script>

<div
	bind:clientWidth={innerContainerW}
	class="{collapsed
		? 'w-14 min-w-14 shrink-0 grow-0'
		: 'w-[25dvw] max-w-sm min-w-xs'} relative flex h-[calc(100dvh-3.5rem)] transition-[width,min-width] bg-white in-[.question]:bg-transparent"
>
	<div style="width: {innerContainerW}px;" class="fixed bg-white in-[.question]:bg-transparent">
		<div
			style="width: {innerContainerW}px;"
			class="fixed top-0 flex h-[calc(100dvh-3.5rem)] flex-col border-r bg-white in-[.question]:bg-transparent font-mono text-xs"
		>
			<div class="flex min-h-0 grow flex-col gap-4 overflow-auto {collapsed ? '' : 'p-6 pt-4'}">
				{#if collapsed}
					<img
						src={logo2}
						class="absolute top-3 left-12.25 w-40 min-w-40 shrink-0 grow-0 origin-top-left rotate-90"
					/>
				{:else}
					<a href="/"><img src={logo} class="w-60" /></a>
					<div>
						<BlockContent value={indexPage.siteDescription[siteState.language]}></BlockContent>
					</div>
					<div class="mt-4 flex items-center gap-3 font-sans text-xl">
						<div class="flex w-6 justify-center text-center font-yarndings text-3xl leading-none">
							{yarndingsText[0]}
						</div>
						{indexPage.representedCountriesHeader[siteState.language]}
					</div>
					<div>
						<BlockContent value={indexPage.representedCountriesDescription[siteState.language]}
						></BlockContent>
					</div>
					<div class="mt-2 flex flex-col gap-2 border border-dashed p-2 pr-3">
						{#each Object.entries(countryOptions) as [key, labels]}
							<div class="flex items-center justify-between">
								<div class="flex gap-2 my-1">
									<span class="text-3xl leading-0">{countryIcons[key]}</span>
									{labels[siteState.language]}
								</div>
								<div>{numRowsPerCountry[key]}</div>
							</div>
						{/each}
					</div>
					<div class="mt-4 flex items-center gap-3 font-sans text-xl">
						<div class="flex w-6 justify-center text-center font-yarndings text-3xl leading-none">
							{yarndingsText[1]}
						</div>
						{indexPage.getInvolvedHeader[siteState.language]}
					</div>
					<div>
						<BlockContent value={indexPage.getInvolvedDescription[siteState.language]}></BlockContent>
					</div>
				{/if}
			</div>
			<SubmitEntryButton
				class="mb-6 px-4 py-2 text-xl {collapsed
					? 'self-center leading-none whitespace-nowrap [writing-mode:vertical-rl]'
					: 'mx-6.25 mt-4'}"
			></SubmitEntryButton>
		</div>
		<button
			onclick={() => (collapsed = !collapsed)}
			class="absolute top-[calc(50dvh-2.5rem)] -right-12.75 z-10 -translate-x-6.5 cursor-pointer border border-dashed"
		>
			<DoubleArrowButton flip={collapsed}></DoubleArrowButton>
		</button>
	</div>
</div>

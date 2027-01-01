<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	import { fieldLabels, navMenuItems } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';
	let { data } = $props();

	let faqPage = $derived(data.faqPage);

	// The intro is one text: an opening, then [1] about the index and [2] about the residency
	let intro = $derived.by(() => {
		const blocks = faqPage.intro[siteState.language];
		const startOf = (marker: string) => {
			const i = blocks.findIndex((block) =>
				block.children?.map((child) => child.text).join('').trim().startsWith(marker)
			);
			return i === -1 ? blocks.length : i;
		};
		const index = startOf('[1]');
		const residency = startOf('[2]');
		return {
			opening: blocks.slice(0, Math.min(index, residency)),
			index: blocks.slice(index, residency),
			residency: blocks.slice(residency)
		};
	});
</script>

{#snippet heading(text: string)}
	<h2 class="mb-8 font-serif text-4xl tracking-tight">{text}</h2>
{/snippet}

{#snippet questions(list)}
	<div>
		{#each list as qa}
			<div class="mb-8">
				<div class="mb-4 font-sans text-xl leading-[1.2]">
					{qa.question[siteState.language]}
				</div>
				<div>
					<BlockContent value={qa.answer[siteState.language]}></BlockContent>
				</div>
			</div>
		{/each}
	</div>
{/snippet}

<div class="flex w-full">
	<div class="z-10 hidden bg-white lg:block">
		<IndexSidebar indexPage={data.indexPage} numRowsPerCountry={data.numRowsPerCountry}>
			<a
				href="/form"
				class="mt-auto self-center bg-black px-4 py-2 font-sans text-xl whitespace-nowrap text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
				>{fieldLabels.submitAnEntry[siteState.language]}</a
			>
		</IndexSidebar>
	</div>

	<div class="w-0 grow font-mono text-xs lg:pr-14">
		<div class="p-3 sm:p-6 sm:pt-4 lg:hidden">
			<a href="/" class="mb-4 flex">
				<img src={logo} class="w-60" />
			</a>
			<BlockContent value={intro.opening}></BlockContent>
		</div>

		<div
			class="grid gap-8 border-b p-3 text-xl sm:p-6 md:grid-cols-2 lg:pl-10 [&_p]:leading-tight [&_strong]:font-normal"
		>
			<div class="font-sans">
				<BlockContent value={intro.index}></BlockContent>
			</div>
			<div class="font-serif">
				<BlockContent value={intro.residency}></BlockContent>
			</div>
		</div>

		<div class="grid xl:grid-cols-3">
			<div class="p-3 pt-6 sm:p-6 lg:pl-10 xl:col-span-2">
				{@render heading(navMenuItems.faq[siteState.language])}
				<div class="grid gap-x-8 md:grid-cols-2">
					{@render questions(faqPage.col2Questions)}
					{@render questions(faqPage.col3Questions)}
				</div>
			</div>
			<div id="submissions-faq" class="p-3 pt-6 max-xl:border-t sm:p-6 lg:max-xl:pl-10 xl:border-l">
				{@render heading(navMenuItems.privacy[siteState.language])}
				<div class="grid gap-x-8 md:max-xl:grid-cols-2">
					{@render questions(faqPage.submissionsCol2Questions)}
					{@render questions(faqPage.submissionsCol3Questions)}
				</div>
			</div>
		</div>

		<div id="privacy-policy" class="border-t p-3 pt-6 sm:p-6 lg:pl-10">
			{@render heading(faqPage.privacyPolicyHeader[siteState.language])}
			<div class="grid gap-x-8 gap-y-4 md:grid-cols-2">
				<div>
					<BlockContent value={faqPage.privacyPolicyCol2[siteState.language]}></BlockContent>
				</div>
				<div>
					<BlockContent value={faqPage.privacyPolicyCol3[siteState.language]}></BlockContent>
				</div>
			</div>
		</div>
	</div>

	<div class="hidden lg:block">
		<CurrentResidentBanner></CurrentResidentBanner>
	</div>
</div>

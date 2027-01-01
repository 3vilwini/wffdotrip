<script lang="ts">
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import FlowerHeading from '$lib/components/FlowerHeading.svelte';
	import { navMenuItems } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';
	let { data } = $props();

	let faqPage = $derived(data.faqPage);
	let numFaqQuestions = $derived(faqPage.col2Questions.length + faqPage.col3Questions.length);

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

<!-- firstIcon carries the icons on from the list before, so neighbours differ -->
{#snippet questions(list, firstIcon)}
	<div>
		{#each list as qa, idx}
			<div class="mb-8">
				<h3 class="mb-4">
					<FlowerHeading icon={firstIcon + idx}>{qa.question[siteState.language]}</FlowerHeading>
				</h3>
				<div>
					<BlockContent value={qa.answer[siteState.language]}></BlockContent>
				</div>
			</div>
		{/each}
	</div>
{/snippet}

<div class="px-3 pb-3 sm:px-6 sm:pb-6 lg:hidden">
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
			{@render questions(faqPage.col2Questions, 0)}
			{@render questions(faqPage.col3Questions, faqPage.col2Questions.length)}
		</div>
	</div>
	<div id="submissions-faq" class="p-3 pt-6 max-xl:border-t sm:p-6 lg:max-xl:pl-10 xl:border-l">
		{@render heading(navMenuItems.privacy[siteState.language])}
		<div class="grid gap-x-8 md:max-xl:grid-cols-2">
			{@render questions(faqPage.submissionsCol2Questions, numFaqQuestions)}
			{@render questions(
				faqPage.submissionsCol3Questions,
				numFaqQuestions + faqPage.submissionsCol2Questions.length
			)}
		</div>
		<!-- The policy used to be on this page, so old links to #privacy-policy land here -->
		<a
			id="privacy-policy"
			href="/privacy"
			class="font-sans text-xl leading-[1.2] underline hover:no-underline"
			>{faqPage.privacyPolicyHeader[siteState.language]} &rightarrow;&#xFE0E;</a
		>
	</div>
</div>

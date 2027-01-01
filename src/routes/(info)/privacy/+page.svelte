<script lang="ts">
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import { siteState, yarndingsText } from '$lib/states.svelte';
	let { data } = $props();

	const textOf = (block) => block.children?.map((child) => child.text).join('') ?? '';

	// Each numbered line ("1. …", "2.1 …") starts a section
	const toSections = (blocks = []) => {
		const sections = [{ title: '', blocks: [] }];
		for (const block of blocks) {
			const title = textOf(block).trim();
			if (/^\d+\.\d*\s/.test(title)) sections.push({ title, blocks: [] });
			else sections.at(-1).blocks.push(block);
		}
		return sections.filter((section) => section.title || section.blocks.length);
	};
</script>

{#snippet policy(blocks)}
	<div class="flex flex-col gap-4">
		{#each toSections(blocks) as section}
			{#if section.title}
				<h2 class="mt-4 flex items-start gap-3 font-sans text-xl leading-[1.2] first:mt-0">
					<span class="flex w-6 shrink-0 justify-center font-yarndings text-3xl leading-none">
						{yarndingsText[parseInt(section.title) % yarndingsText.length]}
					</span>
					{section.title}
				</h2>
			{/if}
			{#if section.blocks.length}
				<div>
					<BlockContent value={section.blocks}></BlockContent>
				</div>
			{/if}
		{/each}
	</div>
{/snippet}

<div class="p-3 pt-6 sm:p-6 lg:pl-10">
	<h1 class="sr-only">{data.faqPage.privacyPolicyHeader[siteState.language]}</h1>
	<div class="grid gap-x-8 gap-y-8 md:grid-cols-2">
		{@render policy(data.faqPage.privacyPolicyCol2[siteState.language])}
		{@render policy(data.faqPage.privacyPolicyCol3[siteState.language])}
	</div>
</div>

<script lang="ts">
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import Marquee from '$lib/components/index/Marquee.svelte';
	import FlowerHeading from '$lib/components/FlowerHeading.svelte';
	import { navMenuItems } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';
	let { data } = $props();

	let faqPage = $derived(data.faqPage);

	const flowers = 'abfegd';
	const starsAndLeaves = 'hXjhWq';

	let projectSection;
	let privacySection;
	let reached = $state('');

	const isReached = (section) => section.getBoundingClientRect().top <= 65;
	const updateReached = () => {
		if (isReached(privacySection)) reached = 'privacy';
		else reached = isReached(projectSection) ? 'aboutTheProject' : '';
	};

	$effect(updateReached);

	const textOf = (block) => block.children?.map((child) => child.text).join('') ?? '';

	const withName = ([first, ...rest]) => {
		const name = first && textOf(first).match(/^\s*\[\d\]\s*WORKFORFREE\.RIP/)?.[0];
		if (!name) return first ? [first, ...rest] : [];
		let skip = name.length;
		const children = first.children.map((child) => {
			const text = child.text.slice(skip);
			skip = Math.max(0, skip - child.text.length);
			return { ...child, text };
		});
		const nameSpan = { _type: 'span', _key: 'name', marks: ['em'], text: name };
		return [
			{ ...first, children: [nameSpan, ...children.filter((child) => child.text)] },
			...rest
		];
	};

	let intro = $derived.by(() => {
		const blocks = faqPage.intro[siteState.language];
		const startOf = (marker: string) => {
			const i = blocks.findIndex((block) => textOf(block).trim().startsWith(marker));
			return i === -1 ? blocks.length : i;
		};
		const index = startOf('[1]');
		const residency = startOf('[2]');
		return {
			opening: blocks.slice(0, Math.min(index, residency)),
			index: withName(blocks.slice(index, residency)),
			residency: withName(blocks.slice(residency))
		};
	});
</script>

<svelte:window onscroll={updateReached} onresize={updateReached} />

{#snippet heading(key: string, icon = '♡')}
	<h2
		class="flex h-8 shrink-0 items-center overflow-hidden border-b whitespace-nowrap max-sm:sticky max-sm:top-16 max-sm:z-1 bg-lightgrey"
	>
		<Marquee title={navMenuItems[key][siteState.language]} {icon} isActive={reached === key}
		></Marquee>
	</h2>
{/snippet}

{#snippet questions(list, icons, first = 0, serif = false)}
	<div>
		{#each list as qa, idx}
			<div class="mb-8">
				<h3 class="mb-4">
					<FlowerHeading icon={icons[(first + idx) % icons.length]} {serif}
						>{qa.question[siteState.language]}</FlowerHeading
					>
				</h3>
				<div>
					<BlockContent value={qa.answer[siteState.language]}></BlockContent>
				</div>
			</div>
		{/each}
	</div>
{/snippet}

<div class="xl:flex xl:h-[calc(100dvh-3.5rem)] xl:flex-col">
	<div class="hidden px-6 pb-6 sm:block lg:hidden">
		<BlockContent value={intro.opening}></BlockContent>
	</div>

	<div
		class="grid gap-8 border-b p-3 pb-8 text-lg sm:p-6 lg:px-8 md:grid-cols-2 [&_em]:not-italic [&_p]:leading-tight [&_strong]:font-normal"
	>
		<div class="font-sans [&_em]:font-serif">
			<BlockContent value={intro.index}></BlockContent>
		</div>
		<div class="font-serif [&_em]:font-sans">
			<BlockContent value={intro.residency}></BlockContent>
		</div>
	</div>

	<div class="grid xl:min-h-64 xl:grow xl:grid-cols-3 xl:grid-rows-1">
		<div bind:this={projectSection} class="min-w-0 xl:col-span-2 xl:flex xl:flex-col">
			{@render heading('aboutTheProject')}
			<div class="grid gap-x-8 p-3 pt-6 sm:p-6 lg:px-8 md:grid-cols-2 xl:overflow-y-auto">
				{@render questions(faqPage.col2Questions, flowers)}
				{@render questions(faqPage.col3Questions, flowers, faqPage.col2Questions.length)}
			</div>
		</div>
		<div
			bind:this={privacySection}
			id="submissions-faq"
			class="min-w-0 max-xl:border-t max-sm:scroll-mt-16 xl:flex xl:flex-col xl:border-l"
		>
			{@render heading('privacy', '꩜')}
			<div class="p-3 pt-6 sm:p-6 lg:px-8 xl:overflow-y-auto">
				<div class="grid gap-x-8 md:max-xl:grid-cols-2">
					{@render questions(faqPage.submissionsCol2Questions, starsAndLeaves, 0, true)}
					{@render questions(
						faqPage.submissionsCol3Questions,
						starsAndLeaves,
						faqPage.submissionsCol2Questions.length,
						true
					)}
				</div>
				<a
					id="privacy-policy"
					href="/privacy"
					class="font-sans text-xl leading-[1.2] underline hover:no-underline"
					>{faqPage.privacyPolicyHeader[siteState.language]} &rightarrow;&#xFE0E;</a
				>
			</div>
		</div>
	</div>
</div>

<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import Marquee from '$lib/components/index/Marquee.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import { costColumns } from '$lib/content/misc.js';
	import { fly } from 'svelte/transition';
	let { data } = $props();

	const isBlank = (block) => block.children?.every((child) => !child.text?.trim());
	const withoutBlankEnd = (blocks = []) =>
		blocks.slice(0, blocks.findLastIndex((block) => !isBlank(block)) + 1);

	const linesOf = (blocks = []) =>
		blocks
			.flatMap((block) => (block.children?.map((child) => child.text).join('') ?? '').split('\n'))
			.map((line) => line.trim())
			.filter(Boolean);

	const isPay = (text) =>
		/^\d+€|^(free|gratuit|gratuito|gratis|pro bono|open source|system font|police système|font di sistema|systeemlettertype)$/.test(
			text
		);

	const linkOf = (blocks, name) => {
		for (const { children = [], markDefs = [] } of blocks) {
			const marks = children.find((child) => child.text.trim() === name)?.marks;
			const link = markDefs.find((mark) => marks?.includes(mark._key));
			if (link) return link.href;
		}
	};

	const toItems = (section) => {
		const blocks = section.description[siteState.language] ?? [];
		return linesOf(blocks).map((line) => {
			const parts = line.split('→').map((part) => part.trim());
			const pay = isPay(parts.at(-1)) ? parts.pop() : '';
			const [work, who] = parts;
			return { work, who, pay, href: linkOf(blocks, who) };
		});
	};

	const nameOf = (item) => item.who ?? item.work ?? linesOf(item.description[siteState.language])[0];
	const byName = (a, b) => nameOf(a).localeCompare(nameOf(b));

	const isTool = (section) => ['Infrastructure', 'Fonts'].includes(section.title.EN);
	let tools = $derived(data.costPage.sectionOne.filter(isTool));
	let workers = $derived(
		data.costPage.sectionOne
			.filter((section) => !isTool(section))
			.flatMap(toItems)
			.toSorted(byName)
	);
	let partners = $derived(data.costPage.sectionThree.toSorted(byName));

	const columns = [];
	let reached = $state(-1);

	const updateReached = () => {
		reached = columns.findLastIndex((column) => column.getBoundingClientRect().top <= 65);
	};

	$effect(updateReached);
</script>

<svelte:window onscroll={updateReached} onresize={updateReached} />

{#snippet heading(index, icon)}
	<h2
		class="flex h-8 items-center overflow-hidden border-b font-mono text-xs whitespace-nowrap max-sm:sticky max-sm:top-16 max-sm:z-1 sm:justify-center {reached ===
		index
			? 'max-sm:bg-lightgrey'
			: 'max-sm:bg-white'}"
	>
		<div class="contents sm:hidden">
			<Marquee title={costColumns[index][siteState.language]} {icon} isActive={reached === index}
			></Marquee>
		</div>
		<span class="max-sm:hidden">{costColumns[index][siteState.language]}</span>
	</h2>
{/snippet}

{#snippet line({ work, who, pay, href }, className, isSans = false)}
	<svelte:element
		this={href ? 'a' : 'div'}
		{href}
		target={href && '_blank'}
		rel={href && 'noopener noreferrer'}
		class="flex items-baseline justify-between gap-4 {href ? 'hover:bg-lightgrey' : ''} {className}"
	>
		<div>
			{#if who}
				<span
					class="mr-1 {isSans
						? 'font-sans text-[22px]'
						: 'font-serif text-[25px]'} leading-tight tracking-[-0.01em]">{who}</span
				>
				<span class="font-mono text-xs">{work}</span>
			{:else}
				<span class="text-[22px] leading-tight tracking-[-0.01em]">{work}</span>
			{/if}
		</div>
		{#if pay}
			<span
				class="rounded-full border px-2 py-1 font-mono text-xs leading-none whitespace-nowrap"
			>
				{pay}
			</span>
		{/if}
	</svelte:element>
{/snippet}

<div in:fly={{ y: '100%', duration: 150 }}>
	<div class="sticky top-0 z-10 bg-white">
		<MobileIndexHeader></MobileIndexHeader>
	</div>
	<div class="grid max-lg:border-b lg:min-h-[calc(100dvh-7.5rem)] lg:grid-cols-4">
		<div bind:this={columns[0]} class="min-w-0 lg:col-span-2">
			{@render heading(0, '♡')}
			{#each workers as worker, idx}
				{@render line(worker, 'border-b px-4 py-2.5 lg:px-3', idx % 2 === 0)}
			{/each}
		</div>
		<div bind:this={columns[1]} class="min-w-0 lg:border-l">
			{@render heading(1, '꩜')}
			{#each tools as section}
				<div class="border-b p-4 lg:px-3">
					<div class="mb-2 font-mono text-xs">{section.title[siteState.language]}</div>
					{#each toItems(section).toSorted(byName) as tool}
						{@render line(tool, 'py-0.5')}
					{/each}
				</div>
			{/each}
		</div>
		<div bind:this={columns[2]} class="min-w-0 lg:border-l">
			{@render heading(2, '☆')}
			<div class="grid gap-3 p-4 sm:max-lg:grid-cols-2 lg:px-3">
				<div class="mb-1 font-mono text-xs sm:max-lg:col-span-2">
					<BlockContent value={data.costPage.sectionTwo[siteState.language]}></BlockContent>
				</div>
				{#each partners as item, idx}
					{@const [name, ...about] = withoutBlankEnd(item.description[siteState.language])}
					{@const [icon, ...country] = item.title[siteState.language].split(' ')}
					<div
						class="relative border border-dashed p-4 hover:bg-purple/50 [&_a]:no-underline [&_a]:after:absolute [&_a]:after:inset-0 [&_p]:static"
					>
						<div
							class="{idx % 2 === 0
								? 'font-sans text-[22px]'
								: 'font-serif text-[25px]'} mb-2 leading-tight tracking-[-0.01em] [&_p]:mr-1 [&_p]:inline"
						>
							{icon}
							<BlockContent value={[name]}></BlockContent>
							<span class="font-mono text-xs tracking-normal">{country.join(' ')}</span>
						</div>
						<div
							class="font-mono text-xs leading-[1.4] {item.sponsors?.length
								? '[&>p]:mb-2! [&>p:last-of-type]:inline [&>p:last-of-type]:italic'
								: ''}"
						>
							<BlockContent value={about}></BlockContent>
							{#if item.sponsors?.length}
								<span class="italic">
									{item.sponsors
										.map((sponsor) => (sponsor[siteState.language] ?? sponsor.EN).trim())
										.join(', ')}
								</span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>

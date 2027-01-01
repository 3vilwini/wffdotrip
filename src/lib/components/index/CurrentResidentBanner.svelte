<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Marquee from './Marquee.svelte';

	let isResidency = $derived(page.url.pathname === '/residency');
</script>

<div
	class="fixed top-0 right-0 z-1 h-[calc(100dvh-55px)] w-14 shrink-0 overflow-hidden border-b border-l {isResidency
		? 'bg-lightgrey'
		: 'bg-white'}"
>
	<svelte:element
		this={page.data.resident ? 'a' : 'div'}
		href={page.data.resident ? resolve('/residency') : undefined}
		class="flex h-14 w-[calc(100dvh-55px)] origin-top-left translate-x-14 rotate-90 items-center whitespace-nowrap {isResidency
			? ''
			: 'in-[.pink,.question]:bg-purple/50'}"
	>
		<Marquee></Marquee>
	</svelte:element>
</div>

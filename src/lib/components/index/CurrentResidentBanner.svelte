<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Marquee from './Marquee.svelte';

	let { left = false } = $props();
</script>

<div
	class="fixed top-0 {left
		? 'left-0 border-r'
		: 'right-0 border-l'} z-1 h-[calc(100dvh-55px)] w-14 shrink-0 overflow-hidden border-b bg-white"
>
	<svelte:element
		this={page.data.resident ? 'a' : 'div'}
		href={page.data.resident ? resolve('/residency') : undefined}
		class="flex h-14 w-[calc(100dvh-55px)] origin-top-left translate-x-14 rotate-90 items-center whitespace-nowrap"
	>
		<Marquee></Marquee>
	</svelte:element>
</div>

<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Marquee from './Marquee.svelte';
</script>

<svelte:element
	this={page.data.resident ? 'a' : 'div'}
	href={page.data.resident ? resolve('/residency') : undefined}
	class="flex h-10 items-center overflow-hidden border-b bg-black whitespace-nowrap text-white in-[.pink,.question]:bg-purple/50 in-[.pink,.question]:text-black"
>
	<Marquee></Marquee>
</svelte:element>

<script lang="ts">
	import Marquee from './Marquee.svelte';
</script>

<div
	class="fixed top-0 right-0 z-1 h-[calc(100dvh-55px)] w-14 shrink-0 overflow-hidden border-b border-l bg-white"
>
	<div
		class="flex h-14 w-[calc(100dvh-55px)] origin-top-left translate-x-14 rotate-90 items-center whitespace-nowrap"
	>
		<Marquee></Marquee>
	</div>
</div>

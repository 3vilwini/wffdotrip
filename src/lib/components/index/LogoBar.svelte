<script lang="ts">
	import logo2 from '$lib/assets/logo2.png';
	import SubmitEntryButton from './SubmitEntryButton.svelte';
	import { resolve } from '$app/paths';
</script>

<div
	class="fixed top-0 left-0 z-1 hidden h-[calc(100dvh-3.5rem)] w-14 flex-col justify-end border-r bg-white font-mono sm:flex"
>
	<a href={resolve('/')}>
		<img
			src={logo2}
			alt="WORKFORFREE.RIP"
			class="absolute top-3 left-12.25 w-40 min-w-40 origin-top-left rotate-90"
		/>
	</a>
	<SubmitEntryButton
		class="mb-6 self-center px-4 py-2 text-xl leading-none whitespace-nowrap [writing-mode:vertical-rl]"
	></SubmitEntryButton>
</div>

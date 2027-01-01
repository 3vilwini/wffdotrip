<script lang="ts">
	import { yarndingsText } from '$lib/states.svelte';
	let { icon, serif = false, children } = $props();
</script>

<span class="flex items-start gap-3 {serif ? 'font-serif' : 'font-sans'} text-xl leading-[1.2]">
	<span aria-hidden="true" class="flex w-6 shrink-0 justify-center font-yarndings text-3xl leading-none">
		{yarndingsText[icon % yarndingsText.length]}
	</span>
	<span>{@render children()}</span>
</span>

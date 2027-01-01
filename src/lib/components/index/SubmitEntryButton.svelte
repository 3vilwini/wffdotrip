<script lang="ts">
	import { resolve } from '$app/paths';
	import { fieldLabels } from '$lib/content/misc.js';
	import { siteState } from '$lib/states.svelte';
	let { class: className = '' } = $props();
</script>

<a
	href={resolve('/form')}
	class="cursor-pointer bg-black text-center font-sans text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black {className}"
>
	{fieldLabels.submitAnEntry[siteState.language]}
</a>

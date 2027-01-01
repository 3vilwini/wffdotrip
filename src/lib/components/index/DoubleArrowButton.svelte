<script lang="ts">
	import doubleArrow from '$lib/assets/doubleArrow.svg';
	let { flip = false } = $props();
</script>

<div class="group size-6 bg-black p-1 hover:bg-white">
	<img src={doubleArrow} class="w-full group-hover:invert {flip ? 'rotate-180' : ''}" />
</div>

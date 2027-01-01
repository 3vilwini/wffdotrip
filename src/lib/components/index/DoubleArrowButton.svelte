<script lang="ts">
	let { flip = false } = $props();
</script>

<div class="size-6 bg-black p-1 text-white hover:bg-white hover:text-black">
	<svg
		class="w-full {flip ? 'rotate-180' : ''}"
		viewBox="0 0 10 10"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path d="M8.5 8L5.5 5L8.5 2" stroke="currentColor" stroke-width="0.6" />
		<path d="M4.5 8L1.5 5L4.5 2" stroke="currentColor" stroke-width="0.6" />
	</svg>
</div>

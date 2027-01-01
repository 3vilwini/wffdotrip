<script lang="ts">
	let { onclick } = $props();
</script>

<div class="border border-dashed border-black text-white">
	<div
		{onclick}
		class="flex size-6 cursor-pointer items-center justify-center bg-black hover:bg-transparent hover:text-black"
	>
		<svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
			<line x1="7.82841" y1="2.17155" x2="2.17155" y2="7.8284" stroke="currentColor" />
			<line x1="2.17155" y1="2.17159" x2="7.8284" y2="7.82845" stroke="currentColor" />
		</svg>
	</div>
</div>

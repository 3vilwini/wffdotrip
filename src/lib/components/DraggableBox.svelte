<script lang="ts">
	import { createDrag } from '$lib/drag.svelte';

	let { children, class: className = '' } = $props();
	const { drag, start, move, stop } = createDrag();
</script>

<div
	style:translate="{drag.x}px {drag.y}px"
	class="select-none {drag.isDragging ? 'cursor-grabbing' : 'cursor-grab'} {className}"
	onpointerdown={start}
	onpointermove={move}
	onpointerup={stop}
	onpointercancel={stop}
>
	{@render children()}
</div>

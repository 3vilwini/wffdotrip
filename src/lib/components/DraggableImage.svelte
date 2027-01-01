<script lang="ts">
	import { getSquareImgUrl } from '$lib/sanity';

	let { image, zIndex, onlift } = $props();
	let x = $state(0);
	let y = $state(0);
	let isDragging = $state(false);

	const onpointerdown = (event) => {
		if (event.pointerType === 'touch' || event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		isDragging = true;
		onlift();
	};

	const onpointermove = (event) => {
		if (!isDragging) return;
		x += event.movementX;
		y += event.movementY;
	};

	const stop = () => (isDragging = false);
</script>

<img
	src={getSquareImgUrl(image)}
	alt={image.alt ?? ''}
	draggable="false"
	style:translate="{x}px {y}px"
	style:z-index={zIndex}
	class="relative aspect-square w-full border object-cover select-none {isDragging
		? 'cursor-grabbing'
		: 'cursor-grab'}"
	{onpointerdown}
	{onpointermove}
	onpointerup={stop}
	onpointercancel={stop}
/>

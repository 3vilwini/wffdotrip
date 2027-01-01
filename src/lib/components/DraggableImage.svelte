<script lang="ts">
	import { getThumbnailImg } from '$lib/sanity';

	let { image, position, zIndex, onlift } = $props();
	let x = $state(0);
	let y = $state(0);
	let isDragging = $state(false);
	let isLarge = $state(false);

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

	const onpointerup = (event) => {
		if (event.pointerType === 'touch') isLarge = !isLarge;
		isDragging = false;
		onlift();
	};
</script>

<img
	src={getThumbnailImg(image)}
	alt={image.alt ?? ''}
	draggable="false"
	style:left="{position.x}%"
	style:top="{position.y}%"
	style:transform="translate(-{position.x}%, -{position.y}%)"
	style:translate="{x}px {y}px"
	style:z-index={isLarge ? 20 : zIndex}
	class="absolute border transition-[width] select-none {isLarge ? 'w-52 sm:w-72' : 'w-20 sm:w-28'} {isDragging
		? 'cursor-grabbing'
		: 'cursor-grab'}"
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={() => (isDragging = false)}
	onpointerenter={(event) => (isLarge ||= event.pointerType !== 'touch')}
	onpointerleave={(event) => (isLarge &&= event.pointerType === 'touch')}
/>

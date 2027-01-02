<script lang="ts">
	import { createDrag } from '$lib/drag.svelte';
	import { getImgUrl, getThumbnailImg } from '$lib/sanity';

	let { image, position, phonePosition = position, zIndex, onlift } = $props();
	const { drag, start, move, stop } = createDrag();
	let large = $state(null);
	let isFullLoaded = $state(false);

	let [uploadedW, uploadedH] = $derived(image.asset._ref.split('-')[2].split('x').map(Number));

	const edge = 72;

	const fit = (start, size, min, max, pointer) => {
		const fitted = Math.max(min, Math.min(start, max - size));
		return Math.min(pointer, Math.max(fitted, pointer - size));
	};

	const enlarge = (event) => {
		const area = event.currentTarget.parentElement.getBoundingClientRect();
		const { x, y } = matchMedia('(width < 40rem)').matches ? phonePosition : position;
		const width = Math.min(
			uploadedW,
			area.width,
			((window.innerHeight - 2 * edge) * uploadedW) / uploadedH
		);
		const height = (width * uploadedH) / uploadedW;
		const left = area.left + drag.x + (x / 100) * (area.width - width);
		const top = area.top + drag.y + (y / 100) * (area.height - height);
		large = {
			width,
			x: fit(left, width, area.left, area.right, event.clientX) - left,
			y: fit(top, height, edge, window.innerHeight - edge, event.clientY) - top
		};

		const full = new Image();
		full.onload = () => (isFullLoaded = true);
		full.src = getImgUrl(image);
	};

	const onpointerdown = (event) => {
		if (event.pointerType === 'touch' || event.button !== 0) return;
		start(event);
		onlift();
	};

	const onpointerup = (event) => {
		if (event.pointerType === 'touch') {
			if (large) large = null;
			else enlarge(event);
		}
		stop();
		onlift();
	};
</script>

<img
	src={isFullLoaded ? getImgUrl(image) : getThumbnailImg(image)}
	alt={image.alt ?? ''}
	draggable="false"
	style:--desktop-x="{position.x}%"
	style:--desktop-y="{position.y}%"
	style:--phone-x="{phonePosition.x}%"
	style:--phone-y="{phonePosition.y}%"
	style:translate="{drag.x + (large?.x ?? 0)}px {drag.y + (large?.y ?? 0)}px"
	style:z-index={large ? 20 : zIndex}
	style:width={large && `${large.width}px`}
	style:aspect-ratio="{uploadedW} / {uploadedH}"
	class="absolute top-(--y) left-(--x) w-40 max-w-none [transform:translate(calc(-1*var(--x)),calc(-1*var(--y)))] border [--x:var(--phone-x)] [--y:var(--phone-y)] sm:[--x:var(--desktop-x)] sm:[--y:var(--desktop-y)] select-none sm:w-28 {drag.isDragging
		? 'cursor-grabbing'
		: 'cursor-grab transition-[width,translate]'}"
	{onpointerdown}
	onpointermove={move}
	{onpointerup}
	onpointercancel={stop}
	onpointerenter={(event) => event.pointerType !== 'touch' && !large && enlarge(event)}
	onpointerleave={(event) => event.pointerType !== 'touch' && (large = null)}
/>

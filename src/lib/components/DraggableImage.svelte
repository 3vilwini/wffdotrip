<script lang="ts">
	import { createDrag } from '$lib/drag.svelte';
	import { getImgUrl, getThumbnailImg } from '$lib/sanity';

	let { image, position = { x: 50, y: 50 }, zIndex, onlift, class: className = '' } = $props();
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
		const bounds = event.currentTarget.closest('[data-bounds]').getBoundingClientRect();
		const width = Math.min(
			uploadedW,
			bounds.width,
			((window.innerHeight - 2 * edge) * uploadedW) / uploadedH
		);
		const height = (width * uploadedH) / uploadedW;
		const left = area.left + drag.x + (position.x / 100) * (area.width - width);
		const top = area.top + drag.y + (position.y / 100) * (area.height - height);
		large = {
			width,
			x: fit(left, width, bounds.left, bounds.right, event.clientX) - left,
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
	style:left="{position.x}%"
	style:top="{position.y}%"
	style:transform="translate(-{position.x}%, -{position.y}%)"
	style:translate="{drag.x + (large?.x ?? 0)}px {drag.y + (large?.y ?? 0)}px"
	style:z-index={large ? 20 : zIndex}
	style:width={large && `${large.width}px`}
	style:aspect-ratio="{uploadedW} / {uploadedH}"
	class="absolute max-w-none border select-none {className} {drag.isDragging
		? 'cursor-grabbing'
		: 'cursor-grab transition-[width,translate]'}"
	{onpointerdown}
	onpointermove={move}
	{onpointerup}
	onpointercancel={stop}
	onpointerenter={(event) => event.pointerType !== 'touch' && !large && enlarge(event)}
	onpointerleave={(event) => event.pointerType !== 'touch' && (large = null)}
/>

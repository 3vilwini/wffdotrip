<script lang="ts">
	import { getImgUrl, getThumbnailImg } from '$lib/sanity';

	let { image, position, zIndex, onlift } = $props();
	let x = $state(0);
	let y = $state(0);
	let isDragging = $state(false);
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
		const width = Math.min(
			uploadedW,
			area.width,
			((window.innerHeight - 2 * edge) * uploadedW) / uploadedH
		);
		const height = (width * uploadedH) / uploadedW;
		const left = area.left + x + (position.x / 100) * (area.width - width);
		const top = area.top + y + (position.y / 100) * (area.height - height);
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
		if (event.pointerType === 'touch') {
			if (large) large = null;
			else enlarge(event);
		}
		isDragging = false;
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
	style:translate="{x + (large?.x ?? 0)}px {y + (large?.y ?? 0)}px"
	style:z-index={large ? 20 : zIndex}
	style:width={large && `${large.width}px`}
	style:aspect-ratio="{uploadedW} / {uploadedH}"
	class="absolute w-20 max-w-none border select-none sm:w-28 {isDragging
		? 'cursor-grabbing'
		: 'cursor-grab transition-[width,translate]'}"
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={() => (isDragging = false)}
	onpointerenter={(event) => event.pointerType !== 'touch' && !large && enlarge(event)}
	onpointerleave={(event) => event.pointerType !== 'touch' && (large = null)}
/>

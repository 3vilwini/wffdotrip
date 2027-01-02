export const createDrag = () => {
	const drag = $state({ x: 0, y: 0, isDragging: false });
	let offsetX = 0;
	let offsetY = 0;

	const start = (event) => {
		if (event.pointerType === 'touch' || event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		offsetX = event.clientX - drag.x;
		offsetY = event.clientY - drag.y;
		drag.isDragging = true;
	};

	const move = (event) => {
		if (!drag.isDragging) return;
		drag.x = event.clientX - offsetX;
		drag.y = event.clientY - offsetY;
	};

	const stop = () => {
		drag.isDragging = false;
	};

	return { drag, start, move, stop };
};

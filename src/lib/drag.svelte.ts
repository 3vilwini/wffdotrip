export const createDrag = () => {
	const drag = $state({ x: 0, y: 0, isDragging: false });

	const start = (event) => {
		if (event.pointerType === 'touch' || event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		drag.isDragging = true;
	};

	const move = (event) => {
		if (!drag.isDragging) return;
		drag.x += event.movementX;
		drag.y += event.movementY;
	};

	const stop = () => {
		drag.isDragging = false;
	};

	return { drag, start, move, stop };
};

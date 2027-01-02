import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const spots = [
	[8, 8],
	[92, 8],
	[30, 62],
	[56, 97],
	[50, 26],
	[8, 26],
	[92, 25],
	[50, 8],
	[28, 22]
];

const phoneSpots = [
	[
		[6, 6],
		[94, 3],
		[46, 97]
	],
	[
		[50, 3],
		[6, 94],
		[94, 97]
	]
];

const scatter = (spots: number[][], count = 0) =>
	spots
		.slice(0, count)
		.map(([x, y]) => ({
			order: Math.random(),
			x: x + Math.random() * 12 - 6,
			y: y + Math.random() * 6 - 3
		}))
		.sort((a, b) => a.order - b.order);

export const load = (async ({ parent }) => {
	const { resident } = await parent();
	if (!resident) redirect(307, '/');
	return {
		resident,
		positions: scatter(spots, resident.images?.length),
		phonePositions: phoneSpots.flatMap((group) => scatter(group, group.length))
	};
}) satisfies PageServerLoad;

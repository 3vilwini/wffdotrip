import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const spots = [
	[8, 8],
	[92, 8],
	[50, 38],
	[10, 70],
	[52, 72],
	[50, 10],
	[8, 40],
	[92, 25],
	[30, 92]
];

const scatter = (count = 0) =>
	spots
		.slice(0, count)
		.map(([x, y]) => ({
			order: Math.random(),
			x: x + Math.random() * 16 - 8,
			y: y + Math.random() * 16 - 8
		}))
		.sort((a, b) => a.order - b.order);

export const load = (async ({ parent }) => {
	const { resident } = await parent();
	if (!resident) redirect(307, '/');
	return { resident, positions: scatter(resident.images?.length) };
}) satisfies PageServerLoad;

import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const spotGroups = [
	[
		[14, 12],
		[86, 20],
		[50, 78]
	],
	[
		[50, 12],
		[14, 74],
		[86, 82]
	]
];

const scatter = (spots: number[][]) =>
	spots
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
		positions: spotGroups.flatMap(scatter)
	};
}) satisfies PageServerLoad;

import type { PageLoad } from './$types';
import { getCostPage } from '$lib/sanity';
import { getSidebar } from '$lib/sidebar';

export const load = (async () => {
	const [costPage, sidebar] = await Promise.all([getCostPage(), getSidebar()]);
	return { costPage, ...sidebar };
}) satisfies PageLoad;

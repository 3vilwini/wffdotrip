import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getSidebar } from '$lib/sidebar';

export const load = (async ({ parent }) => {
	const { resident } = await parent();
	if (!resident) redirect(307, '/');
	return { resident, ...(await getSidebar()) };
}) satisfies PageServerLoad;

import type { LayoutServerLoad } from './$types';
import { getFAQPage } from '$lib/sanity';
import { getSidebar } from '$lib/sidebar';

export const load = (async () => {
	const [faqPage, sidebar] = await Promise.all([getFAQPage(), getSidebar()]);
	return { faqPage, ...sidebar };
}) satisfies LayoutServerLoad;

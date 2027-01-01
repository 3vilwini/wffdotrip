// src/routes/+layout.server.ts
import { buildClerkProps } from 'svelte-clerk/server';
import type { LayoutServerLoad } from './$types';
import { getCurrentResident, getSiteInfo } from '$lib/sanity';
export const load: LayoutServerLoad = async ({ locals }) => {
	const [siteMetadata, resident] = await Promise.all([getSiteInfo(), getCurrentResident()]);

	return {
		siteMetadata,
		resident,
		...buildClerkProps(locals.auth())
	};
};

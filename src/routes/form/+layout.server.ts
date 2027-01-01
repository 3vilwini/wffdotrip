import { getFormPage } from '$lib/sanity';
import { getUser } from '$lib/user';
import type { LayoutLoad } from './$types';
export const load = (async ({ locals }) => {
	const formPage = await getFormPage();
	const { userId } = locals.auth();
	return userId ? { user: await getUser(userId), formPage } : { formPage };
}) satisfies LayoutLoad;

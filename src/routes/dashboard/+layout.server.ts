import type { LayoutLoad } from './$types';
import { getRowsByUserID } from '$lib/baserow';
import { getUser } from '$lib/user';
export const load = (async ({ locals }) => {
	const { userId } = locals.auth();
	if (userId) {
		const [user, rows] = await Promise.all([getUser(userId), getRowsByUserID(userId)]);
		return { user, rows };
	}
}) satisfies LayoutLoad;

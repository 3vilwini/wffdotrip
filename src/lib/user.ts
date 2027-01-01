import { clerkClient } from 'svelte-clerk/server';
import { getRowsByUserID, setRowsUserID } from '$lib/baserow';

// Only the parts of the account the pages use
export const getUser = async (userId: string) => {
	const user = await clerkClient.users.getUser(userId);
	return {
		id: user.id,
		emailAddresses: user.emailAddresses.map(({ emailAddress }) => ({ emailAddress }))
	};
};

// Entries stay on the index, but nothing connects them to the person any more
export const deleteUserKeepEntries = async (userId: string) => {
	const rows = await getRowsByUserID(userId);
	if (!rows) return false;
	const row_ids = rows.results.map((row) => row.id);

	try {
		if (!(await setRowsUserID(row_ids, ''))) throw new Error('entries were not unlinked');
		await clerkClient.users.deleteUser(userId);
		return true;
	} catch (error) {
		console.error(error);
		// The account still exists, so give it its entries back
		await setRowsUserID(row_ids, userId);
		return false;
	}
};

import { clerkClient } from 'svelte-clerk/server';

// Only the parts of the account the pages use
export const getUser = async (userId: string) => {
	const user = await clerkClient.users.getUser(userId);
	return {
		id: user.id,
		emailAddresses: user.emailAddresses.map(({ emailAddress }) => ({ emailAddress }))
	};
};

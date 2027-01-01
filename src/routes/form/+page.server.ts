import { submitForm } from '$lib/baserow';
import { readEntryForm } from '$lib/entryFields';
import type { Actions } from './$types';
import { fail } from '@sveltejs/kit';

export const actions = {
	default: async ({ request, locals }) => {
		const { userId } = locals.auth();
		if (!userId) return fail(401, { error: 'not logged in' });

		const answers = Object.entries(readEntryForm(await request.formData()));
		const entry = Object.fromEntries(answers.filter(([, value]) => value !== null));
		const response = await submitForm({ ...entry, user_id: userId });
		if (!response.ok) return fail(422, { error: 'error occurred when submitting form' });
		return { success: true };
	}
} satisfies Actions;

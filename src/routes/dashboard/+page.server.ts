import { deleteRow, editRow, getRow } from '$lib/baserow';
import { readEntryEdit } from '$lib/entryFields';
import type { Actions } from './$types';
import { fail } from '@sveltejs/kit';
import { getFormPage } from '$lib/sanity';
import { deleteUserKeepEntries } from '$lib/user';
import type { PageLoad } from './$types';
export const load = (async () => {
	const formPage = await getFormPage();
	return { formPage };
}) satisfies PageLoad;

// The entry's id, but only if it belongs to the person who is logged in
const getOwnRowId = async (formData: FormData, userId: string | null) => {
	const row_id = formData.get('row_id')?.toString() ?? '';
	if (!userId || !/^\d+$/.test(row_id)) return;
	const row = await getRow(row_id);
	return row?.user_id === userId ? row_id : undefined;
};

export const actions = {
	edit: async ({ request, locals }) => {
		const formData = await request.formData();
		const row_id = await getOwnRowId(formData, locals.auth().userId);
		if (!row_id) return fail(403, { error: 'not your entry' });

		const response = await editRow(row_id, readEntryEdit(formData));
		if (!response.ok) return fail(422, { error: 'error occurred when editing entry' });
		return { success: true };
	},
	delete: async ({ request, locals }) => {
		const formData = await request.formData();
		const row_id = await getOwnRowId(formData, locals.auth().userId);
		if (!row_id) return fail(403, { error: 'not your entry' });

		const response = await deleteRow(row_id);
		if (!response.ok) return fail(422, { error: 'error occurred when deleting entry' });
		return { success: true };
	},
	deleteAccount: async ({ locals }) => {
		const { userId } = locals.auth();
		if (!userId) return fail(401, { error: 'not logged in' });
		if (!(await deleteUserKeepEntries(userId)))
			return fail(422, { error: 'error occurred when deleting account' });
		return { success: true };
	}
} satisfies Actions;

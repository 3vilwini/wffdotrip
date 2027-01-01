import { URLSearchParams } from 'url';

import { env } from '$env/dynamic/private';

const ROWS_URL = 'https://api.baserow.io/api/database/rows/table/797535/';
const PAGE_SIZE = 200; // the most rows Baserow returns in one request

// Baserow returns rows one page at a time, so keep asking until there are no more pages.
const fetchAllRows = async (query: Record<string, string>) => {
	const options = {
		method: 'GET',
		headers: {
			Authorization: `Token ${env.BASEROW_SECRET_KEY}`
		}
	};

	try {
		const results: any[] = [];
		let page = 1;
		let hasMore = true;

		while (hasMore) {
			const params = new URLSearchParams({
				user_field_names: 'true',
				...query,
				size: String(PAGE_SIZE),
				page: String(page)
			});
			const response = await fetch(`${ROWS_URL}?${params}`, options);
			if (!response.ok) {
				throw new Error(`Baserow returned ${response.status} for page ${page}`);
			}
			const data = await response.json();
			results.push(...data.results);
			hasMore = Boolean(data.next);
			page++;
		}

		return { count: results.length, results };
	} catch (error) {
		console.error(error);
		return;
	}
};

export const getAllVerifiedRows = () =>
	fetchAllRows({
		filters: JSON.stringify({
			filter_type: 'AND',
			filters: [{ type: 'boolean', field: 'verified', value: '1' }]
		}),
		order_by: '-Created on'
	});

export const getRowsByFilter = (filterObj: any) =>
	fetchAllRows({
		filters: JSON.stringify(filterObj),
		order_by: '-Created on'
	});

export const getRowsByUserID = (userID: string) =>
	fetchAllRows({
		filters: JSON.stringify({
			filter_type: 'AND',
			filters: [{ type: 'equal', field: 'user_id', value: userID }]
		})
	});

export const getRow = async (row_id: string) => {
	try {
		const response = await fetch(`${ROWS_URL}${row_id}/?user_field_names=true`, {
			headers: { Authorization: `Token ${env.BASEROW_SECRET_KEY}` }
		});
		return response.ok ? await response.json() : undefined;
	} catch (error) {
		console.error(error);
		return;
	}
};

export const editRow = async (row_id: string, data) => {
	const options = {
		method: 'PATCH',
		headers: {
			Authorization: `Token ${env.BASEROW_SECRET_KEY}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	};
	try {
		const response = await fetch(
			`https://api.baserow.io/api/database/rows/table/797535/${row_id}/?user_field_names=true`,
			options
		);
		return response;
	} catch (error) {
		return error;
	}
};

export const deleteRow = async (row_id: string) => {
	const options = {
		method: 'DELETE',
		headers: {
			Authorization: `Token ${env.BASEROW_SECRET_KEY}`,
			'Content-Type': 'application/json'
		}
	};
	try {
		const response = await fetch(
			`https://api.baserow.io/api/database/rows/table/797535/${row_id}/`,
			options
		);
		return response;
	} catch (error) {
		return error;
	}
};

// Gives entries to a person, or to no one with ''. Baserow changes all rows of one request or none
export const setRowsUserID = async (row_ids: number[], userID: string) => {
	try {
		for (let i = 0; i < row_ids.length; i += PAGE_SIZE) {
			const items = row_ids.slice(i, i + PAGE_SIZE).map((id) => ({ id, user_id: userID }));
			const response = await fetch(`${ROWS_URL}batch/?user_field_names=true`, {
				method: 'PATCH',
				headers: {
					Authorization: `Token ${env.BASEROW_SECRET_KEY}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ items })
			});
			if (!response.ok) throw new Error(`Baserow returned ${response.status}`);
		}
		return true;
	} catch (error) {
		console.error(error);
		return false;
	}
};

export const submitForm = async (data) => {
	const options = {
		method: 'POST',
		headers: {
			Authorization: `Token ${env.BASEROW_SECRET_KEY}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	};
	try {
		const response = await fetch(
			'https://api.baserow.io/api/database/rows/table/797535/?user_field_names=true',
			options
		);
		// const body = await response.json();
		return response;
	} catch (error) {
		return error;
	}
};

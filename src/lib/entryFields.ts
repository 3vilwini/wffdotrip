const EDITABLE_FIELDS = [
	'country',
	'city',
	'year',
	'employer_type',
	'employer_name',
	'num_employees',
	'contract_type',
	'contract_length',
	'contract_length_unit',
	'contract_num_hours',
	'worker_status',
	'worker_type',
	'job_title',
	'project_type',
	'job_details',
	'job_experience',
	'job_obtained_via',
	'compensation_amount',
	'compensation_frequency',
	'paid_late',
	'addl_comp_sale_of_work',
	'addl_comp_production_budget',
	'addl_comp_transport_of_work',
	'addl_comp_travel',
	'addl_comp_accommodation',
	'addl_comp_meals',
	'addl_comp_per_diem',
	'addl_comp_health_insurance',
	'addl_comp_public_transportation',
	'addl_comp_commission',
	'addl_comp_accessibility_budget',
	'satisfied_with_compensation',
	'satisfied_with_conditions',
	'treated_fairly',
	'addl_notes',
	'artist_residency_q_1',
	'artist_residency_q_2',
	'artist_residency_q_3'
];

const isPrivate = (field: string) =>
	field === 'addl_notes' || field.startsWith('artist_residency_');

const PUBLIC_FIELDS = ['id', ...EDITABLE_FIELDS.filter((field) => !isPrivate(field))];

export const readEntryForm = (formData: FormData) => {
	const entry: Record<string, string | null> = {};
	for (const field of EDITABLE_FIELDS) {
		const value = formData.getAll(field).at(-1);
		if (value !== undefined) entry[field] = value.toString().trim() || null;
	}
	return entry;
};

const CHECKBOX_FIELDS = [
	'paid_late',
	'satisfied_with_compensation',
	'satisfied_with_conditions',
	'treated_fairly'
];

export const readEntryEdit = (formData: FormData) => ({
	...readEntryForm(formData),
	...Object.fromEntries(CHECKBOX_FIELDS.map((field) => [field, formData.has(field)])),
	verified: false
});

export const toPublicRows = (rows: { count: number; results: any[] }) => ({
	count: rows.count,
	results: rows.results.map((row) =>
		Object.fromEntries(PUBLIC_FIELDS.map((field) => [field, row[field]]))
	)
});

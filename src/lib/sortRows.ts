import { CompensationFrequency } from '$lib/content/compensation';
import { contractTypeOptions } from '$lib/content/jobDetails';
import { getEmployerTypeLabel } from '$lib/content/employerType';
import { getWorkerTypeLabel } from '$lib/content/workerType';
import { siteState } from '$lib/states.svelte';

export type SortKey = 'worker' | 'employer' | 'contract' | 'wage';

const wageOrder: string[] = [
	CompensationFrequency.HOURLY,
	CompensationFrequency.DAILY,
	CompensationFrequency.WEEKLY,
	CompensationFrequency.MONTHLY,
	CompensationFrequency.YEARLY,
	CompensationFrequency.FLAT_FEE
];

const textFor = {
	worker: (row) => (row.worker_type ? getWorkerTypeLabel(row.worker_type.value) : ''),
	employer: (row) =>
		row.employer_name ||
		(row.employer_type ? getEmployerTypeLabel(row.employer_type.value).split('(')[0] : ''),
	contract: (row) =>
		row.contract_type ? contractTypeOptions[row.contract_type.value][siteState.language] : ''
};

const compareWages = (a, b) =>
	wageOrder.indexOf(a.compensation_frequency?.value) -
		wageOrder.indexOf(b.compensation_frequency?.value) ||
	Number(a.compensation_amount) - Number(b.compensation_amount);

export const sortRows = (rows, key: SortKey | null, descending: boolean) => {
	if (!key) return rows;
	const isEmpty = (row) =>
		key === 'wage' ? !row.compensation_amount || !row.compensation_frequency : !textFor[key](row);
	const compare =
		key === 'wage'
			? compareWages
			: (a, b) =>
					textFor[key](a).trim().localeCompare(textFor[key](b).trim(), siteState.language, {
						numeric: true
					});

	return [...rows].sort(
		(a, b) =>
			Number(isEmpty(a)) - Number(isEmpty(b)) || (descending ? compare(b, a) : compare(a, b))
	);
};

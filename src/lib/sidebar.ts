import { getAllVerifiedRows } from '$lib/baserow';
import { countryOptions } from '$lib/content/country';
import { getIndexPage } from '$lib/sanity';

const COUNTS_MAX_AGE = 5 * 60 * 1000;
let counts: Record<string, number> = {};
let countedAt = 0;

const getNumRowsPerCountry = async () => {
	if (Date.now() - countedAt < COUNTS_MAX_AGE) return counts;
	const rows = await getAllVerifiedRows();
	if (!rows) return counts;
	counts = Object.fromEntries(
		Object.keys(countryOptions).map((country) => [
			country,
			rows.results.filter((row) => row.country?.value === country).length
		])
	);
	countedAt = Date.now();
	return counts;
};

export const getSidebar = async () => {
	const [indexPage, numRowsPerCountry] = await Promise.all([
		getIndexPage(),
		getNumRowsPerCountry()
	]);
	return { indexPage, numRowsPerCountry };
};

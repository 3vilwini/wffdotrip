import type { LayoutServerLoad } from './$types';
import { getAllVerifiedRows } from '$lib/baserow';
import { countryOptions } from '$lib/content/country';
import { getFAQPage, getIndexPage } from '$lib/sanity';

export const load = (async () => {
	const [faqPage, indexPage, rows] = await Promise.all([
		getFAQPage(),
		getIndexPage(),
		getAllVerifiedRows()
	]);

	const numRowsPerCountry = Object.fromEntries(
		Object.keys(countryOptions).map((country) => [
			country,
			rows?.results.filter((row) => row.country?.value === country).length
		])
	);

	return { faqPage, indexPage, numRowsPerCountry };
}) satisfies LayoutServerLoad;

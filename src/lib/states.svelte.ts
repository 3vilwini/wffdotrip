import { Country } from "$lib/content/country";
import { ContractType } from "$lib/content/jobDetails";
import { WorkerType } from "$lib/content/workerType";
import type { SortKey } from "$lib/sortRows";
export const enum Language {
	EN = 'EN',
	FR = 'FR',
	IT = 'IT',
	NL = 'NL'
}

export const siteState = $state({
	language: Language.EN,
	userEmail: '',
	formSubmitted: false,
	currFormSection: '',
	showFilterPanel: false,
	indexW: 0,
	sortKey: null as SortKey | null,
	sortDescending: false,
	theme: 'question',
	questionPicked: false
});

export const setLanguage = (language: Language) => {
	siteState.language = language;
	try {
		localStorage.setItem('language', language);
	} catch {}
};

export const themes = ['question', 'light', 'pink'];

export const showTheme = (theme: string) => {
	siteState.theme = theme;
	document.documentElement.classList.remove(...themes);
	document.documentElement.classList.add(theme);
};

export const setTheme = (theme: string) => {
	siteState.questionPicked = theme === 'question';
	showTheme(theme);
	try {
		localStorage.setItem('theme', theme);
	} catch {}
};

export const formState = $state({
	selectedCountry: undefined,
	selectedYear: undefined,
	selectedContractType: undefined,
	selectedWorkerType: undefined
} as {
	selectedCountry: Country | undefined;
	selectedYear: number | undefined;
	selectedContractType: ContractType | undefined;
	selectedWorkerType: WorkerType | undefined;
});

export const noFilters = () => ({
	country: [],
	workerType: [],
	employerType: [],
	contractType: [],
	compensationFrequency: []
});

export const filteredResultsState = $state({
	rows: null,
	filtersApplied: noFilters()
});

export const clearFilters = () => {
	filteredResultsState.rows = null;
	filteredResultsState.filtersApplied = noFilters();
};

export const yarndingsText = 'abfhXSeIPg';

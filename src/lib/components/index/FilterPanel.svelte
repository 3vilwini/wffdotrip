<script>
	import { fieldLabels, indexHeaderLabels, miscLabels } from '$lib/content/misc';
	import { countryOptions } from '$lib/content/country';
	import { contractTypeOptions } from '$lib/content/jobDetails';
	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { workerTypeOptions } from '$lib/content/workerType';
	import { employerTypeOptions } from '$lib/content/employerType';

	import { clearFilters, filteredResultsState, noFilters, siteState } from '$lib/states.svelte';
	import FormCheckbox from '../form/FormCheckbox.svelte';
	import { enhance } from '$app/forms';

	let isSubmitting = $state(false);
	let form;

	$effect(() => {
		if (!filteredResultsState.rows) form.reset();
	});
</script>

<div class=" w-full border-b bg-white p-6">
	<form
		bind:this={form}
		use:enhance={({ formData, cancel }) => {
			if ([...formData.keys()].length === 0) {
				cancel();
				clearFilters();
				siteState.showFilterPanel = false;
				return;
			}
			isSubmitting = true;
			return async ({ result }) => {
				isSubmitting = false;
				siteState.showFilterPanel = false;
				filteredResultsState.rows = result.data.response;
				filteredResultsState.filtersApplied = noFilters();
				formData.forEach((value, key) => {
					if (key.startsWith('country-')) {
						const country = key.split('-')[1];
						filteredResultsState.filtersApplied.country.push(country);
					} else if (key.startsWith('worker_type-')) {
						const workerTypeGroup = key.split('-')[1];
						filteredResultsState.filtersApplied.workerType.push(workerTypeGroup);
					} else if (key.startsWith('employer_type-')) {
						const employerTypeGroup = key.split('-')[1];
						filteredResultsState.filtersApplied.employerType.push(employerTypeGroup);
					} else if (key.startsWith('contract_type-')) {
						const contractType = key.split('-')[1];
						filteredResultsState.filtersApplied.contractType.push(contractType);
					} else if (key.startsWith('compensation_frequency-')) {
						const compensationFrequency = key.split('-')[1];
						filteredResultsState.filtersApplied.compensationFrequency.push(compensationFrequency);
					}
				});
			};
		}}
		method="POST"
		action="/"
		class=" font-mono text-xs"
	>
		<div class="flex flex-wrap justify-between gap-4">
			<div>
				<div class="mb-4 font-serif text-xl leading-none tracking-tight">
					{fieldLabels.country[siteState.language]}
				</div>
				<div class="flex flex-col gap-2">
					{#each Object.entries(countryOptions) as [key, value]}
						<FormCheckbox name={'country-' + key} label={value[siteState.language]}></FormCheckbox>
					{/each}
				</div>
			</div>
			<div>
				<div class="mb-4 font-sans text-[19px] leading-none">
					{indexHeaderLabels.worker[siteState.language]}
				</div>
				<div class="flex flex-col gap-2">
					{#each Object.entries(workerTypeOptions) as [key, value]}
						<FormCheckbox name={'worker_type-' + key} label={value.groupLabel[siteState.language]}
						></FormCheckbox>
					{/each}
				</div>
			</div>
			<div>
				<div class="mb-4 font-serif text-xl leading-none tracking-tight">
					{indexHeaderLabels.employer[siteState.language]}
				</div>
				<div class="flex flex-col gap-2">
					{#each Object.entries(employerTypeOptions) as [key, value]}
						<FormCheckbox name={'employer_type-' + key} label={value.groupLabel[siteState.language]}
						></FormCheckbox>
					{/each}
				</div>
			</div>
			<div>
				<div class="mb-4 font-sans text-[19px] leading-none">
					{indexHeaderLabels.contract[siteState.language]}
				</div>
				<div class="flex flex-col gap-2">
					{#each Object.entries(contractTypeOptions) as [key, value]}
						<FormCheckbox name={'contract_type-' + key} label={value[siteState.language]}
						></FormCheckbox>
					{/each}
				</div>
			</div>
			<div>
				<div class="mb-4 font-serif text-xl leading-none tracking-tight">
					{indexHeaderLabels.wage[siteState.language]}
				</div>
				<div class="flex flex-col gap-2">
					{#each Object.entries(compensationFrequencyOptions) as [key, value]}
						<FormCheckbox name={'compensation_frequency-' + key} label={value[siteState.language]}
						></FormCheckbox>
					{/each}
				</div>
			</div>
		</div>
		<div class="flex justify-center">
			<button
  type="submit"
  class="mt-6 cursor-pointer outline outline-dashed outline-black bg-black px-6 py-3 font-sans text-base text-white uppercase transition-colors disabled:opacity-50 hover:bg-white hover:text-black"
  disabled={isSubmitting}
>
  {miscLabels.search[siteState.language]}
</button>
		</div>
	</form>
</div>

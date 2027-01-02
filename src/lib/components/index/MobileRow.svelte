<script lang="ts">
	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { currency, countryIcons, countryOptions } from '$lib/content/country';
	import { getEmployerTypeLabel } from '$lib/content/employerType';
	import { getWorkerTypeLabel } from '$lib/content/workerType';
	import { contractTypeOptions, numEmployeesOptions } from '$lib/content/jobDetails';
	import { siteState } from '$lib/states.svelte';

	let { row, onclick } = $props();
</script>

<div {onclick} class="flex cursor-pointer items-center gap-x-4 border-b p-4 pt-3 [--text-2xl:24px] [--text-xs:10px] hover:bg-lightgrey">
	<div class="flex min-w-0 grow flex-col gap-0.25 wrap-break-word">
		{#if row.country}
			<div class="mb-1 flex shrink-0 items-center gap-x-2">
				<div class="font-yarndings text-2xl">
					{countryIcons[row.country.value]}
				</div>
				<div class="pt-1 font-mono text-xs">
					{row.city || countryOptions[row.country.value][siteState.language]}
				</div>
			</div>
		{/if}
		<div class="leading-none">
			{#if row.worker_type}
				<span class="mr-2 text-[17.25px] leading-tight tracking-[-0.01em]">
					{getWorkerTypeLabel(row.worker_type.value)}
				</span>
			{/if}
			{#if row.contract_type}
				<span class="font-mono text-xs">
					{contractTypeOptions[row.contract_type.value][siteState.language]}
				</span>
			{/if}
		</div>

		<div class="leading-none">
			{#if row.employer_name}
				<span class="font-serif text-lg leading-tight tracking-[-0.01em]">
					{row.employer_name}
				</span>
			{:else if row.employer_type}
				<span class="font-serif text-lg leading-tight tracking-[-0.01em]">
					{getEmployerTypeLabel(row.employer_type.value).split('(')[0]}
				</span>
			{/if}

			{#if row.num_employees}
				<span class="relative font-mono text-[9px] whitespace-nowrap">
					{numEmployeesOptions[row.num_employees.value]}
				</span>
			{/if}
		</div>
	</div>
	{#if row.compensation_amount && row.compensation_frequency && row.country}
		<div>
			<div
				class="flex w-min flex-col items-center border border-dashed px-2 py-1 font-mono text-xs whitespace-nowrap"
			>
				<div class="font-sans text-base">
					{row.compensation_amount}{currency[row.country.value]}
				</div>
				<div>
					{compensationFrequencyOptions[row.compensation_frequency.value][siteState.language]}
				</div>
			</div>
		</div>
	{/if}
</div>

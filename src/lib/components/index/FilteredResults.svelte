<script lang="ts">
	import { fieldLabels, miscLabels } from '$lib/content/misc';
	import { countryOptions } from '$lib/content/country';
	import { contractTypeOptions } from '$lib/content/jobDetails';
	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { workerTypeOptions } from '$lib/content/workerType';
	import { employerTypeOptions } from '$lib/content/employerType';
	import { clearFilters, filteredResultsState, siteState } from '$lib/states.svelte';
</script>

{#if filteredResultsState.rows}
	<div class="flex min-h-14 flex-col justify-center gap-4 border-b p-3">
		<div class="flex items-center gap-1 font-mono text-xs">
			{filteredResultsState.rows.results.length}
			{miscLabels.filteredResults[siteState.language]}
			<button
				onclick={clearFilters}
				aria-label={miscLabels.showAllRows[siteState.language]}
				class="-my-2 cursor-pointer p-2"
			>
				<svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
					<line x1="7.82841" y1="2.17155" x2="2.17155" y2="7.8284" stroke="currentColor" />
					<line x1="2.17155" y1="2.17159" x2="7.8284" y2="7.82845" stroke="currentColor" />
				</svg>
			</button>
		</div>
		<div class="w-full font-mono text-xs">
			{#each Object.entries(filteredResultsState.filtersApplied) as [key, value] (key)}
				{#if value.length > 0}
					<div>
						<span>{fieldLabels[key][siteState.language]}: </span>
						{#each value as filterValue, idx (idx)}
							<span>
								{#if key === 'country'}
									{countryOptions[filterValue][siteState.language]}
								{:else if key === 'workerType'}
									{workerTypeOptions[filterValue].groupLabel[siteState.language]}
								{:else if key === 'employerType'}
									{employerTypeOptions[filterValue].groupLabel[siteState.language]}
								{:else if key === 'contractType'}
									{contractTypeOptions[filterValue][siteState.language]}
								{:else if key === 'compensationFrequency'}
									{compensationFrequencyOptions[filterValue][siteState.language]}
								{/if}{#if idx < value.length - 1}{', '}{/if}
							</span>
						{/each}
					</div>
				{/if}
			{/each}
		</div>
	</div>
{/if}

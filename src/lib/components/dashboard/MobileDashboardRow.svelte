<script lang="ts">
	import CloseButton from '../CloseButton.svelte';
	import { enhance } from '$app/forms';

	import { siteState } from '$lib/states.svelte';

	import { compensationFrequencyOptions } from '$lib/content/compensation';
	import { contractTypeOptions } from '$lib/content/jobDetails';
	import { currency, countryOptions, countryIcons } from '$lib/content/country';
	import { getWorkerTypeLabel } from '$lib/content/workerType';
	import { projectTypeOptions } from '$lib/content/projectType';

	import EditRowModal from './EditRowModal.svelte';
	import { afterNavigate, goto, invalidateAll } from '$app/navigation';
	import MobileDashboardSelectedRow from './MobileDashboardSelectedRow.svelte';
	import { miscLabels } from '$lib/content/misc';
	let { row, formPage } = $props();
	let showEditModal = $state(false);
	let showDeleteModal = $state(false);
	let showExpandedEntry = $state(false);

	afterNavigate(() => {
		showEditModal = false;
		showDeleteModal = false;
		invalidateAll();
	});

</script>

{#if showEditModal}
	<div class="fixed top-0 left-0 z-20 flex h-dvh w-dvw justify-center pt-15.75">
		<div
			class="relative max-w-2xl overflow-auto border border-black bg-white px-4 pb-12 font-mono text-xs leading-normal"
		>
			<EditRowModal bind:showEditModal {row} {formPage}></EditRowModal>
			<div class="absolute top-4 right-4">
				<CloseButton onclick={() => (showEditModal = false)}></CloseButton>
			</div>
		</div>
	</div>
{/if}

{#if showDeleteModal}
	<div class="fixed top-0 left-0 z-20 flex h-dvh w-dvw items-center justify-center py-12 pb-24">
		<div>
			<div
				class="relative flex max-w-2xl flex-col justify-center gap-4 overflow-auto border border-black bg-white px-12 py-12 font-mono text-xs leading-normal"
			>
				{miscLabels.confirmDelete[siteState.language]}
				<form
					use:enhance={({ formElement, formData, action, cancel, submitter }) => {
						return async ({ result, update }) => {
							if (result.type === 'success') {
								goto('/dashboard');
							} else {
								goto('/error');
							}
						};
					}}
					method="POST"
					action="/dashboard?/delete"
					class="flex items-center justify-center gap-3"
				>
					<input maxlength="250" hidden name="row_id" value={row.id ? row.id : ''} />

					<button
						class="cursor-pointer bg-black px-4 py-2 text-center font-sans text-base text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
					>
						{miscLabels.delete[siteState.language]}
					</button>
					<div
						onclick={() => {
							showDeleteModal = false;
						}}
						class="cursor-pointer bg-black px-4 py-2 text-center font-sans text-base text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
					>
						{miscLabels.cancel[siteState.language]}
					</div>
				</form>
				<div class="absolute top-4 right-4">
					<CloseButton onclick={() => (showDeleteModal = false)}></CloseButton>
				</div>
			</div>
		</div>
	</div>
{/if}

<div
	onclick={() => (showExpandedEntry = !showExpandedEntry)}
	class="flex w-full justify-between gap-4 border-b p-3 pt-2 font-mono text-xs leading-normal"
>
	<div class="align-center flex grow flex-col gap-1">
		<div class="flex items-center gap-4 pb-3">
			{#if row.country}
				<div class="flex basis-1/2 items-center gap-2">
					<div class="flex w-6 justify-center text-center font-yarndings text-2xl leading-7.5">
						{countryIcons[row.country.value]}
					</div>
					<div>
						{#if row.city}
							{row.city},
						{/if}
						{countryOptions[row.country.value][siteState.language]}
					</div>
				</div>
			{/if}
			<div class="flex basis-1/2 justify-between">
				<div>
					{miscLabels[row.verified ? 'statusValidated' : 'statusPending'][siteState.language]}
				</div>
				{#if row.year}
					<div>
						{row.year}
					</div>
				{/if}
			</div>
		</div>

		<div class="flex items-baseline gap-2">
			{#if row.worker_type}
				<div class=" font-sans text-[17.25px]">
					{getWorkerTypeLabel(row.worker_type.value)}
				</div>
			{/if}
			{#if row.job_title}
				<div class="">
					{row.job_title}
				</div>
			{/if}
			{#if row.project_type}
				<div class="pt-2.75">
					{#if projectTypeOptions[row.project_type?.value]}
						{projectTypeOptions[row.project_type.value][siteState.language]}
					{/if}
				</div>
			{/if}
		</div>
		<div class="flex items-baseline gap-2">
			{#if row.employer_name}
				<div class=" font-serif text-lg leading-[1] tracking-tight">
					{row.employer_name}
				</div>
			{/if}

			{#if row.contract_type}
				<div class="">{contractTypeOptions[row.contract_type.value][siteState.language]}</div>
			{/if}
		</div>
	</div>
	{#if row.compensation_amount && row.compensation_frequency && row.country}
		<div class="mt-1 flex items-start">
			<div
				class=" flex flex-col items-center justify-center border border-dashed px-3 py-1 text-[9px] whitespace-nowrap uppercase"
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

<div
	class="fixed -bottom-px left-0 w-full bg-lightgrey transition-[visibility] {showExpandedEntry
		? ''
		: 'invisible'}"
>
	<div
		class="z-30 {showExpandedEntry
			? 'h-[calc(100dvh-62px)]'
			: 'h-0'} w-full overflow-auto border-t bg-lightgrey transition-[height]"
	>
		<div class="flex justify-between p-3">
			<div class="flex gap-3">
				<div class="border border-dashed border-black">
					<div
						onclick={() => (showEditModal = true)}
						class="cursor-pointer bg-black p-3 px-3 py-2 text-white"
					>
						{miscLabels.edit[siteState.language]}
					</div>
				</div>
				<div class="border border-dashed border-black">
					<div
						onclick={() => (showDeleteModal = true)}
						class="cursor-pointer bg-black p-3 px-3 py-2 text-white"
					>
						{miscLabels.delete[siteState.language]}
					</div>
				</div>
			</div>
			<div class="border border-dashed border-black">
				<div
					onclick={() => (showExpandedEntry = false)}
					class="cursor-pointer bg-black p-3 px-3 py-2 text-white"
				>
					{miscLabels.backToAllEntries[siteState.language]}
				</div>
			</div>
		</div>
		<MobileDashboardSelectedRow {row}></MobileDashboardSelectedRow>
	</div>
</div>

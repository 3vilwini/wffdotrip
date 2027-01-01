<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';

	import { SignedIn } from 'svelte-clerk';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	import AddlSection from './AddlSection.svelte';
	import ArtistSection from './ArtistSection.svelte';
	import SentimentSection from './SentimentSection.svelte';
	import CompensationSection from './CompensationSection.svelte';
	import JobSection from './JobSection.svelte';
	import TermsSection from './TermsSection.svelte';
	import EmployerSection from './EmployerSection.svelte';
	import WhereWhenSection from './WhereWhenSection.svelte';

	let { formPage, disclaimerIsChecked } = $props();
	let isSubmitting = $state(false);
</script>

<div class="px-4 pb-12 font-mono text-xs leading-normal {isSubmitting ? 'opacity-20' : ''}">
	<div class="flex flex-col gap-4 pt-8 pb-4 lg:pt-12">
		<h1 class="text-center font-sans text-3xl">{formPage.formTitle[siteState.language]}</h1>
		<SignedIn>
			<div class="text-center {disclaimerIsChecked ? 'invisible' : ''}">
				<span class="lg:hidden">{miscLabels.tickBoxAbove[siteState.language]}</span>
				<span class="max-lg:hidden">{miscLabels.tickBoxOnLeft[siteState.language]}</span>
			</div>
		</SignedIn>
	</div>
	<form
		id="submission-form"
		use:enhance={({ formElement, formData, action, cancel, submitter }) => {
			isSubmitting = true;
			return async ({ result, update }) => {
				isSubmitting = false;
				if (result.type === 'success') {
					siteState.formSubmitted = true;
					goto(resolve('/dashboard'));
				} else {
					goto(resolve('/error'));
				}
				// update();
			};
		}}
		method="POST"
		action="/form"
	>
		<div class="flex flex-col">
			<div class={disclaimerIsChecked ? '' : 'pointer-events-none cursor-not-allowed opacity-30'}>
				<WhereWhenSection {formPage}></WhereWhenSection>
				<EmployerSection {formPage}></EmployerSection>
				<TermsSection {formPage}></TermsSection>
				<JobSection {formPage}></JobSection>
				<CompensationSection {formPage}></CompensationSection>
				<SentimentSection {formPage}></SentimentSection>

				{#if formPage.showArtistQuestions}
					<ArtistSection {formPage}></ArtistSection>
				{/if}
				<AddlSection {formPage}></AddlSection>

				<div class="flex items-center justify-center pt-8">
				<button
  class="cursor-pointer outline outline-dashed outline-black bg-black px-4 py-2 font-sans text-xl text-white uppercase transition-colors hover:bg-white hover:text-black"
>
  {isSubmitting ? 'Submitting Form...' : 'Submit'}
</button>
				</div>
			</div>
		</div>
	</form>
</div>

<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import BlockContent from '../blockContent/BlockContent.svelte';
	import FormCheckbox from './FormCheckbox.svelte';

	let { formPage, disclaimerIsChecked = $bindable(false) } = $props();
</script>

<div class="pt-4 font-mono text-xs leading-normal">
	<div
		class="grid {disclaimerIsChecked
			? 'grid-rows-[0fr]'
			: 'grid-rows-[1fr]'} transition-[grid-template-rows]"
	>
		<div class="overflow-hidden">
			<div class="flex flex-col gap-4 pb-4 lg:pb-0">
				<BlockContent value={formPage.formIntro[siteState.language]}></BlockContent>
			</div>
		</div>
	</div>
	<!-- Stays in view when the text is longer than the screen -->
	<div class="bg-white lg:sticky lg:-bottom-6 lg:py-4">
		<FormCheckbox
			bind:checked={disclaimerIsChecked}
			required
			form="submission-form"
			name="disclaimer"
			class="-mt-0.5 font-sans text-base leading-tight"
			label={formPage.disclaimer[siteState.language]}
		></FormCheckbox>
	</div>
</div>

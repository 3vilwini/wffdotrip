<script lang="ts">
	import { sectionIcons } from '$lib/content/formSections';
	import { siteState } from '$lib/states.svelte';
	import BlockContent from '../blockContent/BlockContent.svelte';

	let { formPage } = $props();
	let helpText = $derived(formPage[`${siteState.currFormSection}HelpText`]);
	let helpTextSpecificLanguage = $derived(helpText ? helpText[siteState.language] : '');
</script>

<div class="max-w-xs pt-13 font-mono text-xs">
	{#if helpTextSpecificLanguage}
		<div class="mb-4 font-yarndings text-3xl leading-none">
			{sectionIcons[siteState.currFormSection]}
		</div>
	{/if}
	<BlockContent value={helpTextSpecificLanguage}></BlockContent>
</div>

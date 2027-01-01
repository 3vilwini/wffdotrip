<script lang="ts">
	import BlockContent from '$lib/components/blockContent/BlockContent.svelte';
	import { siteState } from '$lib/states.svelte';
	let { data } = $props();
</script>

<div class="p-3 pt-6 sm:p-6 lg:pl-10">
	<h1 class="mb-8 font-serif text-4xl tracking-tight">
		{data.faqPage.privacyPolicyHeader[siteState.language]}
	</h1>
	<div class="grid gap-x-8 gap-y-4 md:grid-cols-2">
		<div>
			<BlockContent value={data.faqPage.privacyPolicyCol2[siteState.language]}></BlockContent>
		</div>
		<div>
			<BlockContent value={data.faqPage.privacyPolicyCol3[siteState.language]}></BlockContent>
		</div>
	</div>
</div>

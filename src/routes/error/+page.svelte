<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '$lib/assets/logo.png';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	const bugReportUrl = 'https://framaforms.org/workforfreerip-bug-report-1778160852';
</script>

<div class="flex flex-col sm:gap-12">
	<div class="hidden items-start justify-between p-6 pt-4 sm:flex">
		<a href={resolve('/')} class="cursor-pointer">
			<img src={logo} alt="workforfree.rip" class="dark:invert w-60" />
		</a>
	</div>

	<div class="sticky top-0 bg-white sm:hidden">
		<MobileIndexHeader></MobileIndexHeader>
	</div>

	<div class="p-3 sm:p-8">
		<div class="flex flex-col justify-between gap-4 sm:flex-row sm:border sm:border-dashed sm:p-4">
			<div class="flex flex-col gap-4">
				<h1 class="text-2xl">{miscLabels.formErrorTitle[siteState.language]}</h1>
				<div class="flex flex-col gap-1 font-mono text-xs leading-normal">
					<p>{miscLabels.formErrorRetry[siteState.language]}</p>
					<p>
						{miscLabels.formErrorReport[siteState.language]}
						<a href={bugReportUrl} target="_blank" rel="noopener noreferrer" class="underline"
							>{miscLabels.formErrorReportLink[siteState.language]}</a
						>.
					</p>
				</div>
			</div>
			<div class="flex items-center gap-3">
				<a
					href={resolve('/form')}
					class="flex items-center justify-center bg-black px-4 py-2 whitespace-nowrap text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
					>{miscLabels.backToForm[siteState.language]}</a
				>
			</div>
		</div>
	</div>
</div>

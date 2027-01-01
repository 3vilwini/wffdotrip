<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	let { data, children } = $props();
</script>

<div class="flex w-full">
	<div class="z-10 hidden bg-white lg:block">
		<IndexSidebar indexPage={data.indexPage} numRowsPerCountry={data.numRowsPerCountry}
		></IndexSidebar>
	</div>

	<div class="w-0 grow font-mono text-xs lg:pr-14">
		<a href="/" class="flex p-3 sm:p-6 sm:pt-4 lg:hidden">
			<img src={logo} class="w-60" />
		</a>
		{@render children()}
	</div>

	<div class="hidden lg:block">
		<CurrentResidentBanner></CurrentResidentBanner>
	</div>
</div>

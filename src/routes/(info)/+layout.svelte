<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import CurrentResidentBanner from '$lib/components/index/CurrentResidentBanner.svelte';
	import MobileIndexHeader from '$lib/components/index/MobileIndexHeader.svelte';
	import IndexSidebar from '$lib/components/index/IndexSidebar.svelte';
	let { data, children } = $props();
</script>

<div class="flex w-full">
	<div class="z-10 hidden bg-white lg:block [&_button]:-translate-x-[38.5px]">
		<IndexSidebar indexPage={data.indexPage} numRowsPerCountry={data.numRowsPerCountry}
		></IndexSidebar>
	</div>

	<div class="w-0 grow font-mono text-xs lg:pr-14">
		<div class="sticky top-0 z-10 bg-white font-sans sm:hidden">
			<MobileIndexHeader></MobileIndexHeader>
		</div>
		<a href="/" class="hidden p-6 pt-4 sm:flex lg:hidden">
			<img src={logo} class="w-60" />
		</a>
		{@render children()}
	</div>

	<div class="hidden lg:block">
		<CurrentResidentBanner></CurrentResidentBanner>
	</div>
</div>

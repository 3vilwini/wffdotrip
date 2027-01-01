<script lang="ts">
	import { siteState } from '$lib/states.svelte';
	import logo from '$lib/assets/logo.png';
	import logo2 from '$lib/assets/logo2.png';
	import MobileLanguageSelector from './MobileLanguageSelector.svelte';
	import MobileLanguageMenu from './MobileLanguageMenu.svelte';
	import MobileNavSelector from './MobileNavSelector.svelte';
	import MobileNavMenu from './MobileNavMenu.svelte';
	import { navMenuItems } from '$lib/content/misc';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	let { logoCollapse = null } = $props();
	let logoScale = $derived(1 - 0.29 * (logoCollapse ?? 1));

	let showMobileLanguageMenu = $state(false);
	let showMobileNavMenu = $state(false);

	const toggleLanguageMenu = () => {
		showMobileLanguageMenu = !showMobileLanguageMenu;
		showMobileNavMenu = false;
	};

	const toggleNavMenu = () => {
		showMobileLanguageMenu = false;
		showMobileNavMenu = !showMobileNavMenu;
	};
</script>

<div class="overflow-clip border-b {logoCollapse === null ? 'h-16' : 'h-32'}">
	<div class="sticky top-0 flex items-center justify-between p-3">
		<a href={resolve('/')} class="relative">
			<img
				src={logo2}
				class="w-38 origin-top-left"
				style:scale={logoScale / 0.71}
				style:opacity={logoCollapse ?? 1}
			/>
			{#if logoCollapse !== null && logoCollapse < 1}
				<img
					src={logo}
					class="absolute top-0 left-0 w-60 max-w-none origin-top-left"
					style:scale={logoScale}
					style:clip-path="inset(0 0 {logoCollapse * 40}% 0)"
				/>
			{/if}
		</a>
		<div
			class="font-mono text-xs leading-[1.4] {page.url.pathname === '/cost'
				? 'hidden sm:flex'
				: 'hidden'}"
		>
			{navMenuItems.cost[siteState.language]}
		</div>
		<div class="flex items-center justify-end gap-4 sm:w-38 sm:opacity-0 sm:pointer-events-none">
			<div onclick={toggleLanguageMenu}>
				<MobileLanguageSelector bind:showMobileLanguageMenu></MobileLanguageSelector>
			</div>

			<div onclick={toggleNavMenu}>
				<MobileNavSelector bind:showMobileNavMenu></MobileNavSelector>
			</div>
		</div>
	</div>
</div>

<div
	class="grid {showMobileLanguageMenu
		? 'grid-rows-[1fr]'
		: 'grid-rows-[0fr]'} absolute w-full transition-[grid-template-rows]"
>
	<div onclick={() => (showMobileLanguageMenu = !showMobileLanguageMenu)} class="overflow-hidden">
		<MobileLanguageMenu></MobileLanguageMenu>
	</div>
</div>

<div
	class="grid {showMobileNavMenu
		? 'grid-rows-[1fr]'
		: 'grid-rows-[0fr]'} absolute w-full transition-[grid-template-rows]"
>
	<div onclick={() => (showMobileNavMenu = !showMobileNavMenu)} class="overflow-hidden">
		<MobileNavMenu></MobileNavMenu>
	</div>
</div>

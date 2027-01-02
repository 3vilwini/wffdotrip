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
	import { fly } from 'svelte/transition';

	let { logoCollapse = null } = $props();
	let isTagShown = $derived(logoCollapse === null || logoCollapse === 1);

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

<div
	class="overflow-clip border-b {logoCollapse === null ? 'h-16' : 'h-26'} {isTagShown
		? ''
		: 'border-transparent'}"
>
	<div class="sticky top-[calc(-1*var(--question-length,0px))] flex h-16 items-center justify-between px-3">
		<a href={resolve('/')} class="relative">
			<img src={logo2} class="w-44 max-sm:[clip-path:inset(0_30%_0_0)] sm:w-38" />
			<div class="absolute inset-y-0 left-[70%] w-16 overflow-clip sm:hidden">
				{#if isTagShown}
					<img
						transition:fly={{ x: -64, duration: 250, opacity: 1 }}
						src={logo}
						class="absolute -top-15 -left-43.75 w-59 max-w-none [clip-path:inset(69%_0_0_78%)]"
					/>
				{/if}
			</div>
			{#if logoCollapse !== null}
				<img
					src={logo}
					class="absolute -top-2.75 left-0 w-59 max-w-none"
					style:clip-path="inset(60% 0 0 0)"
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

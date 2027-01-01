<script lang="ts">
	import { Country, countryIcons, countryOptions, countryShortCode } from '$lib/content/country';
	import { siteState } from '$lib/states.svelte';

	let { countries, onclick } = $props();

	const order = [Country.FRANCE, Country.ITALY, Country.UK, Country.NETHERLANDS];
</script>

<div class="grid grid-cols-4 divide-x border-b">
	{#each order as country}
		<button
			onclick={() => onclick(country)}
			aria-label={countryOptions[country][siteState.language]}
			aria-pressed={countries[country]}
			class="flex h-12 cursor-pointer items-center justify-center gap-2 text-[17.25px] even:font-serif even:text-lg {countries[
				country
			]
				? 'bg-black text-white'
				: ''}"
		>
			<span class="font-yarndings text-2xl leading-none">{countryIcons[country]}</span>
			{countryShortCode[country]}
		</button>
	{/each}
</div>

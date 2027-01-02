<script lang="ts">
	import { setLanguage, Language } from '$lib/states.svelte';
	import { languageOptions } from '$lib/content/country';
</script>

<div class="w-full">
	{#each Object.entries(languageOptions) as [key, value] (key)}
		<div
			onclick={() => setLanguage(key as Language)}
			class="cursor-pointer border-b border-white border-dashed bg-black px-4 py-2.5 flex justify-center items-center text-lg leading-7 text-white even:font-serif even:text-[20.5px]"
		>
			{value}
		</div>
	{/each}
</div>

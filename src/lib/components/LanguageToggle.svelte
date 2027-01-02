<script lang="ts">
	import LanguageToggleButton from './LanguageToggleButton.svelte';
	import { Language } from '$lib/states.svelte';
</script>

<div class="flex gap-2 font-mono lg:gap-8 text-xs">
	<LanguageToggleButton language={Language.EN}>EN</LanguageToggleButton>
	<LanguageToggleButton language={Language.FR}>FR</LanguageToggleButton>
	<LanguageToggleButton language={Language.IT}>IT</LanguageToggleButton>
	<LanguageToggleButton language={Language.NL}>NL</LanguageToggleButton>
</div>

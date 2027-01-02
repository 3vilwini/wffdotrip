<script lang="ts">
	import './layout.css';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import { ClerkProvider } from 'svelte-clerk';
	import { clerkLabels } from '$lib/content/clerk';
	import { showTheme, siteState, type Language } from '$lib/states.svelte';
	import { languageOptions } from '$lib/content/country';
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	let { data, children } = $props();
	let defaultTitle = 'Mobile Agencies — Pedagogies';
	let defaultDek =
		'A collective platform reimagining architectural vocabularies through decolonial, feminist, and ecological pedagogies.';
	let url = 'https://www.mobileagenciespedagogies.com';
	let domain = 'mobileagenciespedagogies.com';

	let questionShown = $derived(
		data.resident?.question?.EN &&
			(page.url.pathname === '/' ||
				(page.url.pathname !== '/residency' && siteState.questionPicked))
	);

	const leaveQuestion = () => {
		if (!questionShown || siteState.theme !== 'question') return;
		if (page.url.pathname === '/' && window.matchMedia('(width < 40rem)').matches)
			siteState.questionPicked = false;
		else showTheme('pink');
	};

	onMount(() => {
		try {
			const saved = localStorage.getItem('language');
			if (saved && saved in languageOptions) siteState.language = saved as Language;
		} catch {}
	});

	$effect(() => {
		document.documentElement.lang = siteState.language.toLowerCase();
	});
</script>

<svelte:head>
	<link rel="icon" href={data?.siteMetadata?.favicon?.url ? data.siteMetadata.favicon.url : ''} />
	<title>{data?.siteMetadata?.siteTitle ? data.siteMetadata.siteTitle : defaultTitle}</title>
	<meta
		name="description"
		content={data?.siteMetadata?.siteDescription ? data.siteMetadata.siteDescription : defaultDek}
	/>
	<meta name="keywords" content={data?.siteMetadata?.keyWords ? data.siteMetadata.keyWords : ''} />

	<!-- Facebook Meta Tags -->
	<meta property="og:url" content={url} />
	<meta property="og:type" content="website" />
	<meta
		property="og:title"
		content={data.siteMetadata.siteTitle ? data.siteMetadata.siteTitle : defaultTitle}
	/>
	<meta
		property="og:description"
		content={data.siteMetadata.siteDescription ? data.siteMetadata.siteDescription : defaultDek}
	/>
	<meta
		property="og:image"
		content={data.siteMetadata.siteImgURL ? data.siteMetadata.siteImgURL : ''}
	/>

	<!-- Twitter Meta Tags -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta property="twitter:domain" content={domain} />
	<meta property="twitter:url" content={url} />
	<meta
		name="twitter:title"
		content={data.siteMetadata.siteTitle ? data.siteMetadata.siteTitle : defaultTitle}
	/>
	<meta
		name="twitter:description"
		content={data.siteMetadata.siteDescription ? data.siteMetadata.siteDescription : defaultDek}
	/>
	<meta
		name="twitter:image"
		content={data.siteMetadata.siteImgURL ? data.siteMetadata.siteImgURL : ''}
	/>
</svelte:head>

<div class={page.url.pathname === '/residency' ? 'pink min-h-dvh bg-white' : ''}>
	<ClerkProvider localization={clerkLabels[siteState.language]}>
		<div onclickcapture={leaveQuestion} class="pb-16 sm:pb-13.75">
			{@render children()}
		</div>
	</ClerkProvider>

	{#if questionShown}
		<div
			class="pointer-events-none fixed inset-x-3 top-92 z-3 hidden text-center {page.url
				.pathname === '/'
				? 'sm:in-[.question]:block'
				: 'in-[.question]:block'} sm:top-32 sm:z-10 sm:right-6 sm:left-20 lg:right-20"
		>
			<p
				lang="en"
				class="text-[14vw] leading-[0.9] font-bold tracking-tighter text-balance text-purple sm:text-[11vw] lg:text-[7.8vw]"
			>
				{data.resident.question.EN}
			</p>
		</div>
	{/if}

	<SiteFooter></SiteFooter>
</div>

<script lang="ts">
	import { SignIn } from 'svelte-clerk';
	import { page } from '$app/state';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	let linkFailed = $derived(
		['expired', 'failed'].includes(page.url.searchParams.get('__clerk_status') ?? '')
	);
</script>

<div>
	<SignIn
		fallbackRedirectUrl="/dashboard"
		oauthFlow="redirect"
		routing="path"
		path="/dashboard"
		signUpFallbackRedirectUrl="/dashboard"
		signUpForceRedirectUrl="/dashboard"
		withSignUp={true}
		appearance={{
			elements: {
				main: linkFailed ? '!hidden' : '!flex-shrink !max-w-sm !w-full !font-mono',
				rootBox: '!flex-shrink !w-full !flex-grow !flex !justify-center',
				cardBox: '!shadow-none !rounded-none',
				card: '!bg-transparent !rounded-none !p-2 !pr-4',
				form: '!gap-4 !text-xs !font-normal',
				formFieldLabel: '!hidden',
				formFieldInput: '!text-xs !rounded-none',
				formButtonPrimary:
					'!self-end !text-white !rounded-none !bg-transparent ![appearence:none]  !text-xs  !border-none !shadow-none !rounded-none !w-min !p-0 hover:underline',
				footer: '!hidden',
				header: '!font-mono !text-xs',
				headerTitle: '!text-xs !font-normal !text-black',
				headerSubtitle: linkFailed ? '!hidden' : '!text-xs !mt-4 !text-black',
				verificationLinkStatusIconBox: '!hidden',
				verificationLinkStatusText: '!hidden',
				formHeader: '!text-xs',
				formHeaderSubtitle: '!text-xs !mt-4 !text-black',
				identityPreview: '!border !p-2 !mt-4 !text-xs !text-black',
				identityPreviewText: '!text-xs !text-black',
				identityPreviewEditButton: '!text-black',
				formResendCodeLink: '!text-xs !mt-2 !text-black'
			}
		}}
	/>

	{#if linkFailed}
		<div class="mt-4 text-center">
			<a
				href="/dashboard"
				data-sveltekit-reload
				class="font-mono text-xs hover:underline"
				>{miscLabels.tryAgain[siteState.language]} &rightarrow;&#xFE0E;</a
			>
		</div>
	{/if}
</div>

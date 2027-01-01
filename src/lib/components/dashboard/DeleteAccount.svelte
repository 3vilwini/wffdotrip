<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { useClerkContext } from 'svelte-clerk';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	const clerkContext = useClerkContext();
	let popup: HTMLDialogElement;
	let isDeleting = $state(false);

	const leave = async () => {
		try {
			await clerkContext.clerk?.signOut();
		} catch (error) {
			console.error(error);
		}
		window.location.href = resolve('/');
	};
</script>

<button
	onclick={() => popup.showModal()}
	class="cursor-pointer font-mono text-xs whitespace-nowrap hover:underline"
	>{miscLabels.deleteAccount[siteState.language]}</button
>

<dialog
	bind:this={popup}
	aria-label={miscLabels.deleteAccount[siteState.language]}
	class="m-auto w-[calc(100%-1.5rem)] max-w-md border border-black bg-white px-4 py-8 text-center font-mono text-xs leading-normal text-black sm:px-12"
>
	<form
		use:enhance={() => {
			isDeleting = true;
			return async ({ result }) => {
				if (result.type === 'success') await leave();
				else goto(resolve('/error'));
			};
		}}
		method="POST"
		action="/dashboard?/deleteAccount"
		class="flex flex-col gap-4"
	>
		<div>{miscLabels.confirmDeleteAccount[siteState.language]}</div>
		<div>{miscLabels.deleteAccountKeepsEntries[siteState.language]}</div>
		<div class="mt-2 flex items-center justify-center gap-4">
			<button
				disabled={isDeleting}
				class="cursor-pointer bg-black px-4 py-2 text-center font-sans text-base text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
				>{miscLabels.delete[siteState.language]}</button
			>
			<button
				type="button"
				autofocus
				disabled={isDeleting}
				onclick={() => popup.close()}
				class="cursor-pointer bg-black px-4 py-2 text-center font-sans text-base text-white uppercase outline outline-black transition-colors outline-dashed hover:bg-white hover:text-black"
				>{miscLabels.cancel[siteState.language]}</button
			>
		</div>
	</form>
</dialog>

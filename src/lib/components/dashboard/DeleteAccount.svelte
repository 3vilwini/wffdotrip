<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { useClerkContext } from 'svelte-clerk';
	import { miscLabels } from '$lib/content/misc';
	import { siteState } from '$lib/states.svelte';

	const clerkContext = useClerkContext();
	let confirming = $state(false);
	let isDeleting = $state(false);

	// The first click asks, the second deletes. A double-click only counts as the first
	const onDeleteClick = (e: MouseEvent) => {
		if (confirming && e.detail < 2) return;
		e.preventDefault();
		confirming = true;
	};

	// The account no longer exists, so clear its session and reload the site as a visitor
	const leave = async () => {
		try {
			await clerkContext.clerk?.signOut();
		} catch (error) {
			console.error(error);
		}
		window.location.href = resolve('/');
	};
</script>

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
	onmouseleave={() => (confirming = false)}
	onfocusout={() => (confirming = false)}
	class="relative font-mono text-xs"
>
	<button
		onclick={onDeleteClick}
		disabled={isDeleting}
		class="cursor-pointer whitespace-nowrap hover:underline"
		>{miscLabels.deleteAccount[siteState.language]}</button
	>
	<div role="status" class="absolute top-full left-0 z-10 w-60 pt-2 sm:right-0 sm:left-auto">
		{#if confirming}
			<div class="flex flex-col gap-2 border border-dashed bg-white p-3">
				<div>{miscLabels.deleteAccountKeepsEntries[siteState.language]}</div>
				<div>{miscLabels.clickAgainToDelete[siteState.language]}</div>
			</div>
		{/if}
	</div>
</form>

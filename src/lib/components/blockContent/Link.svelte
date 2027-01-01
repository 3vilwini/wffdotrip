<script lang="ts">
	let { portableText } = $props();

	let isExternal = $derived(/^https?:/.test(portableText.value.href));
</script>

<a
	href={portableText.value.href}
	target={isExternal ? '_blank' : undefined}
	rel={isExternal ? 'noopener noreferrer' : undefined}
	class=" cursor-pointer underline hover:no-underline"
>
	{portableText.plainTextContent}
</a>

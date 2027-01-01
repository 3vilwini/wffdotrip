<script>
	let { name, label, required = false, form = undefined, class: className = 'pt-0.5', checked = $bindable(false) } = $props();
</script>

<label class="flex gap-4 text-xs leading-normal">
	<input bind:checked={checked} {name} {form} type="checkbox" {required} />
	<span class={className}>
		{label}
	</span>
</label>

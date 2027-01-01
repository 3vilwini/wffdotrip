<script>
	let { name, placeholder, type = 'text', class: className = '', required=false, value="", maxlength = 99 } = $props();
</script>

<input {maxlength} class="border-0 border-b text-xs {className}" {name} {placeholder} {type} {required} {value} />

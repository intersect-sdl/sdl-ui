<script lang="ts">
	import Button from './button.svelte';
	import type { ButtonVariant, ButtonSize } from './button.svelte';

	interface Props {
		variant?: ButtonVariant;
		size?: ButtonSize;
		disabled?: boolean;
		href?: string;
		label?: string;
	}

	let {
		variant = 'default',
		size = 'default',
		disabled = false,
		href = undefined,
		label = 'Button',
	}: Props = $props();
</script>

<Button {variant} {size} {disabled} {href}>
	{label}
</Button>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type ButtonProps = Omit<HTMLButtonAttributes, 'children'> & {
		label?: string;
		children: Snippet<[]>;
	};

	let { children, ...rest }: ButtonProps = $props();
</script>

<button
	{...rest}
	class="flex h-[42px] w-full items-center justify-center rounded-sm bg-[#ffc82d] px-4 text-[15px] text-[#6d6d6d] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition hover:brightness-95 active:brightness-90"
>
	{@render children()}
</button>

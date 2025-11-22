<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	type CheckboxProps = Omit<
		HTMLInputAttributes,
		'type' | 'value' | 'checked' | 'disabled' | 'children'
	> & {
		label?: string;
		checked?: boolean;
		disabled?: boolean;
	};

	let {
		label = 'All pages',
		checked = $bindable(false),
		disabled = $bindable(false),
		...rest
	}: CheckboxProps = $props();
</script>

<label
	class="flex w-full items-center justify-between gap-3 text-[14px] font-normal text-[#6f6f6f] leading-[1.1]"
	class:cursor-pointer={!disabled}
	class:cursor-not-allowed={disabled}
	class:opacity-70={disabled}
>
	<span>{label}</span>
	<input class="sr-only" type="checkbox" bind:checked {disabled} {...rest} />

	<span
		aria-hidden="true"
		class={`grid h-[22px] w-[22px] place-items-center rounded-sm border ${
			checked
				? 'border-[#1f6de3] bg-[#1f6de3] shadow-[0_0_0_1px_rgba(0,0,0,0.06)]'
				: 'border-[#d8d8d8] bg-white'
		}`}
	>
		{#if checked}
			<svg
				viewBox="0 0 12 10"
				fill="none"
				class={`h-3 w-3 ${disabled ? 'text-[#d5d5d5]' : 'text-white'}`}
				stroke="currentColor"
				stroke-width="2.4"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M1 5.2 4.3 8.5 11 1.5" />
			</svg>
		{/if}
	</span>
</label>

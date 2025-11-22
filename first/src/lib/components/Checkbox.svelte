<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	type VisualState =
		| 'auto'
		| 'unchecked'
		| 'unchecked-muted'
		| 'checked-light'
		| 'checked'
		| 'checked-strong'
		| 'checked-pressed'
		| 'focus-ring'
		| 'disabled-unchecked'
		| 'disabled-checked';

	type CheckboxProps = Omit<
		HTMLInputAttributes,
		'type' | 'value' | 'checked' | 'disabled' | 'children'
	> & {
		label?: string;
		checked?: boolean;
		disabled?: boolean;
		state?: VisualState;
	};

	const styleMap: Record<
		Exclude<VisualState, 'auto'>,
		{ box: string; showCheck: boolean; check: string }
	> = {
		unchecked: {
			box: 'border-[#d8d8d8] bg-white',
			showCheck: false,
			check: 'text-white'
		},
		'unchecked-muted': {
			box: 'border-[#d8d8d8] bg-white shadow-[0_0_0_3px_#e4e7ee]',
			showCheck: true,
			check: 'text-[#b7b7b7]'
		},
		'checked-light': {
			box: 'border-[#6ea2f8] bg-[#6ea2f8]',
			showCheck: true,
			check: 'text-white'
		},
		checked: {
			box: 'border-[#3f7df2] bg-[#3f7df2]',
			showCheck: true,
			check: 'text-white'
		},
		'checked-strong': {
			box: 'border-[#2c6de7] bg-[#2c6de7]',
			showCheck: true,
			check: 'text-white'
		},
		'checked-pressed': {
			box: 'border-[#1f60d8] bg-[#1f60d8]',
			showCheck: true,
			check: 'text-white'
		},
		'focus-ring': {
			box: 'border-[#2c6de7] bg-[#2c6de7] shadow-[0_0_0_3px_rgba(79,126,242,0.24)]',
			showCheck: true,
			check: 'text-white'
		},
		'disabled-unchecked': {
			box: 'border-[#e1e1e1] bg-[#f9f9f9]',
			showCheck: false,
			check: 'text-[#d5d5d5]'
		},
		'disabled-checked': {
			box: 'border-[#d8d8d8] bg-white',
			showCheck: true,
			check: 'text-[#d5d5d5]'
		}
	};

	let {
		label = 'All pages',
		checked = $bindable(false),
		disabled = $bindable(false),
		state = 'auto',
		...rest
	}: CheckboxProps = $props();

	const resolvedState: VisualState = $derived(
		state !== 'auto'
			? state
			: disabled && checked
				? 'disabled-checked'
				: disabled && !checked
					? 'disabled-unchecked'
					: checked
						? 'checked'
						: 'unchecked'
	);

	const visual = $derived(styleMap[resolvedState as Exclude<VisualState, 'auto'>]);
	const showCheck = $derived(visual.showCheck || checked);
	const checkColor = $derived(visual.check);
	const boxClasses = $derived(visual.box);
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
		class={`grid h-6 w-6 place-items-center rounded-sm border ${boxClasses}`}
	>
		{#if showCheck}
			<svg
				viewBox="0 0 12 10"
				fill="none"
				class={`h-3 w-3 ${checkColor}`}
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

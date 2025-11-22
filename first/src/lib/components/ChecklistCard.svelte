<script lang="ts">
	import Button from './Button.svelte';
	import Checkbox from './Checkbox.svelte';

	type ChecklistItem = {
		label: string;
		disabled?: boolean;
		checked?: boolean;
	};

	type ChecklistCardProps = {
		title?: string;
		items?: ChecklistItem[];
		masterChecked?: boolean;
	};

	let {
		title = 'All pages',
		items = [],
		masterChecked = $bindable(false)
	}: ChecklistCardProps = $props();
</script>

<div
	class="w-[320px] rounded-lg bg-white px-[18px] pt-[18px] pb-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
>
	<div class="border-b border-[#e5e5e5] pb-3">
		<Checkbox label={title} bind:checked={masterChecked} />
	</div>

	<div class="divide-y divide-[#e5e5e5]">
		{#each items as item (item.label)}
			<div class="py-3">
				<Checkbox label={item.label} disabled={item.disabled ?? false} checked={item.checked} />
			</div>
		{/each}
	</div>

	<div class="mt-4 border-t border-[#e5e5e5] pt-4">
		<Button>Done</Button>
	</div>
</div>

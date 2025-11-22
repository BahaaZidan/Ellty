<script lang="ts">
	import ChecklistCard from '$lib/components/ChecklistCard.svelte';

	const cardItems = [
		{ label: 'Page 1', checked: false },
		{ label: 'Page 2', checked: false },
		{ label: 'Page 3', checked: false },
		{ label: 'Page 4', checked: false }
	];
</script>

<div class="min-h-screen bg-[#dcdcdc] px-8 py-10">
	<div class="flex justify-center items-center h-full gap-6 w-full">
		<section
			class="flex h-[620px] w-[720px] items-start justify-center bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
		>
			<div class="pt-16">
				<ChecklistCard title="All pages" items={cardItems} />
			</div>
		</section>
	</div>
</div>

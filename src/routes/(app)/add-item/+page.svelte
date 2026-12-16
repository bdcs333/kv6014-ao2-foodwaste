<!--
    Description: Front end page for adding a new inventory item, including form handling and validation feedback.
    Author: Ben Cordwell-Smith
	Edited by: Jason Gubeen Sapikit
-->
<script lang="ts">
	import { ArrowLeft, Plus, CircleAlert } from 'lucide-svelte';
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();

	const categories = [
		{ value: 'dairy', label: 'Dairy' },
		{ value: 'vegetables', label: 'Vegetables' },
		{ value: 'fruit', label: 'Fruit' },
		{ value: 'meat', label: 'Meat & Poultry' },
		{ value: 'seafood', label: 'Seafood' },
		{ value: 'bakery', label: 'Bakery' },
		{ value: 'beverages', label: 'Beverages' },
		{ value: 'snacks', label: 'Snacks' },
		{ value: 'other', label: 'Other' }
	];

	const wasteGroups = [
		{ value: 'recyclable', label: 'Recyclable' },
		{ value: 'general', label: 'General waste' }
	];
</script>

<svelte:head>
	<title>Add Item</title>
</svelte:head>

<main>

	<a class="AddItem__back" href="/inventory">
		<ArrowLeft size={18} strokeWidth={2} />
		<span>Back</span>
	</a>
	
	<header>
		<h1>Add Item</h1>
	</header>


	<form method="POST" class="AddItem__form" use:enhance novalidate>
		<div class="AddItem__field">
			<label for="product">Product</label>
			<input
				id="product"
				name="product"
				type="text"
				placeholder="e.g. Milk"
				value={form?.values?.product ?? ''}
				required
			/>

			{#if form?.errors?.product}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.product[0]}
				</p>
			{/if}
		</div>

		<div class="AddItem__field">
			<label for="category">Food category</label>
			<select
				id="category"
				name="category"
				value={form?.values?.category ?? ''}
				required
			>
				<option value="" disabled>
					Select category
				</option>

				{#each categories as category}
					<option value={category.value}>
						{category.label}
					</option>
				{/each}
			</select>

			{#if form?.errors?.category}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.category[0]}
				</p>
			{/if}
		</div>

		<div class="AddItem__field">
			<label for="wasteGroup">Waste group</label>
			<select
				id="wasteGroup"
				name="wasteGroup"
				value={form?.values?.wasteGroup ?? ''}
				required
			>
				<option value="" disabled>
					Select waste group
				</option>

				{#each wasteGroups as group}
					<option value={group.value}>
						{group.label}
					</option>
				{/each}
			</select>

			{#if form?.errors?.wasteGroup}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.wasteGroup[0]}
				</p>
			{/if}
		</div>

		<div class="AddItem__field">
			<label for="quantity">Quantity</label>
			<input
				id="quantity"
				name="quantity"
				type="number"
				min="1"
				step="1"
				placeholder="e.g. 1"
				value={form?.values?.quantity ?? ''}
				required
			/>

			{#if form?.errors?.quantity}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.quantity[0]}
				</p>
			{/if}
		</div>

		<div class="AddItem__field">
			<label for="expiryDate">Expiry date</label>
			<input
				id="expiryDate"
				name="expiryDate"
				type="date"
				value={form?.values?.expiryDate ?? ''}
				required
			/>

			{#if form?.errors?.expiryDate}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.expiryDate[0]}
				</p>
			{/if}
		</div>

		{#if form?.message}
			<p class="error" role="alert">
				<CircleAlert size={16} />
				{form.message}
			</p>
		{/if}

		<div class="AddItem__actions">
			<button type="submit" class="btn" data-variant="primary">
				<Plus size={18} />
				Add item
			</button>

			<a href="/inventory" class="btn" data-variant="secondary">
				Cancel
			</a>
		</div>
	</form>

</main>

<style>
	main {
		width: 100%;
		max-width: 1200px;
		margin-inline: auto;
		padding: 1.5rem 3rem;
	}

	.AddItem__form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: 50%;
	}

	.AddItem__back {
		display: inline-flex;
		margin-bottom: 2rem;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: var(--colour-text);

	}

	.AddItem__back:hover {
		text-decoration: underline;
	}

	h1 {
		margin: 0.5rem 0 1.5rem;
	}


	.AddItem__field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	label {
		font-size: 0.75rem;
		font-weight: 600;
	}

	input,
	select {
		width: 100%;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--colour-border);
		border-radius: 4px;
		background: transparent;
		color: var(--colour-text);
		font-size: 0.85rem;
		box-sizing: border-box;
		background: white;
	}

	input:focus,
	select:focus {
		outline: 2px solid var(--colour-green);
		outline-offset: 1px;
	}

	.AddItem__actions {
		display: flex;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	.AddItem__actions :global(.btn) {
		flex: 1;
		margin-top: 1rem;
	}

	@media (max-width: 600px) {
		main {
			padding: 1.5rem 1rem;
		}

		.AddItem__form {
			max-width: 100%;
		}
	}
</style>
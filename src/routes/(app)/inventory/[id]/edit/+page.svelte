<script lang="ts">
	import { ArrowLeft, Plus, CircleAlert } from 'lucide-svelte';
    import { categoryLabels, wasteLabels } from '$lib/inventory/constants'
	import { enhance } from '$app/forms';
	import type { PageProps } from '../$types';

    let { data, form }: PageProps = $props();

    let item = $derived(data.item);
</script>

<svelte:head>
	<title>Edit Item</title>
</svelte:head>

<main>

	<a class="EditItem__back" href={`/inventory/${item.id}`}>
		<ArrowLeft size={18} strokeWidth={2} />
		<span>Back</span>
	</a>
	
	<header>
		<h1>Edit Item: {item.name}</h1>
	</header>


	<form method="POST" class="EditItem__form" use:enhance novalidate>
		<div class="EditItem__field">
			<label for="product">Product</label>
			<input
				id="product"
				name="product"
				type="text"
				placeholder="e.g. Milk"
				value={form?.values?.product ?? item.name}
				required
			/>

			{#if form?.errors?.product}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.product[0]}
				</p>
			{/if}
		</div>

		<div class="EditItem__field">
			<label for="category">Food category</label>
			<select
				id="category"
				name="category"
				value={form?.values?.category ?? item.category}
				required
			>
				<option value="" disabled>
					Select category
				</option>

				{#each Object.entries(categoryLabels) as [value, label]}
					<option value={value}>
						{label}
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

		<div class="EditItem__field">
			<label for="wasteGroup">Waste group</label>
			<select
				id="wasteGroup"
				name="wasteGroup"
				value={form?.values?.wasteGroup ?? item.wasteType}
				required
			>
				<option value="" disabled>
					Select waste group
				</option>

				{#each Object.entries(wasteLabels) as [value, label]}
					<option value={value}>
						{label}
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

		<div class="EditItem__field">
			<label for="quantity">Quantity</label>
			<input
				id="quantity"
				name="quantity"
				type="number"
				min="1"
				step="1"
				placeholder="e.g. 1"
				value={form?.values?.quantity ?? item.quantity}
				required
			/>

			{#if form?.errors?.quantity}
				<p class="error">
					<CircleAlert size={16} />
					{form.errors.quantity[0]}
				</p>
			{/if}
		</div>

		<div class="EditItem__field">
			<label for="expiryDate">Expiry date</label>
			<input
				id="expiryDate"
				name="expiryDate"
				type="date"
				value={form?.values?.expiryDate ?? item.expiryDate}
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

		<div class="EditItem__actions">
			<button type="submit" class="btn" data-variant="primary">
				<Plus size={18} />
				Edit item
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

	.EditItem__form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: 50%;
	}

	.EditItem__back {
		display: inline-flex;
		margin-bottom: 2rem;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: var(--colour-text);

	}

	.EditItem__back:hover {
		text-decoration: underline;
	}

	h1 {
		margin: 0.5rem 0 1.5rem;
	}


	.EditItem__field {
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

	.EditItem__actions {
		display: flex;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	@media (max-width: 600px) {
		main {
			padding: 1.5rem 1rem;
		}

		.EditItem__form {
			max-width: 100%;
		}
	}
</style>
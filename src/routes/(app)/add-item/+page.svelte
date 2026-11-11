<script lang="ts">
	import { searchProducts, saveItem } from '$lib/api/items';
	import type { Product } from '$lib/types';

	// ---- Form state ----
	let query = $state(''); // what's typed in the product search box
	let results = $state<Product[]>([]); // search suggestions
	let selected = $state<Product | null>(null); // the product the user picked
	let quantity = $state<number | null>(null);
	let expiryDate = $state(''); // 'YYYY-MM-DD'

	// ---- UI state ----
	let saving = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

	// Runs on every keystroke in the product box.
	async function handleSearch() {
		selected = null; // typing again means the old pick no longer applies
		if (query.trim().length < 2) {
			results = [];
			return;
		}
		results = await searchProducts(query);
	}

	function pickProduct(product: Product) {
		selected = product;
		query = product.name;
		results = [];
	}

	function resetForm() {
		query = '';
		results = [];
		selected = null;
		quantity = null;
		expiryDate = '';
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault(); // stop the browser reloading the page
		errorMessage = '';
		successMessage = '';

		if (!selected) {
			errorMessage = 'Pick a product from the list.';
			return;
		}
		if (!quantity || quantity < 1) {
			errorMessage = 'Quantity must be at least 1.';
			return;
		}
		if (!expiryDate) {
			errorMessage = 'Choose an expiry date.';
			return;
		}

		const product = selected; // keep a copy in case the user types while saving
		saving = true;
		try {
			await saveItem({ productId: product.id, quantity, expiryDate });
			successMessage = `${product.name} added.`;
			resetForm();
		} catch {
			errorMessage = 'Could not save the item. Please try again.';
		} finally {
			saving = false;
		}
	}
</script>

<main>
	<a class="back" href="/">&larr; Back</a>
	<h1>Add item</h1>

	<form onsubmit={handleSubmit}>
		<div class="field">
			<label for="product">Product</label>
			<input
				id="product"
				type="search"
				placeholder="Search product (e.g. milk)"
				autocomplete="off"
				bind:value={query}
				oninput={handleSearch}
			/>
			{#if results.length > 0}
				<ul class="results">
					{#each results as product (product.id)}
						<li>
							<button type="button" onclick={() => pickProduct(product)}>
								{product.name}
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>

		<div class="field">
			<label for="category">Category</label>
			<input
				id="category"
				readonly
				value={selected?.category ?? ''}
				placeholder="Filled in after you pick a product"
			/>
		</div>

		<div class="field">
			<label for="waste-group">Waste group</label>
			<input
				id="waste-group"
				readonly
				value={selected?.wasteGroup ?? ''}
				placeholder="Filled in after you pick a product"
			/>
		</div>

		<div class="field">
			<label for="quantity">Quantity</label>
			<input id="quantity" type="number" min="1" placeholder="e.g. 1" bind:value={quantity} />
		</div>

		<div class="field">
			<label for="expiry">Expiry date</label>
			<input id="expiry" type="date" bind:value={expiryDate} />
		</div>

		{#if errorMessage}<p class="error">{errorMessage}</p>{/if}
		{#if successMessage}<p class="success">{successMessage}</p>{/if}

		<div class="actions">
			<button type="submit" class="primary" disabled={saving}>
				{saving ? 'Saving…' : 'Save item'}
			</button>
			<a href="/" class="secondary">Cancel</a>
		</div>
	</form>
</main>

<style>
	main {
		max-width: 320px;
		margin: 2rem 0 0 6rem;
		font-family: system-ui, sans-serif;
	}
	.back {
		font-size: 0.8rem;
		color: #333;
	}
	h1 {
		margin: 0.5rem 0 1.5rem;
	}
	.field {
		position: relative;
		display: flex;
		flex-direction: column;
		margin-bottom: 1rem;
	}
	label {
		font-size: 0.75rem;
		font-weight: 600;
		margin-bottom: 0.4rem;
	}
	input {
		padding: 0.55rem 0.7rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-size: 0.85rem;
	}
	input[readonly] {
		background: #e2e2e2;
		border-color: #e2e2e2;
	}
	.results {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		z-index: 10;
		margin: 2px 0 0;
		padding: 0;
		list-style: none;
		background: white;
		border: 1px solid #ccc;
		border-radius: 4px;
	}
	.results button {
		width: 100%;
		padding: 0.5rem 0.7rem;
		border: none;
		background: none;
		text-align: left;
		cursor: pointer;
	}
	.results button:hover {
		background: #f0f0f0;
	}
	.actions {
		display: flex;
		gap: 0.5rem;
		margin-top: 1.5rem;
	}
	.primary,
	.secondary {
		flex: 1;
		padding: 0.6rem;
		border-radius: 4px;
		font-size: 0.8rem;
		font-weight: 600;
		text-align: center;
		text-decoration: none;
		cursor: pointer;
	}
	.primary {
		background: #444;
		color: white;
		border: 1px solid #444;
	}
	.primary:disabled {
		opacity: 0.6;
	}
	.secondary {
		background: white;
		color: #222;
		border: 1px solid #444;
	}
	.error {
		color: #b00020;
		font-size: 0.8rem;
	}
	.success {
		color: #1b6e2d;
		font-size: 0.8rem;
	}
</style>
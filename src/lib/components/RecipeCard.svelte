<!--
    Description: A card component that displays a recipe's details, including title, total time, servings, ingredient availability, and near-expiry ingredients. It also includes a button to view the full recipe.
    Author: Jason Gubeen Sapikit
-->

<script lang="ts">
    import {
        Clock,
        UsersRound,
        ShoppingBasket,
        ArrowRight
    } from 'lucide-svelte';

    import type { Recipe } from '$lib/recipes/schema';
    import type { InventoryItem } from '$lib/inventory/types';

    let { recipe, inventory, onSelect }: {
        recipe: Recipe;
        inventory: InventoryItem[];
        onSelect: () => void;
    } = $props();

    let totalTime = $derived(
        recipe.prepTime + recipe.cookTime
    );

    let inventoryItemCount = $derived(
        recipe.ingredients.filter(ingredient =>
            inventory.some(item =>
                item.id === ingredient.inventoryItemId &&
                item.status !== 'expired' &&
                item.itemStatus === 'active'
            )
        ).length
    );

    let linkedIngredients = $derived(
        inventory.filter(item =>
            item.itemStatus === 'active' &&
            (item.status === 'expiring_today' || item.status === 'expiring') &&
            recipe.ingredients.some(ingredient =>
                ingredient.inventoryItemId === item.id
            )
        )
    );
</script>

<li class="RecipeCard">
    <div class="RecipeCard__details">
        <h2 class="RecipeCard__title">
            {recipe.title}
        </h2>

        <dl class="RecipeCard__metadata">
            <div>
                <dt>
                    <span class="visually-hidden">Total time</span>
                    <Clock size={16} />
                </dt>
                <dd>{totalTime} mins</dd>
            </div>

            <div>
                <dt>
                    <span class="visually-hidden">Servings</span>
                    <UsersRound size={16} />
                </dt>
                <dd>{recipe.servings} servings</dd>
            </div>
        </dl>

        <div class="RecipeCard__availability">
            <ShoppingBasket size={18} />

            <span>
                <strong>
                    {inventoryItemCount}/{recipe.ingredients.length}
                </strong>
                ingredients available
            </span>
        </div>

        <div class="RecipeCard__expiry">
            <span>Uses near-expiry ingredients</span>

            {#if linkedIngredients.length > 0}
                <ul class="RecipeCard__ingredients">
                    {#each linkedIngredients as ingredient (ingredient.id)}
                        <li>{ingredient.name}</li>
                    {/each}
                </ul>
            {:else}
                <span class="RecipeCard__none">None</span>
            {/if}
        </div>
    </div>

    <button
        type="button"
        class="btn RecipeCard__button"
        data-variant="primary"
        onclick={onSelect}
    >
        View recipe
        <ArrowRight size={16} />
    </button>
</li>

<style>
    .RecipeCard {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.25rem;
        padding: 1.25rem;
        background-color: var(--colour-secondary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
    }

    .RecipeCard__details {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .RecipeCard__title {
        margin: 0;
        font-size: 1.125rem;
        line-height: 1.4;
    }

    .RecipeCard__metadata {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem;
        margin: 0;
        font-size: 0.875rem;
    }

    .RecipeCard__metadata div {
        display: flex;
        align-items: center;
        gap: 0.4rem;
    }

    .RecipeCard__metadata dd {
        margin: 0;
    }

    .RecipeCard__availability {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem;
        background-color: var(--colour-primary);
        color: var(--colour-green);
        border-radius: 5px;
        font-size: 0.875rem;
    }

    .RecipeCard__expiry {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: 0.8rem;
    }

    .RecipeCard__expiry > span:first-child {
        font-weight: 600;
    }

    .RecipeCard__ingredients {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
    }

    .RecipeCard__ingredients li {
        padding: 0.35rem 0.65rem;
        background-color: var(--colour-primary);
        color: #934323;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
    }

    .RecipeCard__none {
        color: #625b54;
        font-style: italic;
    }

    .RecipeCard__button {
        width: 100%;
    }
</style>
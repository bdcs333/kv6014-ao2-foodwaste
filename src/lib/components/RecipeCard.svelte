<script lang="ts">
    import { Clock, UsersRound } from 'lucide-svelte';
    import type { Recipe } from '$lib/recipes/schema';
    import type { InventoryItem } from '$lib/inventory/types';

    let { recipe, inventory }: {
        recipe: Recipe;
        inventory: InventoryItem[];
    } = $props();

    let inventoryItemCount = $derived(
        recipe.ingredients.filter(
            ingredient => ingredient.inventoryItemId !== null
        ).length
    );

    let totalTime = $derived(recipe.prepTime + recipe.cookTime);

    let linkedIngredients = $derived(
        inventory.filter(item =>
            (item.status === 'expiring_today' || item.status === 'expiring') &&
            recipe.ingredients.some(
                ingredient => ingredient.inventoryItemId === item.id
            )
        )
    );
</script>

<li class="RecipeCard">
    <div class="RecipeCard__details">
        <h3 class="RecipeCard__title">{recipe.title}</h3>

        <dl class="RecipeCard__metadata">
            <dt>
                <span class="visually-hidden">Total time</span>
                <Clock size={16} />
            </dt>
            <dd>{totalTime} mins</dd>

            <dt>
                <span class="visually-hidden">Servings</span>
                <UsersRound size={16} />
            </dt>
            <dd>{recipe.servings} servings</dd>
        </dl>

        <span>
            {inventoryItemCount}/{recipe.ingredients.length}
            ingredients available
        </span>

        <div class="RecipeCard__expiry">
            <span>Uses near-expiry ingredients</span>

            {#if linkedIngredients.length > 0}
                <ul>
                    {#each linkedIngredients as ingredient (ingredient.id)}
                        <li>{ingredient.name}</li>
                    {/each}
                </ul>
            {:else}
                <span>None</span>
            {/if}
        </div>
    </div>
</li>
<script lang="ts">
    import { Clock, UsersRound} from 'lucide-svelte';
    import type { Recipe } from '$lib/recipes/schema';


    let { recipe }: { recipe: Recipe } = $props();

    const inventoryItemCount = recipe.ingredients.filter((ingredient) => ingredient.inventoryItemId !== null).length;

    const linkedIngredients: string[] = recipe.ingredients
            .filter((ingredient) => ingredient.inventoryItemId !== null && ingredient.status === 'expiring_today')
            .map((ingredient) => ingredient.name);
            </script>

<li class="RecipeCard">
    <div class="RecipeCard__details">
        <h3 class="RecipeCard__title">{recipe.title}</h3>

        <dl>
            <dt>
                <div class="visually-hidden">Cook Time</div>
                <Clock size={16} />
            </dt>
            <dd>{recipe.cookTime} mins</dd>

        <dt>
                <div class="visually-hidden">Servings</div>
                <UsersRound size={16} />
            </dt>
            <dd>{recipe.servings} servings</dd>
        </dl>

        <span>{inventoryItemCount}/{recipe.ingredients.length} ingredients available</span>

        <div>
            <span>
                Uses near-expiry ingredients
            </span>
            {#if linkedIngredients.length === 0}
                <span class="RecipeCard__near-expiry-indicator"></span>
            {#else}
                <span class="RecipeCard__near-expiry-indicator RecipeCard__near-expiry-indicator--active"></span>
            {/if}

        </div>
    </div>
</li>
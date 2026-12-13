<!--
    Description: This is the recipe page where users can view and interact with recipes.
    Author: Jason Gubeen Sapikit
-->

<script lang="ts">
    import type { PageProps } from './$types';
    import { ShoppingBasket, Plus } from 'lucide-svelte';
    import { dietaryOptions } from '$lib/profile/constants';
    import {statusLabels} from '$lib/inventory/constants';

    let { data }: PageProps = $props();

    let dietaryPreferences = $derived(
        dietaryOptions.filter((option) =>
            data.dietaryNeeds.includes(option.id)
        )
    );
    
</script>
<svelte:head>
    <title>Meal ideas</title>
</svelte:head>

<main class="Meals">
    <header class="Meals__header">
        <h1>Meal ideas</h1>
        <p>Discover recipes with your current ingredients.</p>
    </header>

    <!-- Ingredients -->
    <section class="Meals__card">
        <header class="Meals__section-header">
            <h2>Your ingredients</h2>
            <a href="/inventory">View inventory</a>
        </header>

        {#if data.ingredients.length > 0}
            <ul class="Meals__ingredients">
                {#each data.ingredients.slice(0, 3) as item (item.id)}
                    <li class="Meals__ingredient">
                        <strong>{item.name}</strong>

                        <span class="status" data-status={item.status}>
                            {statusLabels[item.status]}
                        </span>
                    </li>
                {/each}
            </ul>

            {#if data.ingredients.length > 3}
                <p class="Meals__remaining">
                    + {data.ingredients.length - 3} more ingredients
                </p>
            {/if}
        {:else}
            <div class="Meals__empty">
                <ShoppingBasket size={40} />

                <h3>Your inventory is empty</h3>
                <p>
                    Add ingredients to your inventory to start generating meal ideas and recipes.
                </p>

                <a href="/add-item" class="btn" data-variant="primary">
                    <Plus size={18} />
                    Add ingredients
                </a>
            </div>
        {/if}
    </section>

    <!-- Dietary preferences -->
    <section class="Meals__card">
        <header class="Meals__section-header">
            <h2>Dietary preferences</h2>
            <a href="/profile">Edit preferences</a>
        </header>

        <ul class="Meals__preferences">
            {#each dietaryPreferences as preference (preference.id)}
                <li class="Meals__preference">
                    {preference.label}
                </li>
            {:else}
                <li class="Meals__preference">None</li>
            {/each}
        </ul>
    </section>

    <!-- Recipe generation -->
    <div class="Meals__actions">
        <button
            type="button"
            class="btn"
            data-variant="primary"
            disabled={data.ingredients.length === 0}
        >
            Generate recipes
        </button>
    </div>
</main>

<style>
    .Meals {
        width: 100%;
        max-width: 1200px;
        margin-inline: auto;
        padding: 1.5rem 3rem;
    }

    .Meals__header {
        margin-bottom: 1.5rem;

        h1 {
            margin: 0 0 0.25rem;
        }

        p {
            margin: 0;
            font-size: 0.875rem;
        }
    }

    .Meals__card {
        background: var(--colour-secondary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        padding: 1.25rem;
        margin-bottom: 1.5rem;
    }

    .Meals__section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;

        h2 {
            margin: 0;
            font-size: 1.125rem;
        }

        a {
            color: var(--colour-text);
            font-size: 0.875rem;
            text-decoration-color: var(--colour-green);
            text-underline-offset: 3px;
        }
    }

    .Meals__ingredients {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .Meals__ingredient {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        background: var(--colour-primary);
        border-radius: 6px;
        padding: 1rem;
        font-size: 0.875rem;
    }

    .Meals__remaining {
        margin: 1rem 0 0;
        font-size: 0.8rem;
    }

    .Meals__preferences {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .Meals__preference {
        background: var(--colour-primary);
        border-radius: 4px;
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
    }

    .Meals__empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
        background: var(--colour-primary);
        border-radius: 6px;
        padding: 2rem;
        text-align: center;

        h3 {
            margin: 0;
            font-size: 1rem;
        }

        p {
            margin: 0;
            font-size: 0.875rem;
        }

        svg {
            color: var(--colour-green);
        }
    }

    .Meals__actions {
        display: flex;
        justify-content: center;
        margin-top: 2rem;

        button {
            width: 100%;
            max-width: 350px;
        }
    }

    @media (max-width: 768px) {
        .Meals {
            padding: 1.5rem 1rem;
        }
    }

    @media (max-width: 480px) {
        .Meals__section-header {
            flex-wrap: wrap;
        }

        .Meals__ingredient {
            padding: 0.75rem;
        }
    }
</style>
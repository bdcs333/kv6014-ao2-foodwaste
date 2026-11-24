
<script lang="ts">
    import InventoryItem from '$lib/components/InventoryItem.svelte';
    import type { InventoryItem as FoodItem, FoodStatus } from '$lib/types/inventory';

    // sample data, later supabase but the same attributes will be used for the table
    const items: FoodItem[] = [
        {
            id: '1',
            name: 'Spinach',
            category: 'Vegetables',
            expiryDate: '2026-11-12',
            status: 'expiring_today'
        },
        {
            id: '2',
            name: 'Milk',
            category: 'Dairy',
            expiryDate: '2026-11-16',
            status: 'expiring'
        },
        {
            id: '3',
            name: 'Apples',
            category: 'Fruit',
            expiryDate: '2026-11-25',
            status: 'fresh'
        },
        {
            id: '4',
            name: 'Chicken Breast',
            category: 'Meat & Poultry',
            expiryDate: '2026-11-20',
            status: 'fresh'
        }
    ];

    let search = $state('');
    let statusFilter = $state<'all' | FoodStatus>('all');

    let totalItems = $derived(items.length);

    let freshItems = $derived(
        items.filter((item) => item.status === 'fresh').length
    );

    let expiringItems = $derived(
        items.filter((item) => item.status === 'expiring').length
    );
    
    // Expiring today
    let expiringTodayItems = $derived(
        items.filter((item) => item.status === 'expiring_today').length
    );

    let filteredItems = $derived(
        items.filter((item) => {
            const matchesSearch = item.name
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchesStatus =
                statusFilter === 'all' || item.status === statusFilter;

            return matchesSearch && matchesStatus;
        })
    );

    let sortedFilteredItems = $derived(
        [...filteredItems].sort((a, b) =>
            a.expiryDate.localeCompare(b.expiryDate)
        )
    );
</script>

<svelte:head>
    <title>Inventory</title>
</svelte:head>

<main class="Inventory">
    <header class="Inventory__header">
        <div>
            <h1>Your Food Inventory</h1>
            <p>View and manage all your food items</p>
        </div>

        <a href="/add-item" class="btn" data-variant="primary">
            + Add Item
        </a>
    </header>

    <section class="Inventory__summary">
        <dl class="Inventory__stats">
            <div class="Inventory__stat">
                <dt>Total items</dt>
                <dd>{totalItems}</dd>
            </div>

            <div class="Inventory__stat">
                <dt>Fresh</dt>
                <dd>{freshItems}</dd>
            </div>

            <div class="Inventory__stat">
                <dt>Expiring soon</dt>
                <dd>{expiringItems}</dd>
            </div>

            <div class="Inventory__stat">
                <dt>Expiring today</dt>
                <dd>{expiringTodayItems}</dd>
            </div>
        </dl>
    </section>

    <section class="Inventory__items">
        <div class="Inventory__toolbar">
            <div class="Inventory__search">
                <label for="inventory-search">Search items</label>
                <input
                    id="inventory-search"
                    type="search"
                    placeholder="Search items..."
                    bind:value={search}
                />
            </div>

            <div class="Inventory__filter">
                <label for="inventory-filter">Filter by status</label>
                <select id="inventory-filter" bind:value={statusFilter}>
                    <option value="all">All items</option>
                    <option value="fresh">Fresh</option>
                    <option value="expiring">Expiring soon</option>
                    <option value="expiring_today">Expiring today</option>
                </select>
            </div>
        </div>

        {#if filteredItems.length > 0}
            <ul class="Inventory__list">
                {#each sortedFilteredItems as item (item.id)}
                    <InventoryItem {item} />
                {/each}
            </ul>
        {:else}
            <p class="Inventory__empty">
                No food items found.
            </p>
        {/if}
    </section>
</main>

<style>
    .Inventory {
        box-sizing: border-box;
        width: 100%;
        max-width: 1200px;
        margin-inline: auto;
        padding: 2rem 3rem;
    }

    .Inventory__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }

    .Inventory__header h1 {
        margin: 0 0 0.5rem;
    }

    .Inventory__header p {
        margin: 0;
        color: #666;
        font-size: 0.875rem;
    }

    .Inventory__summary {
        margin-bottom: 1.5rem;
    }

    .Inventory__stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1rem;
        margin: 0;
    }

    .Inventory__stat {
        background: var(--colour-secondary);
        padding: 1.25rem;
        border-radius: 6px;
    }

    .Inventory__stat dt {
        font-size: 0.875rem;
    }

    .Inventory__stat dd {
        margin: 0.5rem 0 0;
        font-size: 2rem;
        font-weight: 700;
    }

    .Inventory__toolbar {
        display: grid;
        grid-template-columns: 1fr 180px;
        gap: 1rem;
        margin-bottom: 1rem;
    }

    .Inventory__search,
    .Inventory__filter {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }

    .Inventory__search label,
    .Inventory__filter label {
        font-size: 0.875rem;
        font-weight: 600;
    }

    .Inventory__search input,
    .Inventory__filter select {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 0.75rem;
        border: 1px solid var(--colour-border);
        border-radius: 5px;
        background: white;
        color: var(--colour-text);
        font: inherit;
    }

    .Inventory__list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .Inventory__empty {
        padding: 2rem;
        text-align: center;
        color: #666;
    }

    @media (max-width: 768px) {
        .Inventory {
            padding: 1.5rem 1rem;
        }

        .Inventory__stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .Inventory__toolbar {
            grid-template-columns: 1fr;
        }
    }

    @media (max-width: 480px) {
        .Inventory__header {
            flex-direction: column;
            align-items: flex-start;
        }
    }
</style>

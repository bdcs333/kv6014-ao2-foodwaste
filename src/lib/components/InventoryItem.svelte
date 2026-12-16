<!--
    Description: Inventory item component for displaying individual inventory items.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import type { InventoryItem } from '$lib/inventory/types';
    import { ChevronRight } from 'lucide-svelte';
    import { categoryLabels, statusLabels } from '$lib/inventory/constants';

    let { item }: { item: InventoryItem } = $props();

    let categoryLabel = $derived(categoryLabels[item.category as keyof typeof categoryLabels]);
    let statusLabel = $derived(statusLabels[item.status as keyof typeof statusLabels]);
</script>

<li class="InventoryItem">
    <a href={`/inventory/${item.id}`} class="InventoryItem__link">
        <div class="InventoryItem__details">
            <h3 class="InventoryItem__name">{item.name}</h3>

            <p class="InventoryItem__category">
                {categoryLabel}
            </p>

            <p class="InventoryItem__expiry">
                Expiry date:
                <time datetime={item.expiryDate}>
                    {new Date(`${item.expiryDate}T12:00:00`).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                    })}
                </time>
            </p>
        </div>

        <span class="status" data-status={item.status}>
            {statusLabel}
        </span>
        
        <ChevronRight size={18} />
    </a>
</li>

<style>
    .InventoryItem {
        list-style: none;
        border-radius: 6px;
        background-color: var(--bg, var(--colour-secondary));
    }

    .InventoryItem__link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem;
        border: 1px solid transparent;
        border-radius: inherit;
        color: var(--colour-text);
        text-decoration: none;
        transition: background-color 0.2s ease;
    }

    .InventoryItem__link:hover {
        border-color: var(--border-hover, var(--bg-hover, #dfc2b2));
    }

    .InventoryItem__link:focus-visible {
        outline: 2px solid var(--colour-green);
        outline-offset: 3px;
    }

    .InventoryItem__details {
        flex: 1;
        min-width: 0;
    }

    .InventoryItem__name {
        margin: 0 0 0.25rem;
        font-size: 1rem;
    }

    .InventoryItem__category,
    .InventoryItem__expiry {
        margin: 0;
        font-size: 0.8rem;
    }

    .InventoryItem__category {
        color: #666;
    }

    @media (max-width: 480px) {
        .InventoryItem__link {
            flex-wrap: wrap;
        }
    }
</style>

<script lang="ts">
    import type { InventoryItem } from '$lib/types/inventory';
    import { ChevronRight } from 'lucide-svelte';

    let { item }: { item: InventoryItem } = $props();

    const statusLabels = {
        fresh: 'Fresh',
        expiring: 'Expiring soon',
        expiring_today: 'Expiring today',
        expired: 'Expired'
    };
</script>

<li class="InventoryItem">
    <a href={`/inventory/${item.id}/edit`} class="InventoryItem__link">
        <div class="InventoryItem__details">
            <h3 class="InventoryItem__name">{item.name}</h3>

            <p class="InventoryItem__category">
                {item.category}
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

        <span class="InventoryItem__status" data-status={item.status}>
            {statusLabels[item.status]}
        </span>


            
        
        <ChevronRight size={18} />
    </a>
</li>

<style>
    .InventoryItem {
        list-style: none;
        background: var(--colour-secondary);
        border-radius: 6px;
    }

    .InventoryItem__link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;

        padding: 1rem;
        border-radius: inherit;

        color: var(--colour-text);
        text-decoration: none;

        transition: background-color 0.2s ease;
    }

    .InventoryItem__link:hover {
        background: #dfc2b2;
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

    .InventoryItem__status {
        min-width: 100px;
        padding: 0.4rem 0.75rem;
        border-radius: 4px;
        text-align: center;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .InventoryItem__status[data-status="fresh"] {
        background: var(--colour-green);
        color: white;
    }

    .InventoryItem__status[data-status="expiring"] {
        background: var(--colour-orange);
        color: white;
    }

    .InventoryItem__status[data-status="expiring_today"] {
        background: var(--colour-red);
        color: white;
    }

    .InventoryItem__status[data-status="expired"] {
        background: var(--colour-red);
        color: white;
    }

    @media (max-width: 480px) {
        .InventoryItem__link {
            flex-wrap: wrap;
        }
    }
</style>

<script lang="ts">
    import { Plus, ChefHat, HeartHandshake, Trash2, CircleCheck } from 'lucide-svelte';
    import {page} from '$app/state';

    const registered = $derived(page.url.searchParams.get('registered') === 'true');

    const user = {
        firstName: 'Lina'
    };

    const today = new Date();

    // Mock data (Supabase later)
    const inventory = [
        {
            id: 1,
            name: 'Milk',
            expiryDate: '2026-11-15',
            status: 'expiring'
        },
        {
            id: 2,
            name: 'Yoghurt',
            expiryDate: '2026-11-16',
            status: 'expiring'
        },
        {
            id: 3,
            name: 'Bread',
            expiryDate: '2026-11-17',
            status: 'expiring'
        },
        {
            id: 4,
            name: 'Chicken',
            expiryDate: '2026-11-12',
            status: 'expiring_today'
        }
    ];

    const totalItems = inventory.length;

    const expiringFood = inventory.filter(
        (item) => item.status === 'expiring'
    );

    const expiringToday = inventory.filter(
        (item) => item.status === 'expiring_today'
    ).length;
</script>

<svelte:head>
    <title>Dashboard</title>
</svelte:head>

<main class="Dashboard">
    <header class="Dashboard__header">
        <div class="Dashboard__welcome">
            <h1>Hi {user.firstName}</h1>

            <time datetime={today.toISOString().slice(0, 10)}>
                {today.toLocaleDateString('en-GB', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                })}
            </time>
        </div>

        <a href="/add-item" class="btn" data-variant="primary">
            <Plus size={18} />
            Add item
        </a>
    </header>

    <!-- Inventory summary -->
    <section class="Dashboard__summary">
        <dl class="Dashboard__stats">
            <div class="Dashboard__stat">
                <dt>Total items</dt>
                <dd>{totalItems}</dd>
            </div>

            <div class="Dashboard__stat">
                <dt>Expiring soon</dt>
                <dd>{expiringFood.length}</dd>
            </div>

            <div class="Dashboard__stat">
                <dt>Expiring today</dt>
                <dd>{expiringToday}</dd>
            </div>
        </dl>
    </section>

    <!-- Main dashboard content -->
    <div class="Dashboard__content">
        <section class="Dashboard__expiring">
            <header class="Dashboard__section-header">
                <h2 id="expiring-heading">Expiring soon</h2>
                <a href="/inventory">View all</a>
            </header>

            {#if expiringFood.length > 0}
                <ul class="Dashboard__food-list">
                    {#each expiringFood as item (item.id)}
                        <li class="Dashboard__food-item">
                            <div class="Dashboard__food-info">
                                <h3>{item.name}</h3>
                                <p>
                                    Expires:
                                    <time datetime={item.expiryDate}>
                                        {new Date(`${item.expiryDate}T12:00:00`).toLocaleDateString('en-GB')}
                                    </time>
                                </p>
                            </div>

                            <span class="Dashboard__status" data-status={item.status}>
                                Expiring soon
                            </span>
                        </li>
                    {/each}
                </ul>
            {:else}
                <p>No items expiring soon.</p>
            {/if}
        </section>

        <!-- Right column -->
        <div class="Dashboard__sidebar">

            <!-- Quick actions -->
            <section class="Dashboard__quick-actions">
                <h2 id="actions-heading">Quick actions</h2>

                <nav>
                    <ul class="Dashboard__action-list">
                        <li>
                            <a href="/meals" class="Dashboard__action">
                                <ChefHat size={24} />
                                <span>Meal ideas</span>
                            </a>
                        </li>

                        <li>
                            <a href="/inventory" class="Dashboard__action">
                                <HeartHandshake size={24} />
                                <span>Food rescue</span>
                            </a>
                        </li>

                        <li>
                            <a href="/inventory" class="Dashboard__action">
                                <Trash2 size={24} />
                                <span>Record waste</span>
                            </a>
                        </li>
                    </ul>
                </nav>
            </section>

            <!-- Meal suggestions -->
            <section class="Dashboard__meals">
                <h2 id="meals-heading">Meal ideas</h2>

                <p>
                    Use your expiring ingredients to discover
                    meals you can prepare.
                </p>

                <a href="/meals" class="btn" data-variant="primary">
                    Generate ideas
                </a>
            </section>

        </div>
    </div>

    <!-- Tip of the day -->
    <aside class="Dashboard__tip">
        <h2 id="tip-heading">Tip of the day</h2>
        <p>
            Store fruits and vegetables in the appropriate
            refrigerator compartments to help maintain freshness.
        </p>
    </aside>

</main>



<style>
    .Dashboard {
        width: 100%;
        max-width: 1200px;
        margin-inline: auto;
        padding: 1.5rem 3rem;
    }
    
    .Dashboard__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 2rem;
    }

    .Dashboard__welcome {
        h1 {
            margin: 0 0 0.25rem;
        }
        
        time {
            color: #666;
            font-size: 0.875rem;
        }
    }
    
    .Dashboard__summary {
        margin-bottom: 1.5rem;
    }
    
    .Dashboard__stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
        margin: 0;
    }
    
    .Dashboard__stat {
        background: var(--colour-secondary);
        border-radius: 6px;
        padding: 1.25rem;

        dt {
            font-size: 0.875rem;
        }
        
        dd {
            margin: 0.5rem 0 0;
            font-size: 2rem;
            font-weight: 700;
        }
    }
    
    .Dashboard__content {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        gap: 1.5rem;
        align-items: start;
        margin-bottom: 1.5rem;
    }
    
    .Dashboard__expiring,
    .Dashboard__quick-actions,
    .Dashboard__meals,
    .Dashboard__tip {
        background: var(--colour-secondary);
        border-radius: 6px;
        padding: 1.25rem;
        height: 100%;
    }
    
    .Dashboard__section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
    }
    
    .Dashboard__section-header h2 {
        margin: 0;
    }
    
    .Dashboard__section-header a {
        color: var(--colour-text);
        font-size: 0.875rem;
    }
    
    .Dashboard__food-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }
    
    .Dashboard__food-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem;
        background: var(--colour-primary);
        border-radius: 5px;
    }
    
    .Dashboard__food-info {
        h3 {
            margin: 0 0 0.25rem;
            font-size: 1rem;
        }

        p {
            margin: 0;
            font-size: 0.8rem;
        }
    }
    
    .Dashboard__status {
        padding: 0.4rem 0.6rem;
        border-radius: 4px;
        background: var(--colour-orange);
        color: #252525;
        font-size: 0.75rem;
        font-weight: 600;
    }
    
    /* Sidebar */
    .Dashboard__sidebar {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .Dashboard__quick-actions h2,
    .Dashboard__meals h2,
    .Dashboard__tip h2 {
        margin: 0 0 1rem;
        font-size: 1.125rem;
    }
    
    .Dashboard__action-list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem;
    }
    
    .Dashboard__action {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.75rem;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        color: var(--colour-text);
        text-align: center;
        text-decoration: none;
        font-size: 0.8rem;
    }
    
    .Dashboard__action:hover {
        border-color: var(--colour-green);
    }
    
    .Dashboard__meals p {
        margin: 0 0 1rem;
        font-size: 0.875rem;
        line-height: 1.5;
    }
    
    .Dashboard__tip p {
        margin: 0;
        font-size: 0.875rem;
    }
    
    @media (max-width: 768px) {
        .Dashboard {
            padding: 1.5rem 1rem;
        }
    
        .Dashboard__content {
            grid-template-columns: 1fr;
        }
    }
    
    @media (max-width: 480px) {
        .Dashboard__header {
            align-items: flex-start;
            flex-direction: column;
        }
    
        .Dashboard__stats {
            grid-template-columns: 1fr;
        }
    
        .Dashboard__action-list {
            grid-template-columns: 1fr;
        }
    
        .Dashboard__action {
            flex-direction: row;
            min-height: auto;
        }
    
        .Dashboard__food-item {
            align-items: flex-start;
            flex-direction: column;
        }
    }
</style>

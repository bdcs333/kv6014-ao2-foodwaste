<svelte:head>
    <title>Dashboard</title>
</svelte:head>

<script>
    // import type { PageData } from './$types';

    // let { data }: { data: PageData } = $props();
</script>

<main class="Dashboard">
    <header class="Dashboard_header">
        <div>
            <h1>Hi {data.firstName}</h1>
            <time datetime={today.toISOString()}>
                {today.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}
            </time>
        </div>
        
        <a href="/add-item" class="btn" data-variant="primary">
            + Add Item
        </a>
    </header>

    <!-- Inventory Status Summary -->
    <section class="Dashboard__summary">
        <dl>
            <div class="summary-card">
                <dt>Total items</dt>
                <dd>{data.totalItems}</dd>
            </div>
            <div class="summary-card">
                <dt>Expiring soon</dt>
                <dd>{expiringItems}</dd>
            </div>
            <div class="summary-card">
                <dt>Expired</dt>
                <dd>{expiredItems}</dd>
            </div>
        </dl>
    </section>

    <section class="Dashboard__expiring">
        <div class="split-layout">
            <h2>Expiring soon</h2>
            <a href="/expiring">View All</a>
        </div>

        <ul>
            {#each expiringFood as item}
                <li>
                    <strong>{item.name}</strong> ({item.category}) - Expires on {new Date(item.expiryDate).toLocaleDateString('en-US')}
                </li>
            {/each}
        </ul>
    </section>

    <!-- Aside tip of the day. Might store different tips in the database?-->
    <aside class="Dashboard__tip">
        <h3>Tip of the Day</h3>
        <p>Store your fruits and vegetables in the crisper drawer to extend their freshness.</p>
    </aside>
</main>



<!--
    Description: Dashboard page for displaying user-specific inventory statistics, upcoming expiries, and quick actions.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { Plus, ChefHat, HeartHandshake, Trash2, CircleCheck } from 'lucide-svelte';
    import Chart from 'chart.js/auto';
    import type { PageProps } from './$types';
    import InventoryItem from '$lib/components/InventoryItem.svelte';

    let { data }: PageProps = $props();

    let today = new Date();
    
    let canvas = $state<HTMLCanvasElement>();

    $effect(() => {
        if (!canvas || data.completedItems === 0) return;

        const chart = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: [
                    'Used before expiry',
                    'Other completed items'
                ],
                datasets: [{
                    data: [
                        data.usedBeforeExpiry,
                        data.completedItems - data.usedBeforeExpiry
                    ],
                    backgroundColor: [
                        '#4f5d2f',
                        '#fcf5ed'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

        return () => chart.destroy();
    });
</script>

<svelte:head>
    <title>Dashboard</title>
</svelte:head>

<main class="Dashboard">
    <header class="Dashboard__header">
        <div class="Dashboard__welcome">
            <h1>Hi {data.firstName}</h1>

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
                <dd>{data.totalItems}</dd>
            </div>

            <div class="Dashboard__stat">
                <dt>Expiring soon</dt>
                <dd>{data.expiringFood}</dd>
                
            </div>

            <div class="Dashboard__stat">
                <dt>Expiring today</dt>
                <dd>{data.expiringToday}</dd>
            </div>
        </dl>
    </section>

    <!-- Main dashboard content -->
    <div class="Dashboard__content">
        <section class="Dashboard__expiring">
            <header class="Dashboard__section-header">
                <h2>Expiring soon</h2>
                <a href="/inventory">View all</a>
            </header>

            <ul class="Dashboard__food-list">
                {#each data.notExpiredItems.slice(0, 5) as item (item.id)}
                        <InventoryItem {item} />
                {:else}
                    <li>No items expiring soon.</li>
                {/each}
            </ul>
        </section>

        <!-- Right column -->
        <div class="Dashboard__sidebar">
            <!-- Metrics panel -->
            <section class="Dashboard__metrics">
                <header class="Dashboard__section-header">
                    <h2>Your progress</h2>
                    <a href="/metrics">View metrics</a>
                </header>

                {#if data.completedItems > 0}
                    <div class="Dashboard__chart">
                        <canvas bind:this={canvas}></canvas>

                        <strong class="Dashboard__progress">
                            {data.progress}%
                        </strong>
                    </div>

                    <p class="Dashboard__chart-label">
                        Used before expiry
                    </p>

                    <p class="Dashboard__metrics-description">
                        You used {data.usedBeforeExpiry} out of
                        {data.completedItems} completed items
                        before expiry.
                    </p>
                {:else}
                    <p class="Dashboard__empty">
                        Complete food items to start tracking
                        your progress.
                    </p>
                {/if}
            </section>

            <!-- Quick actions -->
            <section class="Dashboard__quick-actions">
                <header class="Dashboard__section-header">
                    <h2>Quick actions</h2>
                </header>

                <nav>
                    <ul class="Dashboard__action-list">
                        <li>
                            <a href="/meals" class="Dashboard__action">
                                <ChefHat size={20} />
                                <span>Meal ideas</span>
                            </a>
                        </li>

                        <li>
                            <a href="/inventory" class="Dashboard__action">
                                <HeartHandshake size={20} />
                                <span>Food rescue</span>
                            </a>
                        </li>

                        <li>
                            <a href="/inventory" class="Dashboard__action">
                                <Trash2 size={20} />
                                <span>Record waste</span>
                            </a>
                        </li>
                    </ul>
                </nav>
            </section>
        </div>
    </div>

    <!-- Tip of the day -->
    <aside class="Dashboard__tip">
        <header class="Dashboard__section-header">
            <h2>Tip of the day</h2>
        </header>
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
        box-sizing: border-box;
    }

    /* Dashboard header */
    .Dashboard__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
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

    /* Summary counters */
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

    /* Main dashboard layout */
    .Dashboard__content {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        gap: 1.5rem;
        align-items: stretch;
        margin-bottom: 1.5rem;
    }

    /* Shared section styling */
    .Dashboard__expiring,
    .Dashboard__metrics,
    .Dashboard__quick-actions,
    .Dashboard__tip {
        background: var(--colour-secondary);
        border-radius: 6px;
        padding: 1.25rem;
        min-width: 0;
        box-sizing: border-box;
    }

    /* Section headers */
    .Dashboard__section-header {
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
            white-space: nowrap;
        }
    }

    /* Upcoming expiries */
    .Dashboard__expiring {
        min-height: 400px;
    }

    .Dashboard__food-list {
        --bg: var(--colour-primary);
        --border-hover: var(--colour-green);

        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }

    .Dashboard__empty {
        padding: 2rem 1rem;
        margin: 0;
        text-align: center;
        font-size: 0.875rem;
        color: #666;
    }

    /* Right column */
    .Dashboard__sidebar {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        min-width: 0;
    }

    /* Metrics */
    .Dashboard__metrics {
        flex: 1;
    }

    .Dashboard__chart {
        position: relative;
        width: 180px;
        height: 180px;
        max-width: 100%;
        margin: 1rem auto;
    }

    .Dashboard__progress {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        font-weight: 700;
        color: var(--colour-green);
        pointer-events: none;
    }

    .Dashboard__chart-label {
        text-align: center;
        font-size: 0.875rem;
        font-weight: 600;
        margin: 0 0 1rem;
    }

    .Dashboard__metrics-description {
        border-top: 1px solid var(--colour-border);
        padding-top: 1rem;
        margin: 0;
        text-align: center;
        font-size: 0.875rem;
        line-height: 1.5;
    }

    /* Quick actions */
    .Dashboard__action-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .Dashboard__action {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        color: var(--colour-text);
        text-decoration: none;
        font-size: 0.875rem;
        transition: border-color 0.2s ease;
    }

    .Dashboard__action:hover {
        border-color: var(--colour-green);
    }

    .Dashboard__action:focus-visible {
        outline: 2px solid var(--colour-green);
        outline-offset: 3px;
    }

    /* Tip of the day */
    .Dashboard__tip p {
        margin: 0;
        font-size: 0.875rem;
        line-height: 1.5;
    }

    /* Responsive layout */
    @media (max-width: 768px) {
        .Dashboard {
            padding: 1.5rem 1rem;
        }

        .Dashboard__content {
            grid-template-columns: 1fr;
        }

        .Dashboard__expiring {
            min-height: auto;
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
    }
</style>

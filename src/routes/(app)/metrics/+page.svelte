<!--
    Description: Metrics page for displaying statistical data about the user's food inventory, including total items, usage before expiry, waste statistics, and weekly waste trends.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { ArrowLeft, Package, CircleCheck, Trash2, ClipboardList } from 'lucide-svelte';
    import Chart from 'chart.js/auto';
    import { categoryIcons, categoryLabels } from '$lib/inventory/constants';

    import type { PageData } from './$types';

    let { data }: { data: PageData } = $props();

    let canvas: HTMLCanvasElement = $state();

    let stats = $derived([
        {
            label: 'Total items',
            value: data.totalItems,
            icon: Package
        },
        {
            label: 'Used before expiry',
            value: data.usedBeforeExpiry,
            icon: CircleCheck
        },
        {
            label: 'Wasted',
            value: data.wastedItems,
            icon: Trash2
        },
        {
            label: 'Currently in inventory',
            value: data.currentItems,
            icon: ClipboardList
        }
    ]);

    $effect(() => {
        if (!canvas) return;

        const chart = new Chart(canvas, {
            type: 'bar',
            data: {
                labels: data.weeklyWaste.map(week => week.label),
                datasets: [
                    {
                        label: 'Wasted items',
                        data: data.weeklyWaste.map(week => week.count),
                        backgroundColor: '#4c5b30',
                        borderColor: '#394523',
                        borderWidth: 1,
                        maxBarThickness: 80
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

        return () => chart.destroy();
    });
</script>

<svelte:head>
    <title>Metrics</title>
</svelte:head>

<main class="Metrics">
    <a href="/dashboard" class="Metrics__back">
        <ArrowLeft size={18} />
        Back
    </a>

    <header class="Metrics__header">
        <div>
            <h1>My data metrics</h1>
            <p>
                See how you're doing with your food and reducing waste
            </p>
        </div>
    </header>

    <section class="Metrics__summary">
        {#each stats as stat}
            <div class="Metrics__stat">
                <div>
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                </div>

                <stat.icon size={32} strokeWidth={1.5} />
            </div>
        {/each}
    </section>

    <section class="Metrics__panel">
        <h2>Your progress</h2>

        <div class="Metrics__progress">
            <div class="Metrics__progress-content">
                <label for="food-progress">
                    Percentage of food used before expiry
                </label>

                <progress
                    id="food-progress"
                    value={data.progress}
                    max="100"
                ></progress>
            </div>

            <div class="Metrics__percentage">
                <strong>{data.progress}%</strong>
                <p>Used before expiry</p>
            </div>
        </div>

        {#if data.completedItems > 0}
            <p>
                You used {data.usedBeforeExpiry} out of
                {data.completedItems} food items before they expired.
            </p>
        {:else}
            <p>Mark items as used or discarded to track your progress.</p>
        {/if}
    </section>

    <section class="Metrics__panel">
        <h2>Weekly food waste overview</h2>
        <p>Items wasted each week over the last 28 days</p>

        <div class="Metrics__chart">
            <canvas bind:this={canvas}>
                Weekly food waste bar chart
            </canvas>
        </div>
    </section>

    <section class="Metrics__panel">
        <h2>Most wasted food types</h2>
        <p>The types of food you waste the most</p>

        {#if data.mostWastedCategories.length > 0}
            <div class="Metrics__categories">
                {#each data.mostWastedCategories as item (item.category)}
                    {@const CategoryIcon = categoryIcons[item.category as keyof typeof categoryIcons]}

                    {@const categoryLabel = categoryLabels[item.category as keyof typeof categoryLabels] ?? item.category}

                    <div class="Metrics__category">
                        {#if CategoryIcon}
                            <CategoryIcon size={32} strokeWidth={1.5} />
                        {:else}
                            <Package size={32} strokeWidth={1.5} />
                        {/if}

                        <div>
                            <p>{categoryLabel}</p>
                            <p>
                                {item.count}
                                {item.count === 1 ? 'item' : 'items'}
                            </p>
                        </div>
                    </div>
                {/each}
            </div>
        {:else}
            <p class="Metrics__empty">
                No discarded food items recorded yet.
            </p>
        {/if}
    </section>
</main>

<style>
    .Metrics {
        width: 100%;
        max-width: 1200px;
        margin-inline: auto;
        padding: 1.5rem 3rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .Metrics__header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
    }

    .Metrics__header h1 {
        margin: 0 0 0.5rem;
    }

    .Metrics__header p {
        margin: 0;
        color: var(--colour-text);
        opacity: 0.75;
    }

    .Metrics__back {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--colour-text);
    }

    .Metrics__summary {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.5rem;
    }

    .Metrics__stat {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        background: var(--colour-secondary);
        padding: 1.5rem;
        border-radius: 8px;
        min-height: 120px;
    }

    .Metrics__stat strong {
        font-size: 2rem;
        line-height: 1.2;
    }

    .Metrics__stat p {
        margin: 0.25rem 0 0;
    }

    .Metrics__panel {
        background: var(--colour-secondary);
        padding: 1.5rem;
        border-radius: 8px;
    }

    .Metrics__panel h2 {
        font-size: 1.1rem;
        margin: 0 0 0.5rem;
    }

    .Metrics__panel p {
        margin: 0.25rem 0;
    }

    .Metrics__progress {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin: 1rem 0;
    }

    .Metrics__progress-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    progress {
        width: 100%;
        height: 24px;
        border: none;
        appearance: none;
        background: var(--colour-primary);
        border-radius: 4px;
        overflow: hidden;
    }

    progress::-webkit-progress-bar {
        background: var(--colour-primary);
    }

    progress::-webkit-progress-value {
        background: var(--colour-green, #4c5b30);
    }

    progress::-moz-progress-bar {
        background: var(--colour-green, #4c5b30);
    }

    .Metrics__percentage {
        text-align: center;
        min-width: 140px;
    }

    .Metrics__percentage strong {
        font-size: 2.5rem;
    }

    .Metrics__chart {
        position: relative;
        height: 220px;
        margin-top: 1rem;
    }

    .Metrics__categories {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1rem;
        margin-top: 1rem;
    }

    .Metrics__category {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: var(--colour-primary);
        padding: 1rem;
        border-radius: 4px;
    }

    .Metrics__empty {
        padding: 1rem 0;
        opacity: 0.7;
    }

    @media (max-width: 900px) {
        .Metrics__summary,
        .Metrics__categories {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 600px) {
        .Metrics {
            padding: 1.5rem 1rem;
        }

        .Metrics__progress {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
        }

        .Metrics__stat {
            padding: 1rem;
        }
    }

    @media (max-width: 400px) {
        .Metrics__summary,
        .Metrics__categories {
            grid-template-columns: 1fr;
        }
    }
</style>
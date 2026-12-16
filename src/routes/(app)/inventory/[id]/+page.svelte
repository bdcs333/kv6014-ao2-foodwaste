<!--
    Description: Page for displaying details of a specific inventory item, including its status, expiry date, and waste group information.
    Provides actions to mark the item as used, discarded, edit, or delete the item.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { ArrowLeft, Recycle, Trash2, Pencil, CircleCheck, CircleAlert } from 'lucide-svelte';
    import { categoryIcons, categoryLabels, statusLabels } from '$lib/inventory/constants';
	import type { PageProps } from './$types';
    import { enhance } from '$app/forms';

    let { data, form }: PageProps = $props();

    let item = $derived(data.item);
    let daysRemaining = $derived(data.daysRemaining);

    // type CategoryIconsType = typeof categoryIcons;
    // type Category = keyof categoryIconsType; =>
    // ype Category = keyof typeof categoryIcons;

    // e.g. item.category returns returns categoryIcons['dairy']
    let CategoryIcon = $derived(categoryIcons[item.category as keyof typeof categoryIcons]);
    let categoryLabel = $derived(categoryLabels[item.category as keyof typeof categoryLabels]);
</script>

<svelte:head>
    <title>{item.name} - Item Details</title>
</svelte:head>

<main class="Item">
    <a class="Item__back" href="/inventory">
        <ArrowLeft size={18} strokeWidth={2} />
        <span>Back</span>
    </a>

    <header class="Item__header">
        <div class="Item__icon">
            <CategoryIcon size={64} strokeWidth={1.5} />
        </div>

        <div class="Item__heading">
            <h1>{item.name}</h1>
            <p>{categoryLabel}</p>

            <span class="status" data-status={item.status}>
                {statusLabels[item.status]}
            </span>
        </div>
    </header>

    <section class="Item__details">
        <h2>Item Details</h2>
        <dl class="Item__information">
            <div class="Item__field">
                <dt>Quantity</dt>
                <dd>{item.quantity}</dd>
            </div>

            <div class="Item__field">
                <dt>Expiry date</dt>
                <dd>{item.expiryDate}</dd>
            </div>

            <div class="Item__field">
                <dt>Days remaining</dt>
                <dd>
                    {#if daysRemaining <= 0}
                        Expired
                    {:else}
                        {daysRemaining}
                        {daysRemaining === 1 ? 'day' : 'days'}
                    {/if}
                </dd>
            </div>

            <div class="Item__field">
                <dt>Food category</dt>
                <dd>{categoryLabel}</dd>
            </div>
        </dl>
    </section>

    <section class="Item__waste">
        <div class="Item__waste-icon">
            {#if item.wasteType === 'recyclable'}
                <Recycle size={64} strokeWidth={1.5} />
            {:else}
                <Trash2 size={64} strokeWidth={1.5} />
            {/if}
        </div>


        <div class="Item__waste-content">
            <h2>Waste Group</h2>

            {#if item.wasteType === 'recyclable'}
                <p>Recyclable packaging</p>
                <p>Recycle the empty container where accepted.</p>
            {:else}
                <p>General waste packaging</p>
                <p>Follow local waste disposal guidance.</p>
            {/if}
        </div>
    </section>

    {#if form?.message}
        <p class="error" role="alert">
            <CircleAlert size={16} />
            {form.message}
        </p>
    {/if}

    <div class="Item__actions">
        <form method="POST" action="?/markUsed" use:enhance>
            <button type="submit" class="btn" data-variant="primary">
                <CircleCheck size={18} />
                Mark as Used
            </button>
        </form>

        <form method="POST" action="?/markDiscarded" use:enhance>
            <button type="submit" class="btn" data-variant="tertiary">
                <Trash2 size={18} />
                Mark as Discarded
            </button>
        </form>

        <a
            href={`/inventory/${item.id}/edit`}
            class="btn"
            data-variant="tertiary"
        >
            <Pencil size={18} />
            Edit Item
        </a>

        <form method="POST" action="?/deleteItem" use:enhance>
            <button type="submit" class="btn" data-variant="danger">
                <Trash2 size={18} />
                Delete Item
            </button>
        </form>
    </div>
</main>

<style>
    .Item {
        max-width: 1200px;
        margin-inline: auto;
        padding: 2rem 3rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .Item__back {
        display: flex;
        align-items: center;
        align-self: flex-start;
        gap: 0.5rem;
        color: inherit;
    }

    .Item__header {
        display: flex;
        align-items: center;
        gap: 2rem;
    }

    .Item__icon {
        display: grid;
        place-items: center;
        width: 180px;
        aspect-ratio: 1;
        flex-shrink: 0;
        background-color: #e8cdbd;
        border-radius: 0.75rem;
    }

    .Item__heading {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }

    .Item__heading h1 {
        font-size: 2rem;
        margin: 0;
    }

    .Item__heading p {
        font-size: 1.125rem;
        font-weight: 600;
        margin: 0;
    }

    .Item__details h2 {
        margin-bottom: 0.5rem;
    }

    .Item__information {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        padding: 1.25rem;
        background-color: #e8cdbd;
        border-radius: 0.5rem;
        margin: 0;
    }

    .Item__field {
        background-color: white;
        padding: 1rem 1.5rem;
    }

    .Item__field dt {
        font-size: 1.125rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }

    .Item__field dd {
        margin: 0;
    }

    .Item__waste {
        display: flex;
        align-items: center;
        gap: 2rem;
        padding: 1.5rem 1rem;
        border-block: 1px solid currentColor;
    }

    .Item__waste-icon {
        display: grid;
        place-items: center;
        min-width: 100px;
    }

    .Item__waste-content {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
    }

    .Item__waste-content h2,
    .Item__waste-content p {
        margin: 0;
    }

    .Item__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        width: 100%
    }

    .Item__actions .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        flex: 1;
    }

    .Item__actions > form {
        flex: 1;
        margin: 0;
    }

    .Item__actions > form > button {
        width: 100%;
    }

    .Item__actions > a {
        flex: 1;
    }

    @media (max-width: 600px) {
        .Item {
            padding: 1rem;
        }

        .Item__header {
            gap: 1rem;
        }

        .Item__icon {
            width: 100px;
        }

        .Item__information {
            grid-template-columns: 1fr;
        }

        .Item__waste {
            gap: 1rem;
        }

        .Item__waste-icon {
            min-width: 60px;
        }

        .Item__actions {
            display: grid;
            grid-template-columns: 1fr;
        }
    }

</style>

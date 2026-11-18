<script lang="ts">
    import { ArrowLeft } from 'lucide-svelte';
</script>

<main class="Item">
    <a class="Item__back" href="/inventory">
        <ArrowLeft size={18} strokeWidth={2} />
        <span>Back</span>
    </a>

    <header class="Item__header"></header>

    <section class="Item__details">
        <h2>Item Details</h2>
        <dl>
            <dt>Quantity</dt>
            <dd>1</dd>

            <dt>Expiry Date</dt>
            <dd>2024-06-15</dd>

            <dt>Days remaining</dt>
            <dd>5 days</dd>

            <dt>Storage</dt>
            <dd>Refrigerated</dd>
        </dl>
    </section>

    <section class="Item__waste"></section>

    <div class="Item__actions">
        <button class="btn" data-variant="secondary">
            Mark as Used
        </button>

        <a href="/" class="btn" data-variant="secondary">
            Edit Item
        </a>


    </div>

</main>

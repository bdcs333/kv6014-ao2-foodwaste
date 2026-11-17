<script lang="ts">
    import '$lib/styles/app.css';

    let { children } = $props();
</script>

<main class="AuthLayout">
    <section class="AuthCard">
        {@render children()}
    </section>
</main>

<style>
    .AuthLayout {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: var(--colour-primary);
    }

    .AuthCard {
        background-color: var(--colour-secondary);
        padding: 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        width: min(100% - 2rem, 36rem);
    }
</style>
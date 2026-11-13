<script>
    import '$lib/styles/app.css';

    let { children } = $props();
</script>

<!-- <Header /> -->

<main class="AppLayout">
    {@render children()}
</main>

<!-- <Footer /> -->
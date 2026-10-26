<script lang="ts">
    let { children } = $props();
</script>

<main class="AuthLayout">
    <section class="AuthCard">
        {@render children()}
    </section>
</main>
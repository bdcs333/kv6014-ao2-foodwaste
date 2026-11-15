<script lang="ts">
	import '$lib/styles/app.css';
    import Header from '$lib/components/Header.svelte';

	let { children } = $props();
</script>

<Header />

<main class="AppLayout">
	{@render children()}
</main>

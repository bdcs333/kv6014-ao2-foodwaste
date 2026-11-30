<script lang="ts">
	import '$lib/styles/app.css';
    import Header from '$lib/components/Header.svelte';

	let { data, children } = $props();
</script>

<Header firstName={data.firstName}/>

<main class="AppLayout">
	{@render children()}
</main>

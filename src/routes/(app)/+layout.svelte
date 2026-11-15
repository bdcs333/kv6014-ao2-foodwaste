<script lang="ts">
	import '$lib/styles/app.css';
	let { children } = $props();
</script>

<header>
	<nav>
		<a href="/dashboard">Dashboard</a>
		<a href="/inventory">Inventory</a>
		<a href="/add-item">Add item</a>
		<a href="/metrics">Metrics</a>
	</nav>
</header>

<main class="AppLayout">
	{@render children()}
</main>

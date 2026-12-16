<!--
    Description: Front end page for user login, including form handling and validation feedback.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { enhance } from '$app/forms';
    import { CircleAlert } from 'lucide-svelte';
    import type { ActionData } from './$types';

    let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
    <title>Login</title>
</svelte:head>

<header class="AuthCard__header">
    <h1>Sign In</h1>
</header>

<form method="POST" class="AuthForm" use:enhance novalidate>
    <div class="AuthForm__field">
        <label for="email">Email</label>
        <input
            type="email"
            name="email"
            id="email"
            autocomplete="email"
            value={form?.values?.email ?? ''}
            class:invalid={!!form?.errors?.email}
            required
        />

        {#if form?.errors?.email}
            <p class="error">
                <CircleAlert size={16} />
                {form.errors.email}
            </p>
        {/if}
    </div>

    <div class="AuthForm__field">
        <label for="password">Password</label>
        <input
            type="password"
            name="password"
            id="password"
            autocomplete="current-password"
            class:invalid={!!form?.errors?.password}
            required
        />

        {#if form?.errors?.password}
            <p class="error">
                <CircleAlert size={16} />
                {form.errors.password}
            </p>
        {/if}
    </div>

    {#if form?.message}
        <p class="error error--general">
            <CircleAlert size={16} />
            {form.message}
        </p>
    {/if}

    <div class="split-layout">
        <button class="btn" data-variant="primary" type="submit">
            Sign In
        </button>

        <a href="/register" class="btn" data-variant="secondary">
            Register
        </a>
    </div>
</form>

<style>
    .AuthForm > .AuthForm__field {
        flex: 1;
        min-width: 0;
    }

    .btn {
        width: 100%;
    }

    .btn[data-variant="secondary"]:hover {
        background: var(--colour-primary);
        color: black;
    }

    .error--general {
        margin-bottom: 1rem;
    }
</style>
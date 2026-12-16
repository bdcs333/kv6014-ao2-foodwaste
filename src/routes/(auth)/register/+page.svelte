<!--
    Description: Front end page for user registration, including form handling and validation feedback.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { enhance } from '$app/forms';
    import { CircleAlert } from 'lucide-svelte';
    import type { ActionData } from './$types';

    let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
    <title>Create Account</title>
</svelte:head>

<header class="AuthCard__header">
    <h1>Create Account</h1>
</header>

<form method="POST" class="AuthForm" use:enhance novalidate>
    <div class="split-layout">
        <div class="AuthForm__field">
            <label for="first-name">First Name</label>
            <input
                type="text"
                name="first-name"
                id="first-name"
                autocomplete="given-name"
                class:invalid={!!form?.errors?.firstName}
                value={form?.values?.firstName}
                required
            />

            {#if form?.errors?.firstName}
                <p class="error">
                    <CircleAlert size={16} />
                    {form.errors.firstName}
                </p>
            {/if}
        </div>
        <div class="AuthForm__field">
            <label for="last-name">Last Name</label>
            <input
                type="text"
                name="last-name"
                id="last-name"
                autocomplete="family-name"
                class:invalid={!!form?.errors?.lastName}
                value={form?.values?.lastName}
                required
            />

            {#if form?.errors?.lastName}
                <p class="error">
                    <CircleAlert size={16} />
                    {form.errors.lastName}
                </p>
            {/if}
        </div>
    </div>

    <div class="AuthForm__field">
        <label for="email">Email</label>
        <input
            type="email"
            name="email"
            id="email"
            autocomplete="email"
            class:invalid={!!form?.errors?.email}
            value={form?.values?.email}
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
            autocomplete="new-password"
            minlength="8"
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

    <div class="AuthForm__field">
        <label for="confirm-password">Confirm Password</label>
        <input
            type="password"
            name="confirm-password"
            id="confirm-password"
            autocomplete="new-password"
            minlength="8"
            class:invalid={!!form?.errors?.confirmPassword}
            required
        />
        
        {#if form?.errors?.confirmPassword}
            <p class="error">
                <CircleAlert size={16} />
                {form.errors.confirmPassword}
            </p>
        {/if}
    </div>

    {#if form?.message}
        <p class={form.success ? 'AuthForm__success' : 'error'}>
            {#if !form.success}
                <CircleAlert size={16} />
            {/if}
            {form.message}
        </p>
    {/if}

    <button class="btn" data-variant="primary" type="submit">Create Account</button>
</form>

<style>
    .split-layout > .AuthForm__field {
        flex: 1;
        min-width: 0;
    }

    .btn {
        width: 100%;
    }

    .AuthForm__success {
        color: var(--colour-green);
        font-size: 0.875rem;
        margin-bottom: 1rem;
    }
</style>
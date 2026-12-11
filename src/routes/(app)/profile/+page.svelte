<!--
    Description:    Profile page for managing account, alerts and security (some features are dummy)
    Author:         Ben Cordwell-Smith
    Edited by:      Jason Gubeen Sapikit
-->
<script lang="ts">
    import { X, CircleAlert } from 'lucide-svelte';
    import type { PageProps } from './$types';
    import { dietaryOptions } from '$lib/profile/constants';
    import { enhance } from '$app/forms';

    let { data, form }: PageProps = $props();

    // MOCK DATA
    const impact = {
        usedBeforeExpiry: 12,
        wasted: 3,
        savedPercent: 80
    };

    const security = {
        passwordLastChanged: '2026-09-02',
        lastLogin: '2026-12-07',
        lastLoginDevice: 'Edge on Windows'
    };
    // DUMMY
    let useSoonAlerts = $state(true);
    let emailReminders = $state(false);
    let reminderDays = $state('2');

    const reminderOptions = [
        { value: '1', label: '1 day before expiry' },
        { value: '2', label: '2 days before expiry' },
        { value: '3', label: '3 days before expiry' }
    ];

    // DUMMY
    let anonymisedStats = $state(false);

    // DUMMY
    let passwordDialog = $state<HTMLDialogElement>();
    let currentPassword = $state('');
    let newPassword = $state('');
    let confirmPassword = $state('');
    let showCurrent = $state(false);
    let showNew = $state(false);
    let showConfirm = $state(false);

    const passwordsMismatch = $derived(
        confirmPassword.length > 0 && newPassword !== confirmPassword
    );

    function formatDate(isoDate: string) {
        return new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    function openPasswordDialog() {
        currentPassword = '';
        newPassword = '';
        confirmPassword = '';
        showCurrent = false;
        showNew = false;
        showConfirm = false;
        passwordDialog?.showModal();
    }

    function closePasswordDialog() {
        passwordDialog?.close();
    }

    function handlePasswordSubmit(event: SubmitEvent) {
        event.preventDefault();
        if (passwordsMismatch) return;
        // Dummy: would update password here
        closePasswordDialog();
    }
</script>

<svelte:head>
    <title>Profile</title>
</svelte:head>

<main class="Profile">
    <header class="Profile__header">
        <h1>Profile</h1>
        <p>Manage your account, alerts and security</p>
    </header>

    <div class="Profile__grid">
        <!-- Left column -->
        <div class="Profile__column">
            <!-- Account -->
            <section class="Profile__card">
                <h2 class="Profile__card-title">Account</h2>

                <div class="Profile__photo-row">
                    <div class="Profile__photo">Photo</div>
                    <button type="button" class="Profile__link">Change photo</button>
                </div>

                <form class="Profile__form" method="POST" action="?/updateAccount" use:enhance>
                    <div class="Profile__form-row">
                        <div class="Profile__field">
                            <label for="first-name">First name</label>
                            <input
                                id="first-name"
                                name="firstName"
                                class="Profile__input"
                                type="text"
                                autocomplete="given-name"
                                value={data.user.firstName}
                                required
                            />
                        </div>

                        <div class="Profile__field">
                            <label for="last-name">Last name</label>
                            <input
                                id="last-name"
                                name="lastName"
                                class="Profile__input"
                                type="text"
                                autocomplete="family-name"
                                value={data.user.lastName}
                                required
                            />
                        </div>
                    </div>

                    <div class="Profile__field">
                        <label for="email">Email</label>
                        <input
                            id="email"
                            class="Profile__input"
                            type="email"
                            autocomplete="email"
                            value={data.user.email}
                            readonly
                        />
                    </div>

                    {#if form?.accountError}
                        <p class="error">
                            {form.accountError}
                        </p>
                    {/if}

                    {#if form?.accountSuccess}
                        <p class="success" role="status">
                            {form.accountSuccess}
                        </p>
                    {/if}

                    <div>
                        <button type="submit" class="btn" data-variant="primary">
                            Save changes
                        </button>
                    </div>
                </form>
            </section>

            <!-- Impact -->
            <section class="Profile__card">
                <header class="Profile__card-header">
                    <h2 class="Profile__card-title">Your impact this month</h2>
                    <a href="/metrics" class="Profile__link">View full metrics</a>
                </header>

                <dl class="Profile__stats">
                    <div class="Profile__stat">
                        <dd>{impact.usedBeforeExpiry}</dd>
                        <dt>Used before expiry</dt>
                    </div>

                    <div class="Profile__stat">
                        <dd>{impact.wasted}</dd>
                        <dt>Wasted</dt>
                    </div>

                    <div class="Profile__stat">
                        <dd>{impact.savedPercent}%</dd>
                        <dt>Saved from waste</dt>
                    </div>
                </dl>
            </section>

            <!-- Dietary -->
            <section class="Profile__card">
                <h2 class="Profile__card-title Profile__card-title--tight">
                    Dietary needs &amp; allergies
                </h2>
                <p class="Profile__card-subtitle">Used to tailor recipe suggestions.</p>

                <form class="Profile__form" action="?/updateDietary" method="POST" use:enhance>
                    <fieldset class="Profile__chips">
                        <legend class="Profile__visually-hidden">Dietary needs and allergies</legend>
                        {#each dietaryOptions as option (option.id)}
                            <label class="Profile__chip">
                                <input
                                    type="checkbox"
                                    name="dietaryNeeds"
                                    value={option.id}
                                    checked={data.dietaryNeeds.includes(option.id)}
                                />
                                {option.label}
                            </label>
                        {/each}
                    </fieldset>

                    {#if form?.dietaryError}
                        <p class="error">
                            {form.dietaryError}
                        </p>
                    {/if}

                    {#if form?.dietarySuccess}
                        <p class="success" role="status">
                            {form.dietarySuccess}
                        </p>
                    {/if}

                    <div>
                        <button type="submit" class="btn" data-variant="primary">
                            Save preferences
                        </button>
                    </div>
                </form>
            </section>
        </div>

        <!-- Right column -->
        <div class="Profile__column">
            <!-- Notifications -->
            <section class="Profile__card">
                <h2 class="Profile__card-title">Notifications</h2>

                <label class="Profile__row">
                    <span class="Profile__row-text">
                        <strong>Use soon alerts</strong>
                        <span>Alert me when items are about to expire</span>
                    </span>
                    <span class="Profile__toggle-wrap">
                        <span class="Profile__toggle-label">{useSoonAlerts ? 'On' : 'Off'}</span>
                        <input type="checkbox" class="Profile__toggle" bind:checked={useSoonAlerts} />
                    </span>
                </label>

                <label class="Profile__row">
                    <span class="Profile__row-text">
                        <strong>Email reminders</strong>
                        <span>Weekly summary of what to use first</span>
                    </span>
                    <span class="Profile__toggle-wrap">
                        <span class="Profile__toggle-label">{emailReminders ? 'On' : 'Off'}</span>
                        <input type="checkbox" class="Profile__toggle" bind:checked={emailReminders} />
                    </span>
                </label>

                <div class="Profile__field Profile__field--spaced">
                    <label for="reminder-days">Remind me before expiry</label>
                    <select id="reminder-days" class="Profile__input Profile__select" bind:value={reminderDays}>
                        {#each reminderOptions as option (option.value)}
                            <option value={option.value}>{option.label}</option>
                        {/each}
                    </select>
                </div>
            </section>

            <!-- Security -->
            <section class="Profile__card">
                <h2 class="Profile__card-title">Security</h2>

                <div class="Profile__row">
                    <div class="Profile__row-text">
                        <strong>Password</strong>
                        <span>
                            Last changed:
                            <time datetime={security.passwordLastChanged}>
                                {formatDate(security.passwordLastChanged)}
                            </time>
                        </span>
                    </div>
                    <button type="button" class="btn" data-variant="tertiary" onclick={openPasswordDialog}>
                        Change password
                    </button>
                </div>

                <div class="Profile__row">
                    <div class="Profile__row-text">
                        <strong>Two-factor authentication</strong>
                        <span>Adds an extra step when you log in</span>
                    </div>
                    <span class="Profile__badge">Coming soon</span>
                </div>

                <p class="Profile__meta">
                    Last login:
                    <time datetime={security.lastLogin}>{formatDate(security.lastLogin)}</time>
                    · {security.lastLoginDevice}
                </p>
            </section>

            <!-- Privacy -->
            <section class="Profile__card">
                <header class="Profile__card-header">
                    <h2 class="Profile__card-title">Privacy</h2>
                    <a href="/privacy" class="Profile__link">Privacy policy</a>
                </header>

                <div class="Profile__row">
                    <div class="Profile__row-text">
                        <strong>Download my data</strong>
                        <span>Get a copy of your food records</span>
                    </div>
                    <button type="button" class="btn" data-variant="tertiary">Download</button>
                </div>

                <label class="Profile__row">
                    <span class="Profile__row-text">
                        <strong>Anonymised statistics</strong>
                        <span>Include my data in university statistics</span>
                    </span>
                    <span class="Profile__toggle-wrap">
                        <span class="Profile__toggle-label">{anonymisedStats ? 'On' : 'Off'}</span>
                        <input type="checkbox" class="Profile__toggle" bind:checked={anonymisedStats} />
                    </span>
                </label>
            </section>
        </div>
    </div>

    <!-- Account actions -->
    <section class="Profile__card Profile__actions">
        <h2 class="Profile__card-title">Account actions</h2>

        <div class="Profile__actions-row">
            <button type="button" class="btn" data-variant="tertiary">Log out</button>

            <div class="Profile__delete">
                <button type="button" class="btn" data-variant="danger">Delete account</button>
                <span>Permanently removes your account and food data.</span>
            </div>
        </div>
    </section>
</main>

<!-- Change password dialog -->
<dialog bind:this={passwordDialog} class="Profile__dialog">
    <form class="Profile__dialog-form" onsubmit={handlePasswordSubmit}>
        <header class="Profile__dialog-header">
            <h2>Change password</h2>
            <button type="button" class="Profile__dialog-close" onclick={closePasswordDialog}>
                <X size={20} />
                <span class="Profile__visually-hidden">Close</span>
            </button>
        </header>

        <div class="Profile__field">
            <label for="current-password">Current password</label>
            <div class="Profile__password">
                <input
                    id="current-password"
                    class="Profile__input"
                    type={showCurrent ? 'text' : 'password'}
                    autocomplete="current-password"
                    bind:value={currentPassword}
                />
                <button type="button" class="Profile__password-toggle" onclick={() => (showCurrent = !showCurrent)}>
                    {showCurrent ? 'Hide' : 'Show'}
                </button>
            </div>
        </div>

        <div class="Profile__field">
            <label for="new-password">New password</label>
            <div class="Profile__password">
                <input
                    id="new-password"
                    class="Profile__input"
                    type={showNew ? 'text' : 'password'}
                    autocomplete="new-password"
                    bind:value={newPassword}
                />
                <button type="button" class="Profile__password-toggle" onclick={() => (showNew = !showNew)}>
                    {showNew ? 'Hide' : 'Show'}
                </button>
            </div>
            <p class="Profile__hint">
                Use at least 8 characters. Passwords that are too common aren't allowed.
            </p>
        </div>

        <div class="Profile__field">
            <label for="confirm-password">Confirm new password</label>
            <div class="Profile__password">
                <input
                    id="confirm-password"
                    class="Profile__input"
                    class:Profile__input--error={passwordsMismatch}
                    type={showConfirm ? 'text' : 'password'}
                    autocomplete="new-password"
                    bind:value={confirmPassword}
                />
                <button type="button" class="Profile__password-toggle" onclick={() => (showConfirm = !showConfirm)}>
                    {showConfirm ? 'Hide' : 'Show'}
                </button>
            </div>
            {#if passwordsMismatch}
                <p class="error">
                    <CircleAlert size={16} />
                    Passwords don't match
                </p>
            {/if}
        </div>

        <div class="Profile__dialog-actions">
            <button type="submit" class="btn" data-variant="primary">Update password</button>
            <button type="button" class="btn" data-variant="tertiary" onclick={closePasswordDialog}>Cancel</button>
        </div>
    </form>
</dialog>

<style>
    .Profile {
        width: 100%;
        max-width: 1200px;
        margin-inline: auto;
        padding: 1.5rem 3rem;
    }

    .Profile__header {
        margin-bottom: 1.5rem;

        h1 {
            margin: 0 0 0.25rem;
        }

        p {
            margin: 0;
            color: #666;
            font-size: 0.875rem;
        }
    }

    .Profile__grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.5rem;
        align-items: start;
        margin-bottom: 1.5rem;
    }

    .Profile__column {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    /* Cards */
    .Profile__card {
        background: var(--colour-secondary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        padding: 1.25rem;
    }

    .Profile__card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;

        .Profile__card-title {
            margin: 0;
        }
    }

    .Profile__card-title {
        margin: 0 0 1rem;
        font-size: 1.125rem;
    }

    .Profile__card-title--tight {
        margin-bottom: 0.25rem;
    }

    .Profile__card-subtitle {
        margin: 0 0 0.75rem;
        font-size: 0.75rem;
    }

    /* Links & buttons */
    .Profile__link {
        padding: 0;
        background: none;
        border: none;
        color: var(--colour-text);
        font: inherit;
        font-size: 0.8rem;
        text-decoration: underline;
        text-decoration-color: var(--colour-green);
        text-underline-offset: 3px;
        cursor: pointer;
    }

    .Profile__badge {
        padding: 0.3rem 0.75rem;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        white-space: nowrap;
    }

    /* Account */
    .Profile__photo-row {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.25rem;
    }

    .Profile__photo {
        display: grid;
        place-items: center;
        width: 60px;
        height: 60px;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 50%;
        font-size: 0.75rem;
    }

    .Profile__form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .Profile__form-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem;
    }

    .Profile__field {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;

        label {
            font-size: 0.875rem;
        }
    }

    .Profile__field--spaced {
        margin-top: 0.85rem;
    }

    .Profile__input {
        width: 100%;
        padding: 0.6rem 0.75rem;
        background: #fff;
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        color: var(--colour-text);
        font: inherit;
        font-size: 0.875rem;
    }

    .Profile__input:focus-visible {
        outline: 2px solid var(--colour-green);
        outline-offset: 1px;
    }

    .Profile__input--error {
        border-color: var(--colour-red);
    }

    .Profile__select {
        cursor: pointer;
    }

    /* Impact stats */
    .Profile__stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem;
        margin: 0;
    }

    .Profile__stat {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 1rem 0.5rem;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        text-align: center;

        dd {
            margin: 0 0 0.25rem;
            font-size: 1.5rem;
            font-weight: 700;
        }

        dt {
            font-size: 0.75rem;
        }
    }

    /* Dietary chips */
    .Profile__chips {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem;
        margin: 0;
        padding: 0;
        border: none;
    }

    .Profile__chip {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        background: #fff;
        border: 1px solid var(--colour-border);
        border-radius: 6px;
        font-size: 0.875rem;
        cursor: pointer;

        input {
            width: 1rem;
            height: 1rem;
            margin: 0;
            accent-color: var(--colour-green);
        }
    }

    .Profile__chip:has(input:checked) {
        border: 2px solid var(--colour-green);
        font-weight: 600;
    }

    /* Setting rows */
    .Profile__row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 0.85rem 0;
        border-bottom: 1px solid var(--colour-border);
    }

    .Profile__row:first-of-type {
        padding-top: 0;
    }

    .Profile__row:last-child {
        padding-bottom: 0;
        border-bottom: none;
    }

    label.Profile__row {
        cursor: pointer;
    }

    .Profile__row-text {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        strong {
            font-size: 0.875rem;
        }

        span {
            font-size: 0.75rem;
        }
    }

    .Profile__meta {
        margin: 0.85rem 0 0;
        font-size: 0.75rem;
    }

    /* Toggle switch */
    .Profile__toggle-wrap {
        display: flex;
        align-items: center;
        gap: 0.6rem;
    }

    .Profile__toggle-label {
        font-size: 0.75rem;
        font-weight: 600;
    }

    .Profile__toggle {
        appearance: none;
        position: relative;
        flex-shrink: 0;
        width: 2.75rem;
        height: 1.5rem;
        margin: 0;
        background: var(--colour-primary);
        border: 1.5px solid var(--colour-text);
        border-radius: 999px;
        cursor: pointer;
        transition: background 0.15s ease;
    }

    .Profile__toggle::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 3px;
        width: 1rem;
        height: 1rem;
        background: #666;
        border-radius: 50%;
        transform: translateY(-50%);
        transition: left 0.15s ease, background 0.15s ease;
    }

    .Profile__toggle:checked {
        background: var(--colour-green);
        border-color: var(--colour-green);
    }

    .Profile__toggle:checked::before {
        left: calc(100% - 1rem - 3px);
        background: #fff;
    }

    .Profile__toggle:focus-visible {
        outline: 2px solid var(--colour-green);
        outline-offset: 2px;
    }

    /* Account actions */
    .Profile__actions-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .Profile__delete {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 0.75rem;
    }

    /* Change password dialog */
    .Profile__dialog {
        width: min(400px, calc(100% - 2rem));
        padding: 1.5rem;
        background: var(--colour-primary);
        border: 1px solid var(--colour-border);
        border-radius: 8px;
        color: var(--colour-text);
    }

    .Profile__dialog::backdrop {
        background: rgb(0 0 0 / 0.4);
    }

    .Profile__dialog-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .Profile__dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        h2 {
            margin: 0;
            font-size: 1.125rem;
        }
    }

    .Profile__dialog-close {
        display: grid;
        place-items: center;
        padding: 0.25rem;
        background: none;
        border: none;
        color: var(--colour-text);
        cursor: pointer;
    }

    .Profile__password {
        position: relative;

        .Profile__input {
            padding-right: 4rem;
        }
    }

    .Profile__password-toggle {
        position: absolute;
        top: 50%;
        right: 0.75rem;
        padding: 0;
        background: none;
        border: none;
        color: var(--colour-text);
        font: inherit;
        font-size: 0.75rem;
        text-decoration: underline;
        text-decoration-color: var(--colour-green);
        transform: translateY(-50%);
        cursor: pointer;
    }

    .Profile__hint {
        margin: 0;
        font-size: 0.75rem;
    }

    .Profile__dialog-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 0.5rem;
    }

    /* Hidden visually, still read by screen readers */
    .Profile__visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }

    @media (max-width: 768px) {
        .Profile {
            padding: 1.5rem 1rem;
        }

        .Profile__grid {
            grid-template-columns: 1fr;
        }
    }

    @media (max-width: 480px) {
        .Profile__form-row,
        .Profile__stats {
            grid-template-columns: 1fr;
        }

        .Profile__chips {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .Profile__delete {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
        }
    }
</style>
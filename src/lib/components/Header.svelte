<!--
    Description: Header component for the application, including navigation and user profile.
    Author: Jason Gubeen Sapikit
-->
<script lang="ts">
    import { page } from '$app/state';
    import { UserRound } from 'lucide-svelte';

    let { firstName }: { firstName: string } = $props();
    // let { firstName = 'Lina' }: { firstName?: string } = $props();

    const navItems = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Inventory', href: '/inventory' },
        { label: 'Meals', href: '/meals' },
        { label: 'Metrics', href: '/metrics' }
    ];
</script>

<header class="SiteHeader">
    <div class="SiteHeader__container">
        <a href="/dashboard" class="SiteHeader__brand">
            <span class="SiteHeader__logo">Logo</span>
        </a>

        <nav class="SiteHeader__nav">
            <ul class="SiteHeader__nav-list">
                {#each navItems as item}
                    <li class="SiteHeader__nav-item">
                        <a
                            href={item.href}
                            class="SiteHeader__nav-link"
                            data-current={page.url.pathname === item.href ? 'page' : undefined}
                        >
                            {item.label}
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>

        <div class="SiteHeader__profile">
            <a href="/profile" class="SiteHeader__avatar">
                <UserRound size={20}/>
            </a>
            <span class="SiteHeader__username">{firstName}</span>
        </div>
    </div>
</header>

<style>
    .SiteHeader {
        width: 100%;
        background: var(--colour-secondary);
    }

    .SiteHeader__container {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.5rem;
        max-width: 1200px;
        margin-inline: auto;
        padding: 0.75rem 3rem;
    }

    .SiteHeader__logo {
        display: inline-block;
        padding: 0.5rem 1.5rem;
        background: var(--colour-green);
        color: white;
        border-radius: 4px;
        font-weight: 700;
    }

    .SiteHeader__nav {
        justify-self: center;
    }

    .SiteHeader__nav-list {
        display: flex;
        align-items: center;
        gap: 2rem;
    }

    .SiteHeader__nav-link {
        color: var(--colour-text);
        text-decoration: none;
        font-size: 0.9rem;
    }

    .SiteHeader__nav-link:hover {
        color: var(--colour-green);
    }

    .SiteHeader__nav-link[data-current="page"] {
        font-weight: 700;
        text-decoration: underline;
        text-underline-offset: 5px;
    }

    .SiteHeader__profile {
        justify-self: end;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .SiteHeader__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        background: white;
        border-radius: 50%;
        color: var(--colour-text);
    }

    /* Removes text decoration on hover */
    .SiteHeader__avatar:hover {
        color: var(--colour-text);
    }

    .SiteHeader__username {
        font-size: 0.875rem;
    }

    @media (max-width: 768px) {
        .SiteHeader__container {
            grid-template-columns: 1fr auto;
            padding: 1rem;
            row-gap: 1rem;
        }

        .SiteHeader__nav {
            grid-column: 1 / -1;
            grid-row: 2;
            justify-self: center;
        }

        .SiteHeader__nav-list {
            gap: 1.25rem;
            flex-wrap: wrap;
            justify-content: center;
        }
    }
</style>
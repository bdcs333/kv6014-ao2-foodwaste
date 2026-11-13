import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    return {
        firstName: 'John',
        totalItems: 42
    };
};


// 1. Identify the authenticated user

// 2. Retrieve their inventory from Supabase

// 3. Calculate expiry statuses and counters

// 4. Return the dashboard data
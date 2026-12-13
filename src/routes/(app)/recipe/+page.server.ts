/**
 * @fileoverview This file contains the server-side logic for the recipe page.
 * @author Jason Gubeen Sapikit
 */


/**
 * @fileoverview Server-side logic for the meals page,
 * including inventory and dietary preference retrieval.
 * @author Jason Gubeen Sapikit
 */

import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getFoodStatus } from '$lib/inventory/utils';

export const load: PageServerLoad = async ({ locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    // Retrieve active inventory items ordered by expiry date
    const { data: items, error: inventoryError } =
        await locals.supabase
            .from('inventory_items')
            .select('id, name, category, quantity, expiry_date')
            .eq('user_id', user.id)
            .eq('item_status', 'active')
            .order('expiry_date', { ascending: true });

    if (inventoryError) {
        console.error(inventoryError);
        error(500, 'Unable to retrieve ingredients.');
    }

    // Map inventory records and exclude expired items
    const ingredients = items.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        expiryDate: item.expiry_date,
        status: getFoodStatus(item.expiry_date)
    })).filter((item) => item.status !== 'expired');

    // Retrieve dietary preferences
    const { data: preferences, error: preferencesError } =
        await locals.supabase
            .from('user_preferences')
            .select('dietary_needs')
            .eq('user_id', user.id)
            .maybeSingle();

    if (preferencesError) {
        console.error(preferencesError);
        error(500, 'Unable to retrieve dietary preferences.');
    }

    return {
        ingredients,
        totalItems: items.length,
        dietaryNeeds: preferences?.dietary_needs ?? []
    };
};

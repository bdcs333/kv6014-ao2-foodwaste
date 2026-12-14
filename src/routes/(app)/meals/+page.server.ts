/**
 * @fileoverview This file contains the server-side logic for the recipe page.
 * @author Jason Gubeen Sapikit
 */
import { error, redirect } from '@sveltejs/kit';
import { getFoodStatus } from '$lib/inventory/utils';
import type { PageServerLoad } from './$types';
import type { InventoryItem } from '$lib/inventory/types';

export const load: PageServerLoad = async ({ locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    // Retrieve active inventory items
    const { data, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('item_status', 'active')
        .order('expiry_date', { ascending: true });

    if (inventoryError) {
        console.error('Failed to retrieve inventory:', inventoryError);
        error(500, 'Unable to retrieve inventory');
    }

    const items: InventoryItem[] = data.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        wasteType: item.waste_type,
        expiryDate: item.expiry_date,
        itemStatus: item.item_status,
        status: getFoodStatus(item.expiry_date)
    }));

    // Exclude expired ingredients from recipe generation
    const ingredients = items.filter(
        (item) => item.status !== 'expired'
    );

    // Retrieve dietary preferences
    const { data: preferences, error: preferencesError } =
        await locals.supabase
            .from('user_preferences')
            .select('dietary_needs')
            .eq('user_id', user.id)
            .maybeSingle();

    if (preferencesError) {
        console.error('Failed to retrieve preferences:', preferencesError);
        error(500, 'Unable to retrieve dietary preferences');
    }

    return {
        ingredients,
        totalItems: items.length,
        dietaryNeeds: preferences?.dietary_needs ?? []
    };
};
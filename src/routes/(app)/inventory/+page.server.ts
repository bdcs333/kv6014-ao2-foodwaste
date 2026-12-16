/**
 * @fileoverview Server-side logic for the inventory page, including user authentication and inventory data retrieval.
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

    const { data, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('user_id', user.id) // retrieves current user items
        .eq('item_status', 'active') //selects active items (excludes consumed and discarded items)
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

    return { items };
};
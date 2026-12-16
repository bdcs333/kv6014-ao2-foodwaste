/**
 * @fileoverview Server-side logic for the dashboard page, including user authentication and inventory data retrieval.
 * @author Jason Gubeen Sapikit
 */
import type { InventoryItem } from '$lib/inventory/types';
import { getFoodStatus } from '$lib/inventory/utils';
import type { PageServerLoad } from './$types';
import { error, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();
    
    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('user_id', user.id)
        .order('expiry_date', { ascending: true });

    if (inventoryError) {
        console.error('Failed to retrieve inventory:', inventoryError);
        error(500, 'Unable to retrieve inventory');
    }

    const consumedItems = data.filter(
        item => item.item_status === 'consumed'
    );

    const discardedItems = data.filter(
        item => item.item_status === 'discarded'
    );

    const activeItems = data.filter(
        item => item.item_status === 'active'
    );

    const items: InventoryItem[] = activeItems.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        wasteType: item.waste_type,
        expiryDate: item.expiry_date,
        itemStatus: item.item_status,
        status: getFoodStatus(item.expiry_date)
    }));

    // Summary counters
    const totalItems = items.length;

    const notExpiredItems = items.filter( item => item.status !== 'expired' );

    const expiringFood = items.filter( item => item.status === 'expiring' ).length;

    const expiringToday = items.filter( item => item.status === 'expiring_today' ).length;

    const usedBeforeExpiry = consumedItems.filter(
        item =>
            item.completed_at &&
            new Date(item.completed_at)
                .toISOString()
                .slice(0, 10) <= item.expiry_date
    ).length;

    const completedItems =
        consumedItems.length + discardedItems.length;

    const progress = completedItems > 0
        ? Math.round((usedBeforeExpiry / completedItems) * 100)
        : 0;

    return { items, totalItems, expiringFood, expiringToday, notExpiredItems, progress, completedItems, consumedItems, discardedItems, usedBeforeExpiry };
};


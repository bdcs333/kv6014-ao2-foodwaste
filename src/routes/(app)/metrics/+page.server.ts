/**
 * @fileoverview Server-side logic for the metrics page, including user authentication and inventory data retrieval for statistical analysis.
 * @author Jason Gubeen Sapikit
 */
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data: items, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('user_id', user.id);

    if (inventoryError) {
        error(500, 'Unable to retrieve metrics');
    }

    const consumedItems = items.filter(
        item => item.item_status === 'consumed'
    );

    const discardedItems = items.filter(
        item => item.item_status === 'discarded'
    );

    const activeItems = items.filter(
        item => item.item_status === 'active'
    );

    const usedBeforeExpiry = consumedItems.filter(
        item => item.completed_at &&
            new Date(item.completed_at).toISOString().slice(0, 10)
                <= item.expiry_date
    ).length;

    const completedItems =
        consumedItems.length + discardedItems.length;

    const progress = completedItems > 0
        ? Math.round((usedBeforeExpiry / completedItems) * 100)
        : 0;

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const weeklyWaste = [];

    for (let i = 0; i < 4; i++) {
        const start = new Date(today);
        start.setUTCDate(today.getUTCDate() - 27 + i * 7);

        const end = new Date(start);
        end.setUTCDate(start.getUTCDate() + 7);

        const count = discardedItems.filter(item => {
            if (!item.completed_at) return false;

            const completedDate = new Date(item.completed_at);

            return completedDate >= start && completedDate < end;
        }).length;

        weeklyWaste.push({
            label: `Week ${i + 1}`,
            count
        });
    }
    
    const categoryCounts: Record<string, number> = {};

    for (const item of discardedItems) {
        const category = item.category;

        if (categoryCounts[category] === undefined) {
            categoryCounts[category] = 0;
        }

        categoryCounts[category]++;
    }

    const mostWastedCategories = Object.entries(categoryCounts)
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4);
    

    return {
        totalItems: items.length,
        usedBeforeExpiry,
        wastedItems: discardedItems.length,
        currentItems: activeItems.length,
        completedItems,
        progress,
        weeklyWaste,
        mostWastedCategories
    };
};
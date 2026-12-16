/**
 * @fileoverview Server-side logic for managing individual inventory items, including retrieval, status updates, and deletion.
 * @author Jason Gubeen Sapikit
 */
import { error, fail, redirect } from "@sveltejs/kit";
import { getFoodStatus, getDaysRemaining } from "$lib/inventory/utils";
import type { InventoryItem, ItemStatus } from "$lib/inventory/types";
import type { Actions, PageServerLoad, RequestEvent } from './$types';

export const load: PageServerLoad = async({ params, locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('id', params.id)
        .eq('user_id', user.id) // retrieves current user items
        .eq('item_status', 'active')
        .maybeSingle();

    if (inventoryError) {
        console.error('Failed to retrieve inventory:', inventoryError);
        error(500, 'Unable to retrieve inventory');
    }

    if (!data) {
        error(404, 'Food item is not found');
    }

    const item: InventoryItem = {
        id: data.id,
        name: data.name,
        category: data.category,
        quantity: data.quantity,
        wasteType: data.waste_type,
        expiryDate: data.expiry_date,
        itemStatus: data.item_status,
        status: getFoodStatus(data.expiry_date)
    };

    return {
        item,
        daysRemaining: getDaysRemaining(item.expiryDate)
    }
}

async function completeItem(
    { params, locals }: RequestEvent,
    status: Exclude<ItemStatus, 'active'>
) {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data, error: updateError } = await locals.supabase
        .from('inventory_items')
        .update({
            item_status: status,
            completed_at: new Date().toISOString()
        })
        .eq('id', params.id)
        .eq('user_id', user.id)
        .eq('item_status', 'active')
        .select('id')
        .maybeSingle();

    if (updateError) {
        console.error('Failed to complete item:', updateError);

        return fail(500, {
            message: 'Unable to update item. Please try again.'
        });
    }

    if (!data) {
        return fail(404, {
            message: 'Food item not found or no longer active.'
        });
    }

    redirect(303, '/inventory');
}

export const actions: Actions = {
    markUsed: async (event) => {
        return completeItem(event, 'consumed');
    },

    markDiscarded: async (event) => {
        return completeItem(event, 'discarded');
    },

    deleteItem: async ({ params, locals }) => {
        const { data: { user }, error: authError } =
            await locals.supabase.auth.getUser();

        if (authError || !user) {
            redirect(303, '/login');
        }

        const { data, error: deleteError } = await locals.supabase
            .from('inventory_items')
            .delete()
            .eq('id', params.id)
            .eq('user_id', user.id)
            .eq('item_status', 'active')
            .select('id')
            .maybeSingle();

        if (deleteError) {
            console.error('Failed to delete item:', deleteError);

            return fail(500, {
                message: 'Unable to delete item. Please try again.'
            });
        }

        if (!data) {
            return fail(404, {
                message: 'Food item not found or no longer active.'
            });
        }

        redirect(303, '/inventory');
    }
};
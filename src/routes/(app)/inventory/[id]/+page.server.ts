import { error, redirect } from "@sveltejs/kit";
import { getFoodStatus, getDaysRemaining } from "$lib/inventory/utils";
import type { InventoryItem } from "$lib/inventory/types";
import type { PageServerLoad } from "./$types";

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
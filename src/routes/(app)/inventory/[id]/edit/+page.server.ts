/**
 * @fileoverview Server-side logic for editing an existing inventory item, including form validation and database updates.
 * @author Jason Gubeen Sapikit
 */
import { error, fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { foodItemSchema } from '$lib/inventory/schema';
import type { Actions, PageServerLoad } from './$types';

// retrieve and populate the fields with the existing item
export const load: PageServerLoad = async ({ params, locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data, error: inventoryError } = await locals.supabase
        .from('inventory_items')
        .select('*')
        .eq('id', params.id)
        .eq('user_id', user.id)
        .eq('item_status', 'active')
        .maybeSingle();

    if (inventoryError) {
        console.error('Failed to retrieve item:', inventoryError);
        error(500, 'Unable to retrieve item');
    }

    if (!data) {
        error(404, 'Food item not found');
    }

    const item = {
        id: data.id,
        name: data.name,
        category: data.category,
        wasteType: data.waste_type,
        quantity: data.quantity,
        expiryDate: data.expiry_date
    };

    return { item };
};

// using update() instead of insert()
export const actions: Actions = {
    default: async ({ request, locals, params }) => {
        const { data: { user }, error: authError } =
            await locals.supabase.auth.getUser();

        if (authError || !user) {
            redirect(303, '/login');
        }

        const formData = await request.formData();

        const values = {
            product: String(formData.get('product') ?? ''),
            category: String(formData.get('category') ?? ''),
            wasteGroup: String(formData.get('wasteGroup') ?? ''),
            quantity: String(formData.get('quantity') ?? ''),
            expiryDate: String(formData.get('expiryDate') ?? '')
        };

        const result = foodItemSchema.safeParse(values);

        if (!result.success) {
            const { fieldErrors } = z.flattenError(result.error);

            return fail(400, {
                errors: fieldErrors,
                values
            });
        }

        const { product, category, wasteGroup, quantity, expiryDate } =
            result.data;

        const { data, error: updateError } = await locals.supabase
            .from('inventory_items')
            .update({
                name: product,
                category,
                waste_type: wasteGroup,
                quantity,
                expiry_date: expiryDate
            })
            .eq('id', params.id)
            .eq('user_id', user.id)
            .eq('item_status', 'active')
            .select('id')
            .maybeSingle();

        if (updateError) {
            console.error('Failed to update inventory item:', updateError);

            return fail(500, {
                message: 'Unable to update item. Please try again.',
                values
            });
        }

        if (!data) {
            return fail(404, {
                message: 'Food item not found or no longer active.',
                values
            });
        }

        redirect(303, `/inventory/${params.id}`);
    }
};
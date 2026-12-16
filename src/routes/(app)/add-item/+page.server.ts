/**
 * @fileoverview Server-side logic for adding a new inventory item, including form validation and database insertion.
 * @author Jason Gubeen Sapikit
 */
import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { foodItemSchema } from '$lib/inventory/schema';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals }) => {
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

        const { error } = await locals.supabase
            .from('inventory_items')
            .insert({
                user_id: user.id,
                name: product,
                category,
                waste_type: wasteGroup,
                quantity,
                expiry_date: expiryDate
            });

        if (error) {
            console.error('Failed to add inventory item:', error);

            return fail(500, {
                message: 'Unable to add item. Please try again.',
                values
            });
        }

        redirect(303, '/inventory');
    }
};
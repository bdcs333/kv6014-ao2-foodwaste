
/**
 * @fileoverview Server logic for recipe recommendations.
 * @author Jason Gubeen Sapikit
 */

import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

import { generateRecipes } from '$lib/recipes/ai.server';
import { getFoodStatus } from '$lib/inventory/utils';

import type { InventoryItem } from '$lib/inventory/types';
import { dietaryOptions } from '$lib/profile/constants';
import type { DietaryNeeds } from '$lib/profile/constants';

export const load: PageServerLoad = async ({ locals }) => {
    const {
        data: { user },
        error: authError
    } = await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }
};

export const actions: Actions = {
    default: async ({ locals }) => {
        const {
            data: { user },
            error: authError
        } = await locals.supabase.auth.getUser();

        if (authError || !user) {
            redirect(303, '/login');
        }

        // Retrieve active inventory items
        const {
            data: inventoryData,
            error: inventoryError
        } = await locals.supabase
            .from('inventory_items')
            .select('*')
            .eq('user_id', user.id)
            .eq('item_status', 'active')
            .order('expiry_date', { ascending: true });

        if (inventoryError) {
            console.error(inventoryError);

            return fail(500, {
                message: 'Unable to retrieve inventory.'
            });
        }

        const inventory: InventoryItem[] = inventoryData.map(item => ({
            id: item.id,
            name: item.name,
            category: item.category,
            quantity: item.quantity,
            expiryDate: item.expiry_date,
            wasteType: item.waste_type,
            itemStatus: item.item_status,
            status: getFoodStatus(item.expiry_date)
        }));

        // Exclude expired ingredients
        const eligibleIngredients = inventory.filter(
            item => item.status !== 'expired'
        );

        if (eligibleIngredients.length === 0) {
            return fail(400, {
                message: 'No eligible ingredients are available.'
            });
        }

        // Retrieve dietary preferences
        const {
            data: preferences,
            error: preferencesError
        } = await locals.supabase
            .from('user_preferences')
            .select('dietary_needs')
            .eq('user_id', user.id)
            .maybeSingle();

        if (preferencesError) {
            console.error(preferencesError);

            return fail(500, {
                message: 'Unable to retrieve dietary preferences.'
            });
        }

        const dietaryNeeds: DietaryNeeds[] = dietaryOptions
            .filter(option =>
                (preferences?.dietary_needs ?? []).includes(option.id)
            )
            .map(option => option.id);

        try {
            // Generate recipes using Gemini
            const result = await generateRecipes(
                eligibleIngredients,
                dietaryNeeds
            );

            console.log('Eligible ingredients:', eligibleIngredients);
            console.log('Dietary needs:', dietaryNeeds);
            console.log('Gemini response:', JSON.stringify(result, null, 2));

            // Validate inventory references
            const validIds = new Set(
                eligibleIngredients.map(item => item.id)
            );

            for (const recipe of result.recipes) {
                for (const ingredient of recipe.ingredients) {
                    if (
                        ingredient.inventoryItemId !== null &&
                        !validIds.has(ingredient.inventoryItemId)
                    ) {
                        ingredient.inventoryItemId = null;
                    }
                }
            }

            // Remove recipes that use no inventory ingredients
            const recipes = result.recipes.filter(recipe =>
                recipe.ingredients.some(
                    ingredient => ingredient.inventoryItemId !== null
                )
            );

            console.log('Original recipe count:', result.recipes.length);
            console.log('Filtered recipe count:', recipes.length);

            // Identify near-expiry inventory items
            const nearExpiryIds = new Set(
                eligibleIngredients
                    .filter(item =>
                        item.status === 'expiring_today' ||
                        item.status === 'expiring'
                    )
                    .map(item => item.id)
            );

            // Prioritise recipes using near-expiry ingredients
            recipes.sort((a, b) => {
                const aCount = new Set(
                    a.ingredients
                        .map(ingredient => ingredient.inventoryItemId)
                        .filter(id => id !== null && nearExpiryIds.has(id))
                ).size;

                const bCount = new Set(
                    b.ingredients
                        .map(ingredient => ingredient.inventoryItemId)
                        .filter(id => id !== null && nearExpiryIds.has(id))
                ).size;

                return bCount - aCount;
            });

            return {
                success: true,
                recipes,
                inventory: eligibleIngredients
            };

        } catch (error) {
            console.error('Recipe generation failed:', error);

            if (
                error instanceof Error &&
                'status' in error &&
                error.status === 503
            ) {
                return fail(503, {
                    message: 'Recipe generation is temporarily unavailable. Please try again shortly.'
                });
            }
            
            return fail(500, {
                message: 'Unable to generate recipes. Please try again.'
            });
        }
    }
};

/**
 * @fileoverview This file contains the server-side logic for the profile page,
 * and handling form submissions for updating account information and dietary preferences.
 * @author Jason Gubeen Sapikit
 */
import { error, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { accountSchema } from '$lib/auth/schema';
import { dietarySchema } from '$lib/profile/schema';

export const load: PageServerLoad = async ({ locals }) => {
    const { data: { user }, error: authError } =
        await locals.supabase.auth.getUser();

    if (authError || !user) {
        redirect(303, '/login');
    }

    const { data: preferences, error: preferencesError } =
        await locals.supabase
            .from('user_preferences')
            .select('dietary_needs')
            .eq('user_id', user.id)
            .maybeSingle();

    if (preferencesError) {
        console.error(preferencesError);
        error(500, 'Unable to retrieve dietary preferences');
    }

    return {
        user: {
            firstName: user.user_metadata?.first_name ?? '',
            lastName: user.user_metadata?.last_name ?? '',
            email: user.email ?? ''
        },
        dietaryNeeds: preferences?.dietary_needs ?? []
    };
};

export const actions: Actions = {
    updateAccount: async ({ request, locals }) => {
        const { data: { user }, error: authError } =
            await locals.supabase.auth.getUser();

        if (authError || !user) {
            redirect(303, '/login');
        }

        const formData = await request.formData();

        const result = accountSchema.safeParse({
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName')
        });

        if (!result.success) {
            return fail(400, {
                accountError: 'Please enter valid names.'
            });
        }

        const { error: updateError } =
            await locals.supabase.auth.updateUser({
                data: {
                    first_name: result.data.firstName,
                    last_name: result.data.lastName
                }
            });

        if (updateError) {
            return fail(500, {
                accountError: 'Unable to update account.'
            });
        }

        return {
            accountSuccess: 'Account updated successfully.'
        };
    },

    updateDietary: async ({ request, locals }) => {
        const { data: { user }, error: authError } =
            await locals.supabase.auth.getUser();

        if (authError || !user) {
            redirect(303, '/login');
        }

        const formData = await request.formData();

        const result = dietarySchema.safeParse(
            formData.getAll('dietaryNeeds')
        );

        if (!result.success) {
            return fail(400, {
                dietaryError: 'Invalid dietary preferences.'
            });
        }

        const { error: updateError } =
            await locals.supabase
                .from('user_preferences')
                .upsert({
                    user_id: user.id,
                    dietary_needs: [...new Set(result.data)],
                    updated_at: new Date().toISOString()
                }, {
                    onConflict: 'user_id'
                });

        if (updateError) {
            return fail(500, {
                dietaryError: 'Unable to save preferences.'
            });
        }

        return {
            dietarySuccess: 'Dietary preferences saved.'
        };
    }
};
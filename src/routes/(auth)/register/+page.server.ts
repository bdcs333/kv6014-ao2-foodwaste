
import { fail, redirect } from '@sveltejs/kit';
import { registerSchema } from '$lib/schemas/auth';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();

        const result = registerSchema.safeParse({
            firstName: formData.get('first-name'),
            lastName: formData.get('last-name'),
            email: formData.get('email'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirm-password')
        });

        if (!result.success) {
            return fail(400, {
                message: result.error.issues[0].message
            });
        }

        const { firstName, lastName, email, password } = result.data;

        const { data, error } = await locals.supabase.auth.signUp({
            email: email.trim().toLowerCase(),
            password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName
                }
            }
        });

        if (error) {
            return fail(400, {
                message: 'Unable to create account. Please try again.'
            });
        }

        if (data.session) {
            redirect(303, '/dashboard');
        }

        return {
            success: true,
            message: 'Please check your email to confirm your account.'
        };
    }
};

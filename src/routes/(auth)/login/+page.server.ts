/**
 * @fileoverview Server-side logic for the login page, including form validation and user authentication.
 * @author Jason Gubeen Sapikit
 */
import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { loginSchema } from '$lib/auth/schema';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();

        const values = {
            email: String(formData.get('email') ?? ''),
            password: String(formData.get('password') ?? '')
        };

        const result = loginSchema.safeParse(values);

        if (!result.success) {
            const { fieldErrors } = z.flattenError(result.error);

            return fail(400, {
                errors: {
                    email: fieldErrors.email?.[0],
                    password: fieldErrors.password?.[0]
                },
                values: {
                    email: values.email
                }
            });
        }

        const { email, password } = result.data;

        const { error } = await locals.supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password
        });

        if (error) {
            return fail(400, {
                message: 'Invalid email or password.',
                values: {
                    email
                }
            });
        }

        redirect(303, '/dashboard');
    }
};
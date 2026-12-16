/**
 * @fileoverview Server-side logic for the registration page, including form validation and user account creation.
 * @author Jason Gubeen Sapikit
 */
import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { registerSchema } from '$lib/auth/schema';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();

        const values = {
            firstName: String(formData.get('first-name') ?? ''),
            lastName: String(formData.get('last-name') ?? ''),
            email: String(formData.get('email') ?? ''),
            password: String(formData.get('password') ?? ''),
            confirmPassword: String(formData.get('confirm-password') ?? '')
        };

        const result = registerSchema.safeParse(values);

        if (!result.success) {
            const { fieldErrors } = z.flattenError(result.error);

            return fail(400, {
                errors: {
                    firstName: fieldErrors.firstName?.[0],
                    lastName: fieldErrors.lastName?.[0],
                    email: fieldErrors.email?.[0],
                    password: fieldErrors.password?.[0],
                    confirmPassword: fieldErrors.confirmPassword?.[0]
                },
                values: {
                    firstName: values.firstName,
                    lastName: values.lastName,
                    email: values.email
                }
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

        // checks if user already exists or if there was another error during the sign-up process
        if (error) {
            console.error('Supabase registration error:', {
                message: error.message,
                code: error.code,
                status: error.status
            });

            if (error.code === 'user_already_exists') {
                return fail(400, {
                    errors: {
                        email: 'An account with this email already exists.'
                    },
                    values: {
                        firstName,
                        lastName,
                        email
                    }
                });
            }

            return fail(400, {
                message: 'Unable to create account. Please try again.',
                values: {
                    firstName,
                    lastName,
                    email
                }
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
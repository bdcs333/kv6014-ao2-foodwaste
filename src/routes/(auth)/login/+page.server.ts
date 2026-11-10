
import { fail, redirect } from '@sveltejs/kit';
import { loginSchema } from '$lib/schemas/auth';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const formData = await request.formData();

        const result = loginSchema.safeParse({
            email: formData.get('email'),
            password: formData.get('password')
        });

        if (!result.success) {
            return fail(400, {
                message: result.error.issues[0].message
            });
        }

        const { email, password } = result.data;

        const { error } = await locals.supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password
        });

        if (error) {
            return fail(400, {
                message: 'Invalid email or password.'
            });
        }

        redirect(303, '/dashboard');
    }
};

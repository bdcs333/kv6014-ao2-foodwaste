import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    const {
        data: { user },
        error
    } = await locals.supabase.auth.getUser();

    if (error || !user) {
        redirect(307, '/login');
    }

    redirect(307, '/dashboard');
};
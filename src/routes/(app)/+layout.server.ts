// import { redirect } from '@sveltejs/kit';
// import type { LayoutServerLoad } from './$types';

export const load = async ({ locals }) => {
    const { data: { user }, error } = await locals.supabase.auth.getUser();

    if (error) throw error;

    const firstName = user?.user_metadata.first_name;

    return {
        firstName: typeof firstName === 'string' ? firstName : ''
    };
};

// export const load: LayoutServerLoad = async ({ locals }) => {
//     const { data, error } = await locals.supabase.auth.getClaims();

//     if (error || !data?.claims?.sub) {
//         redirect(303, '/login');
//     }

//     return {
//         userId: data.claims.sub
//     };
// };

// temporary implementation to allow the app to run without authentication
import { redirect } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ parent }) => {
	const { claims } = await parent();   // get login info from the main layout
	if (!claims) redirect(303, '/login'); // not logged in → go to login
};
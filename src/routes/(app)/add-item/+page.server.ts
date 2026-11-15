// temporary implementation just to get the form working. Will be replaced with Supabase integration later.
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		// Temporary: inspect submitted values
		console.log(Object.fromEntries(formData));

		// TODO: Add server-side validation and Supabase later
		return { received: true };
	}
};

// Shared shapes used by the Add item page and (later) the backend.
// When the Supabase tables exist, make these match the table columns.

export interface Product {
	id: number;
	name: string;
	category: string;
	wasteGroup: string;
}

// What the form sends when the user clicks "Save item".
export interface NewItem {
	productId: number;
	quantity: number;
	expiryDate: string; // 'YYYY-MM-DD' - the format date inputs give and Postgres expects
}
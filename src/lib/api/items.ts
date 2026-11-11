// Data layer for items. The page only ever calls these functions,
// so connecting the real backend means changing this file only.
 
import type { NewItem, Product } from '$lib/types';
 
// ---- MOCK DATA (delete when the backend is connected) ----
const MOCK_PRODUCTS: Product[] = [
	{ id: 1, name: 'Milk (semi-skimmed, 1L)', category: 'Dairy', wasteGroup: 'Chilled' },
	{ id: 2, name: 'Cheddar cheese', category: 'Dairy', wasteGroup: 'Chilled' },
	{ id: 3, name: 'Greek yoghurt', category: 'Dairy', wasteGroup: 'Chilled' },
	{ id: 4, name: 'Bananas', category: 'Fruit', wasteGroup: 'Fresh produce' },
	{ id: 5, name: 'Apples', category: 'Fruit', wasteGroup: 'Fresh produce' },
	{ id: 6, name: 'Spinach', category: 'Vegetables', wasteGroup: 'Fresh produce' },
	{ id: 7, name: 'Chicken breast', category: 'Meat', wasteGroup: 'Chilled' },
	{ id: 8, name: 'Sliced bread', category: 'Bakery', wasteGroup: 'Ambient' },
	{ id: 9, name: 'Eggs (6)', category: 'Dairy', wasteGroup: 'Chilled' }
];
 
// Pretend network delay so loading states behave like the real thing.
const fakeDelay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));
// ------------------------------------------------------------
 
export async function searchProducts(query: string): Promise<Product[]> {
	await fakeDelay();
 
	// TODO(backend): replace with a Supabase query, e.g.
	// const { data, error } = await supabase
	//   .from('products')
	//   .select('id, name, category, waste_group')
	//   .ilike('name', `%${query}%`)
	//   .limit(8);
	const q = query.trim().toLowerCase();
	return MOCK_PRODUCTS.filter((product) => product.name.toLowerCase().includes(q)).slice(0, 8);
}
 
export async function saveItem(item: NewItem): Promise<void> {
	await fakeDelay();
 
	// TODO(backend): replace with a Supabase insert, e.g.
	// const { error } = await supabase.from('items').insert({
	//   product_id: item.productId,
	//   quantity: item.quantity,
	//   expiry_date: item.expiryDate
	// });
	// if (error) throw error;
	console.log('saveItem (mock) received:', item);
}
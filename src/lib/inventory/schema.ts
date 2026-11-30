import { z } from 'zod';

// Define the schema for a food item
export const foodItemSchema = z.object({
    product: z.string().trim().min(1, 'Product name is required').max(100, 'Product name must be at most 100 characters'),
    category: z.enum(['dairy', 'fruit', 'vegetables', 'meat', 'bakery', 'seafood', 'beverages', 'snacks', 'other'],
        { error: 'Please select a valid category' }
    ),
    wasteGroup: z.enum(['recyclable', 'general'],
        { error: 'Please select a valid waste group' }
    ),
    quantity: z.coerce.number().int().min(1, 'Quantity must be at least 1').max(1000, 'Quantity is too large'),
    expiryDate: z.iso.date('Please provide a valid expiry date')
});

export type FoodItemInput = z.infer<typeof foodItemSchema>;
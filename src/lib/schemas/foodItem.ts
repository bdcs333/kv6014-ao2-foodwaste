import { z } from 'zod';

// Define the schema for a food item
export const foodItemSchema = z.object({
    name: z.string().trim().min(1, 'Food item name is required'),
    category: z.enum(['dairy', 'fruit', 'vegetables', 'meat', 'bakery', 'seafood', 'beverages', 'snacks', 'other']),
    wasteGroup: z.enum(['recyclable', 'general']),
    quantity: z.coerce.number().int().min(1),
    expiryDate: z.iso.date()
});

export type FoodItemInput = z.infer<typeof foodItemSchema>;
/**
 * @fileoverview Encures the data returned from the Gemini API for recipe generation adheres to the expected schema.
 * @author Jason Gubeen Sapikit
 */

import { z } from 'zod';
import { RECIPE_COUNT } from './constants';

export const ingredientSchema = z.object({
    name: z.string().min(1),
    amount: z.string().min(1),
    inventoryItemId: z.string().nullable()
});

export const recipeSchema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().min(1).max(200),
    prepTime: z.number().int().nonnegative(),
    cookTime: z.number().int().nonnegative(),
    servings: z.number().int().positive(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    ingredients: z.array(ingredientSchema).min(1),
    instructions: z.array(z.string().min(1)).min(1),
    recommendationReason: z.string().min(1).max(250)
});

export const recipeResponseSchema = z.object({
    recipes: z.array(recipeSchema).min(1).max(RECIPE_COUNT)
});

// Export TypeScript types for the schemas
export type RecipeIngredient = z.infer<typeof ingredientSchema>;
export type Recipe = z.infer<typeof recipeSchema>;
export type RecipeResponse = z.infer<typeof recipeResponseSchema>;
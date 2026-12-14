/**
 * @fileoverview Server logic for AI content generation using Google Gemini API.
 * @author Jason Gubeen Sapikit
 */

import { GoogleGenAI } from '@google/genai';
import { GEMINI_API_KEY, GEMINI_MODEL } from '$env/static/private';
import { z } from 'zod';

import { RECIPE_SYSTEM_PROMPT } from './constants';
import { recipeResponseSchema, type RecipeResponse } from './schema';

import type { InventoryItem } from '$lib/inventory/types';
import type { DietaryNeeds } from '$lib/profile/constants';

const ai = new GoogleGenAI({
    apiKey: GEMINI_API_KEY
});

export async function generateRecipes(
    inventory: InventoryItem[],
    dietaryNeeds: DietaryNeeds[]
): Promise<RecipeResponse> {

    const ingredients = inventory
        .filter(item => item.status !== 'expired' && item.itemStatus === 'active')
        .map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            category: item.category,
            expiryDate: item.expiryDate,
            status: item.status
        }));

    if (ingredients.length === 0) {
        throw new Error('No eligible ingredients available');
    }

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: JSON.stringify({
            inventory: ingredients,
            dietaryNeeds
        }),
        config: {
            systemInstruction: RECIPE_SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseJsonSchema: z.toJSONSchema(recipeResponseSchema)
        }
    });

    if (!response.text) {
        throw new Error('Empty AI response');
    }

    const result = recipeResponseSchema.safeParse(
        JSON.parse(response.text)
    );

    if (!result.success) {
        console.error(result.error);
        throw new Error('Invalid recipe response');
    }

    return result.data;
}
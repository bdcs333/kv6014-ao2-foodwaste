import { json } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { generateRecipes } from '$lib/recipes/ai.server';
import type { InventoryItem } from '$lib/inventory/types';

export const GET = async () => {
    if (!dev) {
        return json({ error: 'Not found' }, { status: 404 });
    }

    const inventory: InventoryItem[] = [
        {
            id: 'item-001',
            name: 'Chicken breast',
            category: 'meat',
            quantity: 2,
            expiryDate: '2026-12-14',
            status: 'expiring',
            itemStatus: 'active',
            wasteType: 'general'
        },
        {
            id: 'item-002',
            name: 'Carrots',
            category: 'vegetables',
            quantity: 4,
            expiryDate: '2026-12-15',
            status: 'expiring',
            itemStatus: 'active',
            wasteType: 'general'
        },
        {
            id: 'item-003',
            name: 'Potatoes',
            category: 'vegetables',
            quantity: 5,
            expiryDate: '2026-12-25',
            status: 'fresh',
            itemStatus: 'active',
            wasteType: 'general'
        }
    ];

    try {
        const result = await generateRecipes(inventory, []);

        return json(result);
    } catch (error) {
        console.error('Recipe generation failed:', error);

        return json(
            { error: 'Unable to generate recipes' },
            { status: 500 }
        );
    }
};
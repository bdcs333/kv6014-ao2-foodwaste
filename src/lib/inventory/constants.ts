import { Apple, Beef, Croissant, Fish, Milk, Salad, Wine, Cookie, Utensils } from 'lucide-svelte';
import type { FoodStatus } from '$lib/inventory/types';

export const categoryIcons = {
    dairy: Milk,
    vegetables: Salad,
    fruit: Apple,
    meat: Beef,
    seafood: Fish,
    bakery: Croissant,
    beverages: Wine,
    snacks: Cookie,
    other: Utensils
};

export const statusLabels: Record<FoodStatus, string> = {
    fresh: 'Fresh',
    expiring: 'Expiring soon',
    expiring_today: 'Expiring today',
    expired: 'Expired'
};

export const wasteLabels = {
    recyclable: 'Recyclable',
    general: 'General waste'
};
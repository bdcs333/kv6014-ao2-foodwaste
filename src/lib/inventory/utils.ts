import type { FoodStatus } from '$lib/inventory/types';

export function getDaysRemaining(expiryDate: string): number {
    // calculates the remaining dates for food items until expiry
    const today = new Date();

    const todayDate = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ); //gets time stamp for 2026-06-25 00:00:00 UTC in milliseconds

    const expiry = Date.parse(expiryDate); //timestamp for YYYY-MM-DD 00:00:00 UTC in milliseconds

    return Math.round((expiry - todayDate) / 86400000); //1000 * 60 * 60 * 24
}

export function getFoodStatus(expiryDate: string): FoodStatus {
    const days = getDaysRemaining(expiryDate);

    if (days < 0) return 'expired';
    if (days === 0) return 'expiring_today';
    if (days <= 3) return 'expiring';

    else return 'fresh';
}
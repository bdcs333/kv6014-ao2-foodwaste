export type FoodStatus = 'fresh' | 'expiring' | 'expiring_today';

export type InventoryItem = {
    id: string;
    name: string;
    category: string;
    expiryDate: string;
    status: FoodStatus;
};
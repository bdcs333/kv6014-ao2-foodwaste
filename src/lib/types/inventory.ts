export type FoodStatus = 'fresh' | 'expiring' | 'expired';

export type InventoryItem = {
    id: string;
    name: string;
    category: string;
    expiryDate: string;
    status: FoodStatus;
};
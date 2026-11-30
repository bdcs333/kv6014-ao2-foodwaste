// union types (restricts a value to one of the specified types)
export type FoodStatus = 'fresh' | 'expiring' | 'expiring_today' | 'expired';

export type ItemStatus = 'active' | 'consumed' | 'discarded';

export type WasteType = 'recyclable' | 'general';

export type InventoryItem = {
    id: string;
    name: string;
    category: string;
    expiryDate: string;
    quantity: number;
    status: FoodStatus;
    itemStatus: ItemStatus;
    wasteType: WasteType;
};

// let food: FoodStatus;
// food = 'expired';        //valid
// food = 'expiring_today'; // valid
// food = 'fuahfuah';       // error
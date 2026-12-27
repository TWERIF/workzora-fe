import { $api } from "@/shared/components/http";

export type ShopSlot = "frame" | "background" | "role" | "name_highlight" | "name_glow" | "badge";

export interface ShopItem {
    id: string;
    slot: ShopSlot;
    code: string;
    price: number;
    assetUrl: string | null;
    isActive: boolean;
    sortOrder: number;
    owned: boolean;
    equipped: boolean;
}

export interface EquippedItem {
    code: string;
    slot: ShopSlot;
    assetUrl: string | null;
}

export interface Cosmetics {
    frame?: EquippedItem;
    background?: EquippedItem;
    role?: EquippedItem;
    name_highlight?: EquippedItem;
    name_glow?: EquippedItem;
    badges: EquippedItem[];
}

export const getShop = async () => (await $api.get<ShopItem[]>("/rewards/shop")).data;

export interface PurchaseResult {
    orderId: string;
    total: number;
    items: ShopItem[];
}

export const buyItems = async (itemIds: string[]) => (await $api.post<PurchaseResult>("/rewards/shop/buy", { itemIds })).data;

export const equipItem = async (data: { itemId: string; equipped: boolean }) =>
    (await $api.patch<ShopItem[]>("/rewards/shop/equip", data)).data;

export const getCosmetics = async (ids: string[]) =>
    (await $api.get<Record<string, Cosmetics>>("/rewards/cosmetics", { params: { ids: ids.join(",") } })).data;

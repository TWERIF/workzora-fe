import { walletKeys } from "@/features/finances/model/useWallet";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { buyItems, equipItem, getCosmetics, getShop, type Cosmetics, type ShopItem } from "./api";

export const shopKeys = {
    catalog: ["shop", "catalog"] as const,
    cosmetics: (ids: string[]) => ["shop", "cosmetics", ...ids] as const,
};

export const useShop = (enabled: boolean) => useQuery({ queryKey: shopKeys.catalog, queryFn: getShop, enabled });

export const useBuyItems = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: buyItems,
        onSuccess: (result) => {
            queryClient.setQueryData(shopKeys.catalog, result.items);
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
            queryClient.invalidateQueries({ queryKey: ["shop", "cosmetics"] });
        },
    });
};

export const useEquipItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: equipItem,
        onSuccess: (items) => {
            queryClient.setQueryData(shopKeys.catalog, items);
            queryClient.invalidateQueries({ queryKey: ["shop", "cosmetics"] });
        },
    });
};

export const useCosmetics = (ids: string[]) => {
    const unique = [...new Set(ids.filter(Boolean))].sort();
    return useQuery({
        queryKey: shopKeys.cosmetics(unique),
        queryFn: () => getCosmetics(unique),
        enabled: unique.length > 0,
        staleTime: 1000 * 60 * 5,
    });
};

export const toCosmetics = (items: ShopItem[]): Cosmetics =>
    items.reduce<Cosmetics>(
        (result, item) => {
            const entry = { code: item.code, slot: item.slot, assetUrl: item.assetUrl };
            if (item.slot === "badge") result.badges.push(entry);
            else result[item.slot] = entry;
            return result;
        },
        { badges: [] },
    );

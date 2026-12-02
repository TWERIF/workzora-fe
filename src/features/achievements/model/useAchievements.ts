import { walletKeys } from "@/features/finances/model/useWallet";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAchievements, redeemPromo } from "./api";

export const achievementKeys = {
    me: ["achievements", "me"] as const,
};

export const useAchievements = (enabled: boolean) =>
    useQuery({ queryKey: achievementKeys.me, queryFn: getAchievements, enabled });

export const useRedeemPromo = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: redeemPromo,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: walletKeys.all }),
    });
};

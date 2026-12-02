import { walletKeys } from "@/features/finances/model/useWallet";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAffiliate, transferAffiliate } from "./api";

export const affiliateKeys = {
    me: ["affiliate", "me"] as const,
};

export const useAffiliate = (enabled: boolean) =>
    useQuery({ queryKey: affiliateKeys.me, queryFn: getAffiliate, enabled });

export const useAffiliateTransfer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: transferAffiliate,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: affiliateKeys.me });
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
        },
    });
};

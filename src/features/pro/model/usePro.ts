import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "@/features/auth/model/useAuth";
import { walletKeys } from "@/features/finances/model/useWallet";
import { getProStatus, subscribePro } from "./api";

export const proKeys = {
    status: ["pro", "status"] as const,
};

export const useProStatus = (enabled: boolean) =>
    useQuery({ queryKey: proKeys.status, queryFn: getProStatus, enabled, staleTime: 60_000 });

export const useSubscribePro = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: subscribePro,
        onSuccess: (status) => {
            queryClient.setQueryData(proKeys.status, status);
            void queryClient.invalidateQueries({ queryKey: walletKeys.all });
            void queryClient.invalidateQueries({ queryKey: authKeys.me });
        },
    });
};

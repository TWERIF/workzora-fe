import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    confirmEscrow,
    createEscrow,
    getEscrow,
    getProjectEscrow,
    openDispute,
    resolveDispute,
} from "./api";
import { projectQueries } from "@/features/projects/model/useProjects";
import type {
    ConfirmEscrowPayload,
    CreateEscrowPayload,
    OpenDisputePayload,
    ResolveDisputePayload,
} from "./types";


export const escrowKeys = {
    one: (id: string) => [
        "escrow",
        id,
    ],
};



export const useEscrow = (id?: string) => {
    const {
        data: escrow,
        isLoading: isLoadingEscrow,
    } = useQuery({
        queryFn: () => getEscrow(id!),
        queryKey: escrowKeys.one(id!),
        enabled: !!id,
    });


    return {
        escrow,
        isLoadingEscrow,
    };
};


export const useCreateEscrow = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateEscrowPayload) => createEscrow(data),
        onSuccess: (escrow) => {
            queryClient.setQueryData(escrowKeys.one(escrow.id), escrow);
        },
    });
};


export const useConfirmEscrow = (id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ConfirmEscrowPayload) => confirmEscrow(id, data),
        onSuccess: (escrow) => {
            queryClient.setQueryData(escrowKeys.one(id), escrow);
        },
    });
};


export const useOpenDispute = (id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: OpenDisputePayload) => openDispute(id, data),
        onSuccess: (escrow) => {
            queryClient.setQueryData(escrowKeys.one(id), escrow);
        },
    });
};


export const useResolveDispute = (id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ResolveDisputePayload) => resolveDispute(id, data),
        onSuccess: (escrow) => {
            queryClient.setQueryData(escrowKeys.one(id), escrow);
        },
    });
};
export const useProjectDispute = (projectId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ initiatorId, reason }: OpenDisputePayload) => {
            const escrow = await getProjectEscrow(projectId);
            if (!escrow) throw new Error("No escrow for this project");
            return openDispute(escrow.id, { initiatorId, reason });
        },
        onSuccess: (escrow) => queryClient.setQueryData(escrowKeys.one(escrow.id), escrow),
    });
};

export const usePaymentProject = (projectId?: string) =>
    useQuery({ ...projectQueries.one(projectId ?? ""), enabled: Boolean(projectId) });

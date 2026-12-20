import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createDeposit, getDeposit, getExchangeRate, getTransactions, getWalletSummary, getWithdrawals } from "./api";
import type { CreateDepositPayload, HistoryPeriod, TransactionKind } from "./types";

export const walletKeys = {
    all: ["wallet"] as const,
    summary: () => ["wallet", "summary"] as const,
    rate: () => ["wallet", "rate"] as const,
    withdrawals: (period: HistoryPeriod) => ["wallet", "withdrawals", period] as const,
    transactions: (kind: TransactionKind, period: HistoryPeriod) =>
        ["wallet", "transactions", kind, period] as const,
    deposit: (id: string) => ["wallet", "deposit", id] as const,
};

const PERIOD_MONTHS: Record<HistoryPeriod, number> = { "1m": 1, "3m": 3, "6m": 6, "12m": 12 };

const periodStart = (period: HistoryPeriod) => {
    const date = new Date();
    date.setMonth(date.getMonth() - PERIOD_MONTHS[period]);
    return date.toISOString();
};

export const useWalletSummary = (enabled = true) =>
    useQuery({
        queryKey: walletKeys.summary(),
        queryFn: getWalletSummary,
        enabled,
    });

export const useExchangeRate = () =>
    useQuery({
        queryKey: walletKeys.rate(),
        queryFn: getExchangeRate,
        staleTime: 5 * 60_000,
    });

export const useWithdrawals = (period: HistoryPeriod, enabled = true) =>
    useQuery({
        queryKey: walletKeys.withdrawals(period),
        queryFn: () => getWithdrawals(periodStart(period)),
        enabled,
    });

export const useTransactions = (kind: TransactionKind, period: HistoryPeriod, enabled = true) =>
    useQuery({
        queryKey: walletKeys.transactions(kind, period),
        queryFn: () => getTransactions(kind, periodStart(period)),
        enabled,
    });

export const useCreateDeposit = () =>
    useMutation({
        mutationFn: (data: CreateDepositPayload) => createDeposit(data),
    });

export const useDepositStatus = (id: string | undefined) => {
    const queryClient = useQueryClient();
    return useQuery({
        queryKey: walletKeys.deposit(id ?? ""),
        queryFn: async () => {
            const deposit = await getDeposit(id ?? "");
            if (deposit.status === "success") await queryClient.invalidateQueries({ queryKey: walletKeys.summary() });
            return deposit;
        },
        enabled: Boolean(id),
        refetchInterval: (query) => (query.state.data?.status === "created" ? 3000 : false),
    });
};

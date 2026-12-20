import type { HistoryPeriod, HistoryTab, WithdrawalStatus } from "./types";

export const HISTORY_TABS: HistoryTab[] = [
    "withdrawals",
    "transactions",
    "bonuses",
];

export const HISTORY_PERIODS: HistoryPeriod[] = ["1m", "3m", "6m", "12m"];

export const MAX_LINKED_CARDS = 5;

export const STATUS_STYLES: Record<WithdrawalStatus, string> = {
    completed: "bg-status-successSoft text-status-success",
    processing: "bg-status-infoSoft text-status-info",
    rejected: "bg-status-dangerSoft text-status-danger",
};

export const MIN_WITHDRAW_AMOUNT = 10;

export const WITHDRAW_PROCESSING_DAYS = "1–3";

export const MIN_DEPOSIT_AMOUNT = 5;
export const MAX_DEPOSIT_AMOUNT = 10_000;
export const DEPOSIT_PRESETS = [20, 50, 100, 250] as const;

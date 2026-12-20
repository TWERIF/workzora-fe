import { $api } from "@/shared/components/http";

export interface AffiliateSummary {
    available: number;
    totalEarned: number;
    weeklyLimit: number;
    usedThisWeek: number;
    remainingThisWeek: number;
    limits: { regular: number; pro: number };
    referrals: number;
    username: string;
    isPro: boolean;
}

export const getAffiliate = async () => (await $api.get<AffiliateSummary>("/affiliate/me")).data;

export const transferAffiliate = async (amount: number) =>
    (await $api.post<{ success: boolean }>("/affiliate/transfer", { amount })).data;

import { $api } from "@/shared/components/http";

export type AchievementCategory = "start" | "projects" | "reputation" | "profile" | "communication";
export type AchievementStatus = "completed" | "in_progress" | "locked";

export interface Achievement {
    code: string;
    category: AchievementCategory;
    target: number;
    progress: number;
    reward: number;
    status: AchievementStatus;
    completedAt: string | null;
}

export interface AchievementsResponse {
    completed: number;
    total: number;
    items: Achievement[];
}

export const getAchievements = async () => (await $api.get<AchievementsResponse>("/rewards/achievements")).data;

export const redeemPromo = async (code: string) =>
    (await $api.post<{ reward: number; bonus: number }>("/rewards/promo", { code })).data;

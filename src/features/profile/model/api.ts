import { $api } from "@/shared/components/http";

export interface ProfileCompletion {
  completion: number;
  portfolioCount: number;
}

export const getProfileCompletion = async (): Promise<ProfileCompletion> => {
  const res = await $api.get<ProfileCompletion>("/users/me/completion");
  return res.data;
};

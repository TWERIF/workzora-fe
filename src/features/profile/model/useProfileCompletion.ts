import { authKeys } from "@/features/auth/model/useAuth";
import { useQuery } from "@tanstack/react-query";
import { getProfileCompletion } from "./api";

export const profileCompletionKey = (portfolioCount: number) => [...authKeys.me, "completion", portfolioCount] as const;

export const useProfileCompletion = (portfolioCount: number) =>
  useQuery({
    queryKey: profileCompletionKey(portfolioCount),
    queryFn: getProfileCompletion,
  });

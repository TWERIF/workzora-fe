import { $api } from "@/shared/components/http";

export type TranslatableEntity = "project" | "bid" | "message";
export type TranslationLocale = "en" | "uk";

export interface TranslateRequest {
  entityType: TranslatableEntity;
  entityId: string;
  field: string;
  targetLocale: TranslationLocale;
}

export interface TranslationResult {
  text: string;
  sourceLocale: string | null;
  targetLocale: TranslationLocale;
  sameLanguage: boolean;
  cached: boolean;
}

export const translateEntity = async (body: TranslateRequest): Promise<TranslationResult> => {
  const res = await $api.post<TranslationResult>("/translate", body);
  return res.data;
};

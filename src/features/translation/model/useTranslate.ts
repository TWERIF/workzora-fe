import { useAuth } from "@/features/auth/model/useAuth";
import { detectContentLocale } from "@/shared/components/seo/site";
import { stripHtml } from "@/shared/utils";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useState } from "react";
import { translateEntity, type TranslatableEntity, type TranslationLocale } from "./api";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface UseTranslateOptions {
  entityType: TranslatableEntity;
  entityId: string;
  field: string;
  source: string;
  auto?: boolean;
}

export const translationKey = (entityType: TranslatableEntity, entityId: string, field: string, targetLocale: TranslationLocale, source: string) =>
  ["translation", entityType, entityId, field, targetLocale, source] as const;

export const useTranslate = ({ entityType, entityId, field, source, auto = false }: UseTranslateOptions) => {
  const { locale } = useRouter();
  const { user } = useAuth();
  const [manual, setManual] = useState<boolean | null>(null);
  const targetLocale: TranslationLocale = locale === "uk" ? "uk" : "en";
  const plain = stripHtml(source);
  const available = Boolean(user?.id) && UUID.test(entityId) && plain.length > 0 && detectContentLocale(plain) !== targetLocale;
  const wanted = manual ?? auto;

  const query = useQuery({
    queryKey: translationKey(entityType, entityId, field, targetLocale, source),
    queryFn: () => translateEntity({ entityType, entityId, field, targetLocale }),
    enabled: available && wanted,
    staleTime: Infinity,
    gcTime: 30 * 60 * 1000,
    retry: false,
  });

  const translated = available && wanted && query.data && !query.data.sameLanguage ? query.data.text : null;

  return {
    available: available && !query.data?.sameLanguage,
    text: translated ?? source,
    isTranslated: translated !== null,
    isLoading: available && wanted && query.isFetching,
    isError: available && wanted && query.isError,
    toggle: () => setManual(!wanted),
  };
};

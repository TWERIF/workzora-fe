import { useAuth } from "@/features/auth/model/useAuth";
import { LOCALES, type SiteLocale } from "@/shared/components/seo/site";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { useUsers } from "./useUsers";

const isSiteLocale = (value: string | undefined): value is SiteLocale => (LOCALES as readonly string[]).includes(value ?? "");

export const usePreferredLocaleSync = () => {
  const { locale } = useRouter();
  const { user } = useAuth();
  const { updateMutaion } = useUsers();
  const sent = useRef<string | null>(null);
  const { mutate } = updateMutaion;

  useEffect(() => {
    if (!user?.id || !isSiteLocale(locale) || user.preferredLocale === locale) return;
    const key = `${user.id}:${locale}`;
    if (sent.current === key) return;
    sent.current = key;
    mutate({ preferredLocale: locale });
  }, [user?.id, user?.preferredLocale, locale, mutate]);
};

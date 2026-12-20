import ButtonGradient from "@/shared/components/ui/Button/ButtonGradient";
import { isAxiosError } from "axios";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useRedeemPromo } from "../model/useAchievements";
import "@/shared/i18n/achievements";

const ERROR_KEYS: Record<string, string> = {
    PROMO_NOT_FOUND: "promo.errors.notFound",
    PROMO_EXPIRED: "promo.errors.expired",
    PROMO_USED_UP: "promo.errors.usedUp",
    PROMO_ALREADY_USED: "promo.errors.alreadyUsed",
};

export const PromoCodeForm = () => {
    const { t } = useTranslation("achievements");
    const redeem = useRedeemPromo();
    const [code, setCode] = useState("");

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const value = code.trim();
        if (!value) return;
        redeem.mutate(value, {
            onSuccess: (result) => {
                setCode("");
                toast.success(t("promo.success", { reward: result.reward }));
            },
            onError: (error) => {
                const errorCode = isAxiosError(error) ? (error.response?.data as { code?: string } | undefined)?.code : undefined;
                toast.error(t(ERROR_KEYS[errorCode ?? ""] ?? "promo.errors.generic"));
            },
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-3 rounded-3xl bg-surface p-6 dark:bg-input-dark">
            <p className="font-medium text-text dark:text-text-dark">{t("promo.title")}</p>
            <p className="text-sm text-text-light dark:text-text-muted">{t("promo.description")}</p>
            <div className="flex flex-wrap gap-3">
                <input
                    value={code}
                    maxLength={40}
                    aria-label={t("promo.placeholder")}
                    placeholder={t("promo.placeholder")}
                    onChange={(event) => setCode(event.target.value.toUpperCase())}
                    className="min-w-0 flex-1 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm uppercase text-text dark:border-white/10 dark:bg-bg-dark dark:text-text-dark"
                />
                <ButtonGradient type="submit" text={t("promo.submit")} disabled={!code.trim() || redeem.isPending} className="!px-8 disabled:opacity-50" />
            </div>
        </form>
    );
};

export default PromoCodeForm;

import { formatMoney } from "@/features/finances/model/format";
import { IconLock } from "@/shared/components/svg/IconLock";
import { useTranslation } from "react-i18next";
import "@/shared/i18n/payment";

interface OrderSummaryProps {
    projectBudget: number;
    balance: number;
}

export const OrderSummary = ({ projectBudget, balance }: OrderSummaryProps) => {
    const { t, i18n } = useTranslation("payment");
    const format = (value: number) => formatMoney(value, i18n.language);
    const missing = Math.max(0, Math.round((projectBudget - balance) * 100) / 100);

    return (
        <div className="w-full rounded-20 bg-bg p-6 dark:bg-bg-dark">
            <h2 className="mb-4 text-lg font-semibold text-text dark:text-text-dark">
                {t("orderSummary.title")}
            </h2>

            <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-text dark:text-text-dark">
                    <span>{t("orderSummary.projectBudget")}</span>
                    <span>{format(projectBudget)}</span>
                </div>
                <div className="flex items-center justify-between text-text dark:text-text-dark">
                    <span>{t("orderSummary.balance")}</span>
                    <span>{format(balance)}</span>
                </div>
                {missing > 0 && (
                    <div className="flex items-center justify-between text-status-danger">
                        <span>{t("orderSummary.missing")}</span>
                        <span>{format(missing)}</span>
                    </div>
                )}
            </div>

            <div className="my-4 border-t border-border" />

            <div className="flex items-center justify-between font-semibold text-text dark:text-text-dark">
                <span>{t("orderSummary.total")}</span>
                <span>{format(projectBudget)}</span>
            </div>

            <p className="mt-3 text-xs text-text-muted">{t("orderSummary.feeNotice")}</p>

            <div className="mt-4 flex items-start gap-2 rounded-20 bg-input px-15 py-13 text-xs text-text-muted dark:bg-input-dark">
                <IconLock />
                <span>{t("orderSummary.escrowNotice")}</span>
            </div>
        </div>
    );
};

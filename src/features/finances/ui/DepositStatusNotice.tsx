import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { formatMoney } from "../model/format";
import { Deposit } from "../model/types";
import { useDepositStatus } from "../model/useWallet";
import "@/shared/i18n/finances";

interface DepositStatusNoticeProps {
    onSuccess?: (deposit: Deposit) => void;
}

export const DepositStatusNotice = ({ onSuccess }: DepositStatusNoticeProps) => {
    const { t, i18n } = useTranslation("finances");
    const router = useRouter();
    const depositId = typeof router.query.deposit === "string" ? router.query.deposit : undefined;
    const { data: deposit } = useDepositStatus(depositId);
    const handled = useRef<string | null>(null);

    useEffect(() => {
        if (!deposit || deposit.status === "created" || handled.current === deposit.id) return;
        handled.current = deposit.id;

        if (deposit.status === "success") {
            toast.success(t("topUp.success", { amount: formatMoney(deposit.amount, i18n.language) }));
            onSuccess?.(deposit);
        } else {
            toast.error(t("topUp.failed"));
        }

        const query = Object.fromEntries(Object.entries(router.query).filter(([key]) => key !== "deposit"));
        void router.replace({ pathname: router.pathname, query }, undefined, { shallow: true });
    }, [deposit, i18n.language, onSuccess, router, t]);

    if (!depositId || !deposit || deposit.status !== "created") return null;

    return (
        <div className="rounded-20 border border-success/40 bg-surface-success px-5 py-4 text-sm text-text dark:bg-[#7EA3101A] dark:text-text-dark">
            {t("topUp.pending")}
        </div>
    );
};

export default DepositStatusNotice;

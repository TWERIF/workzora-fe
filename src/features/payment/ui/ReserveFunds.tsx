import { useAuth } from "@/features/auth/model/useAuth";
import { formatMoney } from "@/features/finances/model/format";
import { walletKeys, useWalletSummary } from "@/features/finances/model/useWallet";
import DepositStatusNotice from "@/features/finances/ui/DepositStatusNotice";
import TopUpModal from "@/features/finances/ui/TopUpModal";
import { ProjectStatus } from "@/features/projects/model/types";
import ButtonGradient from "@/shared/components/ui/Button/ButtonGradient";
import Loader from "@/shared/components/ui/Loader";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import type { InsufficientBalanceError } from "../model/types";
import { useCreateEscrow, usePaymentProject } from "../model/usePayment";
import { OrderSummary } from "./OrderSummary";
import "@/shared/i18n/payment";

const isInsufficient = (data: unknown): data is InsufficientBalanceError =>
    typeof data === "object" && data !== null && "code" in data && data.code === "INSUFFICIENT_BALANCE";

export const ReserveFunds = ({ projectId }: { projectId: string }) => {
    const { t, i18n } = useTranslation("payment");
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const { data: project, isLoading: isProjectLoading } = usePaymentProject(projectId);
    const { data: wallet, isLoading: isWalletLoading, refetch: refetchWallet } = useWalletSummary();
    const createEscrow = useCreateEscrow();
    const [topUpAmount, setTopUpAmount] = useState<number | null>(null);

    const budget = Number(project?.price ?? 0);
    const balance = wallet?.balance ?? 0;
    const missing = Math.max(0, Math.round((budget - balance) * 100) / 100);

    const reserve = useCallback(() => {
        createEscrow.mutate(
            { projectId },
            {
                onSuccess: () => {
                    void queryClient.invalidateQueries({ queryKey: walletKeys.all });
                    toast.success(t("reserve.success"));
                    void router.push(`/chats/${projectId}`);
                },
                onError: (error) => {
                    const data = isAxiosError(error) ? error.response?.data : undefined;
                    if (isInsufficient(data)) {
                        void refetchWallet();
                        setTopUpAmount(data.missing);
                        return;
                    }
                    toast.error(t("reserve.error"));
                },
            },
        );
    }, [createEscrow, projectId, queryClient, refetchWallet, router, t]);

    const onDeposit = useCallback(
        async (deposit: { projectId: string | null }) => {
            const { data } = await refetchWallet();
            if (deposit.projectId === projectId && (data?.balance ?? 0) >= budget) reserve();
        },
        [budget, projectId, refetchWallet, reserve],
    );

    if (isProjectLoading || isWalletLoading) return <Loader />;

    const ownerId = project?.client?.id ?? project?.clientId;
    const canPay = project && user && ownerId === user.id && project.status === ProjectStatus.AWAITING_PAYMENT;

    if (!canPay) {
        return (
            <section className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-4 px-4 pt-32 pb-24 sm:px-6">
                <h1 className="text-[25px] font-bold text-text dark:text-text-dark">{t("reserve.unavailableTitle")}</h1>
                <p className="text-text-muted">{t("reserve.unavailable")}</p>
                {project && (
                    <Link href={`/chats/${project.id}`} className="text-success underline">
                        {t("reserve.backToChat")}
                    </Link>
                )}
            </section>
        );
    }

    return (
        <section className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-8 px-4 pt-32 pb-24 sm:px-6 lg:flex-row lg:items-start">
            <div className="flex w-full flex-1 flex-col gap-6">
                <div>
                    <h1 className="text-[25px] font-bold text-text dark:text-text-dark">{t("title")}</h1>
                    <p className="text-[14px] text-text-muted">{t("description")}</p>
                </div>

                <DepositStatusNotice onSuccess={onDeposit} />

                <div className="flex flex-col gap-3 rounded-20 bg-bg p-6 dark:bg-bg-dark">
                    <span className="text-sm text-text-muted">{t("reserve.project")}</span>
                    <span className="text-lg font-semibold text-text dark:text-text-dark">{project.title}</span>
                    <span className="text-sm text-text-muted">
                        {t("reserve.balanceLine", { amount: formatMoney(balance, i18n.language) })}
                    </span>
                    {missing > 0 && (
                        <span className="text-sm text-status-danger">
                            {t("reserve.notEnough", { amount: formatMoney(missing, i18n.language) })}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex w-full flex-col gap-4 lg:max-w-xs">
                <OrderSummary projectBudget={budget} balance={balance} />

                <div className="flex gap-3">
                    <ButtonGradient
                        type="button"
                        text={t("cancel")}
                        className="flex-1 !px-6 !py-3 font-medium"
                        filled={false}
                        onClick={() => void router.push(`/chats/${projectId}`)}
                    />
                    {missing > 0 ? (
                        <ButtonGradient
                            type="button"
                            className="flex-1 !px-6 !py-3 font-medium text-white"
                            text={t("reserve.topUp", { amount: formatMoney(missing, i18n.language) })}
                            onClick={() => setTopUpAmount(missing)}
                        />
                    ) : (
                        <ButtonGradient
                            type="button"
                            disabled={createEscrow.isPending}
                            className="flex-1 !px-6 !py-3 font-medium text-white disabled:opacity-60"
                            text={createEscrow.isPending ? t("processing") : t("reserve.submit")}
                            onClick={reserve}
                        />
                    )}
                </div>
            </div>

            {topUpAmount !== null && (
                <TopUpModal isOpen initialAmount={topUpAmount} projectId={projectId} onClose={() => setTopUpAmount(null)} />
            )}
        </section>
    );
};

export default ReserveFunds;

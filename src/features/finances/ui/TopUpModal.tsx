import ButtonGradient from "@/shared/components/ui/Button/ButtonGradient";
import { useRouter } from "next/router";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { DEPOSIT_PRESETS, MAX_DEPOSIT_AMOUNT, MIN_DEPOSIT_AMOUNT } from "../model/constants";
import { formatMoney, formatNumber } from "../model/format";
import { useCreateDeposit, useExchangeRate } from "../model/useWallet";
import Modal from "./Modal";
import "@/shared/i18n/finances";

interface TopUpModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialAmount?: number;
    projectId?: string;
}

const initialValue = (amount?: number) =>
    amount ? String(Math.max(MIN_DEPOSIT_AMOUNT, Math.ceil(amount * 100) / 100)) : "";

export const TopUpModal = ({ isOpen, onClose, initialAmount, projectId }: TopUpModalProps) => {
    const { t, i18n } = useTranslation("finances");
    const router = useRouter();
    const { data: exchangeRate } = useExchangeRate();
    const createDeposit = useCreateDeposit();
    const [value, setValue] = useState(initialValue(initialAmount));

    const amount = Number(value);
    const isEmpty = !value.trim() || Number.isNaN(amount);
    const error = isEmpty
        ? null
        : amount < MIN_DEPOSIT_AMOUNT
          ? t("topUp.errors.min", { amount: formatMoney(MIN_DEPOSIT_AMOUNT, i18n.language) })
          : amount > MAX_DEPOSIT_AMOUNT
            ? t("topUp.errors.max", { amount: formatMoney(MAX_DEPOSIT_AMOUNT, i18n.language) })
            : null;
    const canSubmit = !isEmpty && !error && !createDeposit.isPending;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (!canSubmit) return;
        createDeposit.mutate(
            { amount: Math.round(amount * 100) / 100, projectId, locale: router.locale },
            {
                onSuccess: (deposit) => {
                    if (deposit.pageUrl) window.location.href = deposit.pageUrl;
                },
                onError: () => toast.error(t("topUp.errors.failed")),
            },
        );
    };

    return (
        <Modal isOpen={isOpen} title={t("topUp.title")} closeLabel={t("modal.close")} onClose={onClose}>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <p className="text-sm text-text-light dark:text-text-muted">{t("topUp.subtitle")}</p>

                <div className="flex flex-wrap gap-2">
                    {DEPOSIT_PRESETS.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => setValue(String(preset))}
                            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                                amount === preset
                                    ? "border-success bg-surface-success text-text dark:text-text-dark"
                                    : "border-border text-text hover:border-success dark:border-white/10 dark:text-text-dark"
                            }`}
                        >
                            {formatMoney(preset, i18n.language)}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="top-up-amount" className="text-sm font-medium text-text-muted">
                        {t("topUp.amount")}
                    </label>
                    <div
                        className={`flex items-stretch overflow-hidden rounded-20 border ${
                            error ? "border-status-danger" : "border-border dark:border-white/10"
                        }`}
                    >
                        <span className="flex items-center border-r border-border px-4 text-text-light dark:border-white/10 dark:text-text-muted">
                            $
                        </span>
                        <input
                            id="top-up-amount"
                            inputMode="decimal"
                            value={value}
                            onChange={(event) => setValue(event.target.value.replace(",", "."))}
                            className="w-full bg-input px-4 py-3 text-text outline-none dark:bg-input-dark dark:text-text-dark"
                        />
                    </div>
                    {error ? (
                        <span className="text-sm text-status-danger">{error}</span>
                    ) : (
                        <span className="text-sm text-text-light dark:text-text-muted">
                            ≈ ₴{formatNumber(Math.round((amount || 0) * (exchangeRate?.rate ?? 0)), i18n.language)}
                        </span>
                    )}
                </div>

                <p className="text-xs text-text-light dark:text-text-muted">{t("topUp.notice")}</p>

                <ButtonGradient
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full !px-6 font-medium disabled:opacity-60"
                    text={createDeposit.isPending ? t("topUp.submitting") : t("topUp.submit")}
                />
            </form>
        </Modal>
    );
};

export default TopUpModal;

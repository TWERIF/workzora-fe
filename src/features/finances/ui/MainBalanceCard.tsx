import InfoCircleIcon from "@/shared/components/svg/Profile/InfoCircleIcon";
import UsdtIcon from "@/shared/components/svg/UsdtIcon";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../model/format";
import { Balance } from "../model/types";
import TopUpModal from "./TopUpModal";
import "@/shared/i18n/finances";


export const MainBalanceCard = ({ balance }: { balance: Balance }) => {
    const { t, i18n } = useTranslation("finances");
    const [isTopUpOpen, setIsTopUpOpen] = useState(false);

    return (
        <article className="flex min-h-[190px] flex-col gap-[6px] rounded-3xl bg-surface-success p-6 dark:bg-[#7EA3101A]">
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-medium leading-[29px] text-text dark:text-text-dark">
                    {t("balance.main.title")}
                </h3>
                <button
                    type="button"
                    onClick={() => setIsTopUpOpen(true)}
                    className="rounded-full bg-gradient px-4 py-1.5 text-sm text-white transition-opacity hover:opacity-90"
                >
                    {t("topUp.open")}
                </button>
            </div>

            <p className="flex items-center gap-3">
                <UsdtIcon width={42} height={42} />
                <span className="text-3xl font-semibold leading-[97.4%] text-text dark:text-text-dark">
                    {formatNumber(balance.amount, i18n.language)}
                </span>
            </p>

            <p className="flex items-center gap-2 text-base text-text-light dark:text-text-muted">
                ≈ ₴{formatNumber(balance.uahEquivalent, i18n.language)}
                <span title={t("balance.main.tooltip")} className="flex size-4 cursor-help items-center justify-center">
                    <InfoCircleIcon />
                </span>
            </p>

            <p className="pt-[6px] text-sm text-text-light dark:text-text-muted">
                {t("balance.main.hint")}
            </p>

            {isTopUpOpen && <TopUpModal isOpen onClose={() => setIsTopUpOpen(false)} />}
        </article>
    );
};

export default MainBalanceCard;

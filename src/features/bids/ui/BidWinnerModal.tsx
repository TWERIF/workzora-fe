import React from 'react';
import { useTranslation } from 'react-i18next';
import "@/shared/i18n/discussion";

interface BidWinnerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    isLoading?: boolean;
    freelancerName?: string;
    freelancerUsername?: string;
}

export const BidWinnerModal: React.FC<BidWinnerModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    isLoading,
    freelancerName,
    freelancerUsername
}) => {
    const { t } = useTranslation("discussion");
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-bg-modalDark rounded-20 p-6 shadow-input dark:shadow-input-dark max-w-md w-full border border-border dark:border-gray-700">
                <h2 className="text-xl font-bold text-text dark:text-text-dark mb-2 text-center">
                    {freelancerName ? t("winnerModal.titleWithName", { name: freelancerName }) : t("winnerModal.title")}
                </h2>
                {freelancerUsername && <p className="mb-2 text-center text-sm text-success">@{freelancerUsername}</p>}
                <p className="mb-6 text-center text-sm text-text-muted">{t("winnerModal.hint")}</p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-6 py-2.5 rounded-full border border-border dark:border-gray-600 text-text dark:text-text-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors w-full sm:w-auto"
                    >
                        {t("winnerModal.no")}
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="px-6 py-2.5 rounded-full bg-success text-white hover:opacity-90 transition-opacity disabled:opacity-50 w-full sm:w-auto"
                    >
                        {t("winnerModal.yes")}
                    </button>
                </div>
            </div>
        </div>
    );
};
import { useAuth } from "@/features/auth/model/useAuth";
import { useUsers } from "@/features/users/model/useUsers";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { SettingsSection } from "./SettingsFields";
import "@/shared/i18n/profile";

export default function ChatSettingsSection() {
    const { t } = useTranslation("profile");
    const { user } = useAuth();
    const { updateMutaion } = useUsers();
    const enabled = Boolean(user?.autoTranslateChat);

    const toggle = () => {
        updateMutaion.mutate(
            { autoTranslateChat: !enabled },
            {
                onSuccess: () => toast.success(t("settingsSaved")),
                onError: () => toast.error(t("settingsError")),
            },
        );
    };

    return (
        <SettingsSection id="chat-settings" title={t("chatSettings.title")} description={t("chatSettings.description")}>
            <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={toggle}
                disabled={updateMutaion.isPending}
                className="flex w-full items-center gap-4 rounded-20 border border-main-10 px-5 py-4 text-left transition-colors hover:bg-primary-10 disabled:opacity-60"
            >
                <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${enabled ? "bg-success" : "bg-checkbox"}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-5" : "translate-x-0.5"}`} />
                </span>
                <span className="flex flex-col">
                    <span className="text-sm font-medium">{t("chatSettings.autoTranslate")}</span>
                    <span className="mt-1 text-xs leading-5 text-main-50">{t("chatSettings.autoTranslateHint")}</span>
                </span>
            </button>
        </SettingsSection>
    );
}

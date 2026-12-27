import { useAuth } from "@/features/auth/model/useAuth";
import { formatNumber } from "@/features/finances/model/format";
import { useWalletSummary } from "@/features/finances/model/useWallet";
import { useUnreadNotifications } from "@/features/notifications/model/useNotifications";
import BonusIcon from "@/shared/components/svg/BonusIcon";
import Breadcrumbs from "@/shared/components/ui/BreadCrumbs";
import Loader from "@/shared/components/ui/Loader";
import UserNavigation from "@/shared/components/ui/UserNavigation";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Achievement, AchievementCategory } from "../model/api";
import { useAchievements } from "../model/useAchievements";
import PromoCodeForm from "./PromoCodeForm";
import "@/shared/i18n/achievements";

const CATEGORIES: AchievementCategory[] = ["start", "projects", "reputation", "profile", "communication"];

const CATEGORY_ICONS: Record<AchievementCategory, string> = {
    start: "ph:rocket-launch",
    projects: "ph:briefcase",
    reputation: "ph:star",
    profile: "ph:user-circle",
    communication: "ph:chat-circle-dots",
};

const STATUS_STYLES = {
    completed: { card: "bg-[#EEF5DC] dark:bg-success/15", badge: "border-success/40 text-success", icon: "bg-success text-white" },
    in_progress: { card: "bg-surface dark:bg-input-dark", badge: "border-[#8B9CF4]/50 bg-[#EEF0FF] text-[#5468E7] dark:bg-transparent", icon: "bg-success text-white" },
    locked: { card: "bg-surface dark:bg-input-dark", badge: "border-black/10 text-text-light dark:border-white/10 dark:text-text-muted", icon: "bg-black/10 text-text-light dark:bg-white/10" },
} as const;

const ProgressRing = ({ completed, total }: { completed: number; total: number }) => {
    const ratio = total ? completed / total : 0;
    const radius = 52;
    const length = 2 * Math.PI * radius;
    return (
        <div className="relative size-32 shrink-0">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="12" className="stroke-black/10 dark:stroke-white/10" />
                <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-success" strokeDasharray={length} strokeDashoffset={length * (1 - ratio)} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Icon icon="ph:star-fill" width={30} height={30} className="text-[#F5B324]" />
                <span className="text-sm text-text-light dark:text-text-muted">
                    {completed}/{total}
                </span>
            </div>
        </div>
    );
};

const AchievementCard = ({ item }: { item: Achievement }) => {
    const { t } = useTranslation("achievements");
    const styles = STATUS_STYLES[item.status];
    const percent = Math.round((item.progress / item.target) * 100);

    return (
        <article className={`flex flex-col gap-3 rounded-3xl p-5 ${styles.card}`}>
            <div className="flex items-start justify-between gap-2">
                <span className={`flex size-11 items-center justify-center rounded-2xl ${styles.icon}`}>
                    <Icon icon={item.status === "locked" ? "ph:lock-simple" : CATEGORY_ICONS[item.category]} width={22} height={22} />
                </span>
                <span className={`rounded-full border px-3 py-1 text-xs ${styles.badge}`}>{t(`status.${item.status}`)}</span>
            </div>
            <div className="flex flex-1 flex-col gap-1">
                <h3 className="text-lg font-medium text-text dark:text-text-dark">{t(`items.${item.code}.title`)}</h3>
                <p className="text-sm text-text-light dark:text-text-muted">{t(`items.${item.code}.description`, { target: item.target })}</p>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-text dark:text-text-dark">
                <BonusIcon className="size-5 shrink-0" />
                {item.reward}
            </div>
            {item.status === "in_progress" && (
                <div className="flex items-center gap-3">
                    <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={item.target}
                        aria-valuenow={item.progress}
                    >
                        <div className="h-full rounded-full bg-success" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="text-xs tabular-nums text-text-light dark:text-text-muted">{percent}%</span>
                </div>
            )}
        </article>
    );
};

export const AchievementsPage = () => {
    const { t, i18n } = useTranslation("achievements");
    const { user } = useAuth();
    const { data: unread } = useUnreadNotifications();
    const { data, isLoading } = useAchievements(Boolean(user));
    const { data: wallet } = useWalletSummary(Boolean(user));
    const [category, setCategory] = useState<AchievementCategory | "all">("all");

    if (isLoading || !data) return <Loader />;

    const visible = CATEGORIES.filter((item) => category === "all" || item === category)
        .map((item) => ({ category: item, items: data.items.filter((achievement) => achievement.category === item) }))
        .filter((group) => group.items.length > 0);

    return (
        <div className="min-h-screen bg-white dark:bg-bg-dark">
            <main className="mx-auto w-full max-w-[1280px] px-4 pt-32 pb-24 sm:px-6">
                <Breadcrumbs />
                <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-start">
                    <div className="flex min-w-0 flex-col gap-8">
                        <header className="flex items-center justify-between gap-6">
                            <div>
                                <h1 className="text-4xl font-semibold text-text dark:text-text-dark">{t("title")}</h1>
                                <p className="mt-3 max-w-[70ch] text-text-light dark:text-text-muted">{t("subtitle")}</p>
                            </div>
                            <ProgressRing completed={data.completed} total={data.total} />
                        </header>

                        <div className="grid gap-3 md:grid-cols-2">
                            <article className="rounded-3xl bg-[#EEF5DC] p-6 dark:bg-success/15">
                                <p className="font-medium text-text dark:text-text-dark">{t("totals.earned")}</p>
                                <p className="mt-2 flex items-center gap-3 text-3xl font-semibold text-text dark:text-text-dark">
                                    <BonusIcon className="shrink-0" />
                                    {formatNumber(wallet?.totalBonusEarned ?? 0, i18n.language)}
                                    <span className="text-base font-normal text-text-light dark:text-text-muted">{t("totals.unit")}</span>
                                </p>
                                <p className="mt-2 text-sm text-text-light dark:text-text-muted">{t("totals.hint")}</p>
                            </article>
                            <article className="rounded-3xl bg-surface p-6 dark:bg-input-dark">
                                <p className="font-medium text-text dark:text-text-dark">{t("totals.available")}</p>
                                <p className="mt-2 flex items-center gap-3 text-3xl font-semibold text-text dark:text-text-dark">
                                    <BonusIcon className="shrink-0" />
                                    {formatNumber(wallet?.bonus ?? 0, i18n.language)}
                                    <span className="text-base font-normal text-text-light dark:text-text-muted">{t("totals.unit")}</span>
                                </p>
                                <p className="mt-2 text-sm text-text-light dark:text-text-muted">{t("totals.hint")}</p>
                            </article>
                        </div>

                        <PromoCodeForm />

                        <div role="tablist" className="flex flex-wrap gap-2 rounded-full bg-surface p-1 dark:bg-input-dark">
                            {(["all", ...CATEGORIES] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    role="tab"
                                    aria-selected={category === item}
                                    onClick={() => setCategory(item)}
                                    className={`flex-1 whitespace-nowrap rounded-full px-4 py-2 text-xs transition ${
                                        category === item ? "bg-success text-white" : "bg-white text-text hover:bg-success/10 dark:bg-bg-dark dark:text-text-dark"
                                    }`}
                                >
                                    {t(`categories.${item}`)}
                                </button>
                            ))}
                        </div>

                        {visible.map((group) => (
                            <section key={group.category} className="flex flex-col gap-4">
                                <h2 className="text-2xl font-semibold text-text dark:text-text-dark">{t(`categories.${group.category}`)}</h2>
                                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                                    {group.items.map((item) => (
                                        <AchievementCard key={item.code} item={item} />
                                    ))}
                                </div>
                            </section>
                        ))}

                        <section className="rounded-3xl bg-surface p-6 dark:bg-input-dark">
                            <h2 className="mb-3 text-lg font-medium text-text dark:text-text-dark">{t("rules.title")}</h2>
                            <ul className="list-disc space-y-1 pl-5 text-sm text-text-light dark:text-text-muted">
                                <li>{t("rules.once")}</li>
                                <li>{t("rules.automatic")}</li>
                                <li>{t("rules.notMoney")}</li>
                                <li>{t("rules.sources")}</li>
                            </ul>
                        </section>
                    </div>

                    <aside className="lg:sticky lg:top-[112px]">
                        <UserNavigation activeHref="/profile" notificationsCount={unread?.total ?? 0} />
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default AchievementsPage;

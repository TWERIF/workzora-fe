import { useAuth } from "@/features/auth/model/useAuth";
import ButtonGradient from "@/shared/components/ui/Button/ButtonGradient";
import { Icon } from "@iconify/react";
import { isAxiosError } from "axios";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/shared/components/seo/site";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { referralLink } from "../model/referral";
import { useAffiliate, useAffiliateTransfer } from "../model/useAffiliate";
import "@/shared/i18n/affiliate";

const STEPS = [
    { key: "invite", icon: "ph:link-simple", image: "/affiliate/step-1.webp" },
    { key: "join", icon: "ph:users-three", image: "/affiliate/step-2.webp" },
    { key: "complete", icon: "ph:briefcase", image: "/affiliate/step-3.webp" },
    { key: "receive", icon: "ph:money", image: "/affiliate/step-4.webp" },
] as const;

const usd = (value: number) => `$${value.toFixed(2)}`;

const card = "rounded-3xl bg-surface p-6 dark:bg-input-dark";
const iconCircle = "flex size-11 shrink-0 items-center justify-center rounded-full bg-success text-white";

const Hero = ({ onCopy }: { onCopy: () => void }) => {
    const { t } = useTranslation("affiliate");

    return (
        <section className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 pt-8 md:grid-cols-2 md:px-10">
            <div className="flex flex-col items-start gap-6">
                <span className="rounded-full bg-[#7EA310] px-5 py-2 text-xs font-semibold text-text-dark">{t("hero.badge")}</span>
                <h1 className="text-[32px] font-bold leading-tight text-text dark:text-text-dark md:text-[44px]">{t("hero.title")}</h1>
                <p className="max-w-[560px] text-sm leading-relaxed text-text dark:text-text-dark md:text-base">{t("hero.description")}</p>
                <ButtonGradient text={t("hero.cta")} onClick={onCopy} />
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[440px]">
                <span className="absolute right-0 top-6 z-20 rounded-[10px] rounded-bl-none bg-[#F5A524] px-4 py-2 text-xs font-medium text-white shadow-md">
                    {t("hero.tagBonuses")}
                </span>
                <span className="absolute bottom-6 left-0 z-20 rounded-[10px] rounded-tr-none bg-[#2FB08A] px-4 py-2 text-xs font-medium text-white shadow-md">
                    {t("hero.tagTransfer")}
                </span>
                <Image src="/affiliate/hero.webp" alt={t("hero.imageAlt")} fill priority sizes="(max-width: 768px) 90vw, 440px" className="object-contain" />
            </div>
        </section>
    );
};

const HowItWorks = () => {
    const { t } = useTranslation("affiliate");

    return (
        <section className="mx-auto max-w-[1400px] px-4 py-16 md:px-10">
            <h2 className="mb-10 text-center text-2xl font-semibold text-text dark:text-text-dark md:text-[32px]">{t("how.title")}</h2>
            <ol className="relative flex flex-col gap-10">
                <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 rounded-full bg-[#E2E2E2] dark:bg-white/10 md:block" />
                {STEPS.map((step, index) => {
                    const reversed = index % 2 === 1;
                    return (
                        <li key={step.key} className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-24">
                            <span className={`absolute left-1/2 top-4 z-10 hidden -translate-x-1/2 md:flex ${iconCircle}`}>
                                <Icon icon={step.icon} width={22} height={22} />
                            </span>
                            <div className={`relative aspect-[609/253] overflow-hidden rounded-[28px] ${reversed ? "md:order-2" : ""}`}>
                                <Image src={step.image} alt="" fill sizes="(max-width: 768px) 100vw, 609px" className="object-cover" />
                            </div>
                            <div className={`flex flex-col gap-2 ${reversed ? "md:order-1" : ""}`}>
                                <span className="text-2xl font-medium text-success">/{String(index + 1).padStart(2, "0")}/</span>
                                <h3 className="text-xl font-medium text-text dark:text-text-dark">{t(`how.steps.${step.key}.title`)}</h3>
                                <p className="text-sm text-text opacity-80 dark:text-text-dark">{t(`how.steps.${step.key}.description`)}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
};

const Dashboard = ({ link }: { link: string }) => {
    const { t } = useTranslation("affiliate");
    const { data } = useAffiliate(true);
    const transfer = useAffiliateTransfer();
    const [amount, setAmount] = useState("");

    const maxTransfer = data ? Math.min(data.available, data.remainingThisWeek) : 0;
    const parsed = Number(amount.replace(",", "."));
    const canTransfer = Number.isFinite(parsed) && parsed > 0 && parsed <= maxTransfer && !transfer.isPending;

    const copy = () => {
        void navigator.clipboard.writeText(link).then(() => toast.success(t("dashboard.copied")));
    };

    const submit = () =>
        transfer.mutate(Math.round(parsed * 100) / 100, {
            onSuccess: () => {
                setAmount("");
                toast.success(t("dashboard.transferSuccess"));
            },
            onError: (error) => {
                const code = isAxiosError(error) ? (error.response?.data as { code?: string } | undefined)?.code : undefined;
                toast.error(t(code === "WEEKLY_LIMIT" ? "dashboard.errors.weeklyLimit" : code === "INSUFFICIENT_BALANCE" ? "dashboard.errors.insufficient" : "dashboard.errors.generic"));
            },
        });

    return (
        <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-3 px-4 pb-16 md:grid-cols-2 md:px-10">
            <div className={card}>
                <div className="mb-5 flex items-center gap-3">
                    <span className={iconCircle}>
                        <Icon icon="ph:link-simple" width={20} height={20} />
                    </span>
                    <div>
                        <p className="font-medium text-text dark:text-text-dark">{t("dashboard.link.title")}</p>
                        <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.link.description")}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <input readOnly value={link} aria-label={t("dashboard.link.title")} className="min-w-0 flex-1 rounded-2xl border border-black/10 bg-white px-4 text-sm text-text dark:border-white/10 dark:bg-bg-dark dark:text-text-dark" />
                    <ButtonGradient text={t("dashboard.copy")} onClick={copy} className="!px-8" />
                </div>
            </div>

            <div className={card}>
                <div className="mb-5 flex items-center gap-3">
                    <span className={iconCircle}>
                        <Icon icon="ph:wallet" width={20} height={20} />
                    </span>
                    <div>
                        <p className="font-medium text-text dark:text-text-dark">{t("dashboard.earnings.title")}</p>
                        <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.earnings.description")}</p>
                    </div>
                </div>
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="text-2xl font-semibold text-text dark:text-text-dark">{usd(data?.available ?? 0)}</p>
                        <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.earnings.available")}</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="rounded-2xl bg-white px-4 py-2 dark:bg-bg-dark">
                            <p className="font-semibold text-text dark:text-text-dark">{usd(data?.totalEarned ?? 0)}</p>
                            <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.earnings.total")}</p>
                        </div>
                        <div className="rounded-2xl bg-white px-4 py-2 dark:bg-bg-dark">
                            <p className="font-semibold text-text dark:text-text-dark">{data?.referrals ?? 0}</p>
                            <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.earnings.referrals")}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`${card} md:col-span-2`}>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className={iconCircle}>
                        <Icon icon="ph:arrows-left-right" width={20} height={20} />
                    </span>
                    <div className="flex-1">
                        <p className="font-medium text-text dark:text-text-dark">{t("dashboard.withdraw.title")}</p>
                        <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.withdraw.description")}</p>
                    </div>
                    <div className="flex gap-3">
                        <input
                            inputMode="decimal"
                            value={amount}
                            placeholder={usd(maxTransfer)}
                            aria-label={t("dashboard.withdraw.amount")}
                            onChange={(event) => setAmount(event.target.value)}
                            className="w-32 rounded-2xl border border-black/10 bg-white px-4 text-sm text-text dark:border-white/10 dark:bg-bg-dark dark:text-text-dark"
                        />
                        <ButtonGradient text={t("dashboard.withdraw.cta")} onClick={submit} disabled={!canTransfer} className="!px-8 disabled:opacity-50" />
                    </div>
                </div>
                <p className="mb-3 text-sm font-medium text-text dark:text-text-dark">{t("dashboard.withdraw.limitTitle")}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                        <div className={`rounded-2xl bg-white px-4 py-2 dark:bg-bg-dark ${data && !data.isPro ? "ring-2 ring-success" : ""}`}>
                            <p className="text-xl font-semibold text-text dark:text-text-dark">{usd(data?.limits.regular ?? 50)}</p>
                            <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.withdraw.regular")}</p>
                        </div>
                        <div className={`rounded-2xl bg-white px-4 py-2 dark:bg-bg-dark ${data?.isPro ? "ring-2 ring-success" : ""}`}>
                            <p className="text-xl font-semibold text-text dark:text-text-dark">{usd(data?.limits.pro ?? 250)}</p>
                            <p className="text-xs text-text opacity-50 dark:text-text-dark">{t("dashboard.withdraw.pro")}</p>
                        </div>
                        <p className="self-center text-xs text-text opacity-60 dark:text-text-dark">
                            {t("dashboard.withdraw.remaining", { amount: usd(data?.remainingThisWeek ?? 0) })}
                        </p>
                    </div>
                    <p className="flex items-center gap-2 rounded-2xl border border-success/40 bg-success/10 px-4 py-3 text-xs text-success">
                        <Icon icon="ph:info" width={16} height={16} />
                        {t("dashboard.withdraw.free")}
                    </p>
                </div>
            </div>
        </section>
    );
};

const GuestCta = () => {
    const { t } = useTranslation("affiliate");

    return (
        <section className="mx-auto max-w-[1400px] px-4 pb-16 md:px-10">
            <div className={`${card} flex flex-col items-start justify-between gap-4 md:flex-row md:items-center`}>
                <div>
                    <p className="text-xl font-medium text-text dark:text-text-dark">{t("guest.title")}</p>
                    <p className="text-sm text-text opacity-60 dark:text-text-dark">{t("guest.description")}</p>
                </div>
                <Link href="/registration" className="rounded-[20px] bg-gradient px-[50px] py-[15px] text-sm text-text-dark transition hover:brightness-110">
                    {t("guest.cta")}
                </Link>
            </div>
        </section>
    );
};

export default function AffiliatePage() {
    const { t } = useTranslation("affiliate");
    const { user } = useAuth();
    const link = user ? referralLink(SITE_URL, user.username) : "";

    const copyFromHero = () => {
        if (!link) {
            toast.info(t("guest.toast"));
            return;
        }
        void navigator.clipboard.writeText(link).then(() => toast.success(t("dashboard.copied")));
    };

    return (
        <div className="min-h-screen bg-white py-16 dark:bg-bg-dark">
            <Hero onCopy={copyFromHero} />
            <HowItWorks />
            {user ? <Dashboard link={link} /> : <GuestCta />}
        </div>
    );
}

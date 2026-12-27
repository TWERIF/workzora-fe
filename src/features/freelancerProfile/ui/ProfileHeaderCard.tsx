import { User } from "@/features/auth/model/types";
import { useCosmetics } from "@/features/shop/model/useShop";
import { AvatarFrame, BadgeList, ProfileCover, RoleTag, StyledName } from "@/features/shop/ui/Cosmetics";
import { useAuth } from "@/features/auth/model/useAuth";
import Top10BadgeIcon from "@/shared/components/svg/Profile/Top10BadgeIcon";
import VerifiedBadgeIcon from "@/shared/components/svg/Profile/VerifiedBadgeIcon";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import placeHolderAvatar from "../../../../public/images/avatar_placeholder.png";
import { RatingStars } from "./RatingStars";
import "@/shared/i18n/publicProfile";

interface ProfileHeaderCardProps {
    user: User | null | undefined;
    isPro?: boolean;
    isTop10?: boolean;
}

const ONLINE_WINDOW_MS = 5 * 60 * 1000;

function OnlineStatus({ lastSeenAt, isSelf }: { lastSeenAt?: string | null; isSelf: boolean }) {
    const { t, i18n } = useTranslation("publicProfile");
    if (!lastSeenAt && !isSelf) return null;
    const diff = lastSeenAt ? Date.now() - new Date(lastSeenAt).getTime() : 0;
    if (isSelf || diff < ONLINE_WINDOW_MS) {
        return (
            <span className="flex items-center gap-1.5 text-success" suppressHydrationWarning>
                <span className="h-2 w-2 rounded-full bg-success" />
                {t("profile.header.onlineNow")}
            </span>
        );
    }
    const format = new Intl.RelativeTimeFormat(i18n.language, { numeric: "auto" });
    const minutes = Math.round(diff / 60000);
    const time =
        minutes < 60 ? format.format(-minutes, "minute") : minutes < 1440 ? format.format(-Math.round(minutes / 60), "hour") : format.format(-Math.round(minutes / 1440), "day");
    return (
        <span className="text-text-light" suppressHydrationWarning>
            {t("profile.header.lastSeen", { time })}
        </span>
    );
}

export const ProfileHeaderCard = ({ user, isPro = false, isTop10 = false }: ProfileHeaderCardProps) => {
    const { t, i18n } = useTranslation("publicProfile");
    const { user: viewer } = useAuth();
    const { data: cosmeticsMap } = useCosmetics(user?.id ? [user.id] : []);
    const cosmetics = user?.id ? cosmeticsMap?.[user.id] : undefined;

    const fullName =
        user?.firstName || user?.lastName
            ? `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim()
            : t("profile.noData.name");

    const memberSince = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString(i18n.language, {
            month: "long",
            year: "numeric",
        })
        : t("profile.noData.memberSince");

    const avatar = user?.avatarUrl ?? placeHolderAvatar;

    const formatRating = (value: number) =>
        value.toLocaleString(i18n.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    return (
        <section
            className={`relative flex flex-col gap-6 overflow-hidden rounded-36 bg-surface p-6 dark:bg-bg-modalDark sm:flex-row sm:items-center sm:p-9 ${
                cosmetics?.background ? "pt-[136px] sm:pt-[136px]" : ""
            }`}
        >
            {cosmetics?.background && (
                <div className="absolute inset-x-0 top-0 h-[112px]">
                    <ProfileCover background={cosmetics.background} className="size-full" />
                </div>
            )}
            <AvatarFrame frame={cosmetics?.frame} className="size-[153px] shrink-0">
                <div className="relative size-[153px] overflow-hidden rounded-full">
                    <Image src={avatar} alt={fullName} fill sizes="153px" className="object-cover" />
                </div>
            </AvatarFrame>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <p className="flex gap-[6px]">
                        <span className="text-text-light">{t("profile.header.memberSince")}</span>
                        <span className="text-text dark:text-text-dark">{memberSince}</span>
                    </p>
                    <OnlineStatus lastSeenAt={user?.lastSeenAt} isSelf={Boolean(user && viewer?.id === user.id)} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold leading-normal text-text dark:text-text-dark">
                            <StyledName cosmetics={cosmetics}>{fullName}</StyledName>
                        </h1>
                        <div className="flex items-center gap-[6px]">
                            {user?.verification && <VerifiedBadgeIcon />}
                            {isPro && (
                                <span className="flex p-0.5">
                                    <span className="relative size-8 overflow-hidden">
                                        <img
                                            src="/images/profile/wz-badge.webp"
                                            alt=""
                                            className="absolute left-[-209.92%] top-[-181.43%] h-[510.21%] w-[519.84%] max-w-none"
                                        />
                                    </span>
                                </span>
                            )}
                            {isTop10 && <Top10BadgeIcon />}
                            <BadgeList badges={cosmetics?.badges} size={32} />
                            <RoleTag role={cosmetics?.role} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <RatingStars value={user?.ratings ?? 0} />
                        {user?.ratings != null ? (
                            <p className="whitespace-nowrap">
                                <span className="text-xl font-bold text-text dark:text-text-dark">
                                    {formatRating(user.ratings)}
                                </span>{" "}
                                <span className="text-xs text-text-light">/ {formatRating(5)}</span>
                            </p>
                        ) : (
                            <span className="text-xs text-text-light">{t("profile.noData.rating")}</span>
                        )}
                    </div>
                </div>

                <p className="line-clamp-3 whitespace-pre-line text-sm text-text dark:text-text-dark">
                    {user?.bio || t("profile.noData.bio")}
                </p>
            </div>
        </section>
    );
};

import Image from "next/image";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { Cosmetics, EquippedItem } from "../model/api";
import "@/shared/i18n/shop";

const ROLE_STYLES: Record<string, { className: string; icon: string }> = {
    top_freelancer: { className: "bg-[#FDECF1] text-[#D6336C] ring-[#F7C3D3]", icon: "❤" },
    creative_expert: { className: "bg-[#E8F4FD] text-[#2B8BD8] ring-[#BFDDF6]", icon: "♛" },
};

const HIGHLIGHT_STYLES: Record<string, string> = {
    highlight_green: "rounded-md bg-[#7EA310] px-2 text-white",
    highlight_purple: "text-[#C026D3]",
};

const GLOW_STYLES: Record<string, { color: string; shadow: string }> = {
    glow_purple: { color: "text-[#C026D3] dark:text-white", shadow: "[text-shadow:0_0_6px_#C026D3,0_0_14px_#C026D3]" },
    glow_red: { color: "text-[#EF4444] dark:text-white", shadow: "[text-shadow:0_0_6px_#EF4444,0_0_14px_#EF4444]" },
};

export const AvatarFrame = ({ frame, children, className = "" }: { frame?: EquippedItem; children: ReactNode; className?: string }) => (
    <div className={`relative ${className}`}>
        {children}
        {frame?.assetUrl && (
            <Image src={frame.assetUrl} alt="" width={240} height={240} className="pointer-events-none absolute -inset-[12%] size-[124%] max-w-none object-contain" />
        )}
    </div>
);

export const ProfileCover = ({ background, className = "" }: { background?: EquippedItem; className?: string }) =>
    background?.assetUrl ? (
        <div className={`relative overflow-hidden ${className}`}>
            <Image src={background.assetUrl} alt="" fill sizes="1000px" className="object-cover" />
        </div>
    ) : (
        <div className={`bg-gradient-to-r from-success/30 to-success/10 ${className}`} />
    );

export const RoleTag = ({ role }: { role?: EquippedItem }) => {
    const { t } = useTranslation("shop");
    if (!role) return null;
    const style = ROLE_STYLES[role.code] ?? { className: "bg-success/10 text-success ring-success/30", icon: "★" };
    return (
        <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${style.className}`}>
            <span aria-hidden>{style.icon}</span>
            {t(`items.${role.code}`)}
        </span>
    );
};

export const StyledName = ({ cosmetics, children, className = "" }: { cosmetics?: Cosmetics; children: ReactNode; className?: string }) => {
    const highlight = cosmetics?.name_highlight ? HIGHLIGHT_STYLES[cosmetics.name_highlight.code] ?? "" : "";
    const glowStyle = cosmetics?.name_glow ? GLOW_STYLES[cosmetics.name_glow.code] : undefined;
    const glow = glowStyle ? (highlight ? glowStyle.shadow : `${glowStyle.color} ${glowStyle.shadow}`) : "";
    return <span className={`${className} ${highlight} ${glow}`.trim()}>{children}</span>;
};

export const BadgeList = ({ badges, size = 24 }: { badges?: EquippedItem[]; size?: number }) => {
    const { t } = useTranslation("shop");
    if (!badges?.length) return null;
    return (
        <span className="inline-flex items-center gap-1">
            {badges.map((badge) =>
                badge.assetUrl ? (
                    <Image key={badge.code} src={badge.assetUrl} alt={t(`items.${badge.code}`)} title={t(`items.${badge.code}`)} width={size} height={size} className="rounded-full" />
                ) : null,
            )}
        </span>
    );
};

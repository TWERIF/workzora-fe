import { useAuth } from "@/features/auth/model/useAuth";
import { formatNumber } from "@/features/finances/model/format";
import { useWalletSummary } from "@/features/finances/model/useWallet";
import BonusIcon from "@/shared/components/svg/BonusIcon";
import Breadcrumbs from "@/shared/components/ui/BreadCrumbs";
import ButtonGradient from "@/shared/components/ui/Button/ButtonGradient";
import Loader from "@/shared/components/ui/Loader";
import { Icon } from "@iconify/react";
import { isAxiosError } from "axios";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import type { ShopItem, ShopSlot } from "../model/api";
import { toCosmetics, useBuyItems, useEquipItem, useShop } from "../model/useShop";
import { AvatarFrame, BadgeList, ProfileCover, RoleTag, StyledName } from "./Cosmetics";
import "@/shared/i18n/shop";

const SLOTS: ShopSlot[] = ["frame", "background", "role", "name_highlight", "name_glow", "badge"];
const MAX_BADGES = 3;

const Price = ({ value }: { value: number }) => (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-text dark:text-text-dark">
        <BonusIcon className="size-5 shrink-0" />
        {value}
    </span>
);

const ItemVisual = ({ item, name }: { item: ShopItem; name: string }) => {
    const { t } = useTranslation("shop");
    const cosmetics = toCosmetics([item]);

    switch (item.slot) {
        case "frame":
            return (
                <AvatarFrame frame={item} className="mx-auto size-28">
                    <span className="flex size-28 items-center justify-center rounded-full bg-success/15 text-success">
                        <Icon icon="ph:user" width={44} height={44} />
                    </span>
                </AvatarFrame>
            );
        case "background":
            return <ProfileCover background={item} className="h-32 w-full rounded-2xl" />;
        case "role":
            return (
                <div className="flex h-16 items-center justify-center">
                    <RoleTag role={item} />
                </div>
            );
        case "name_highlight":
        case "name_glow":
            return (
                <div className="flex h-16 items-center justify-center text-xl font-bold">
                    <StyledName cosmetics={cosmetics}>{name || t("preview.sampleName")}</StyledName>
                </div>
            );
        case "badge":
            return item.assetUrl ? <Image src={item.assetUrl} alt="" width={64} height={64} className="rounded-full" /> : null;
    }
};

export const ShopPage = () => {
    const { t, i18n } = useTranslation("shop");
    const { user } = useAuth();
    const { data: items, isLoading } = useShop(Boolean(user));
    const { data: wallet } = useWalletSummary(Boolean(user));
    const buy = useBuyItems();
    const equip = useEquipItem();
    const [slot, setSlot] = useState<ShopSlot | "all">("all");
    const [cart, setCart] = useState<string[]>([]);

    const byId = useMemo(() => new Map((items ?? []).map((item) => [item.id, item])), [items]);
    const cartItems = cart.map((id) => byId.get(id)).filter((item): item is ShopItem => Boolean(item));
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const balance = wallet?.bonus ?? 0;

    const preview = useMemo(() => {
        const equipped = (items ?? []).filter((item) => item.equipped);
        const chosenSlots = new Set(cartItems.filter((item) => item.slot !== "badge").map((item) => item.slot));
        const kept = equipped.filter((item) => item.slot === "badge" || !chosenSlots.has(item.slot));
        const badges = [...kept.filter((item) => item.slot === "badge"), ...cartItems.filter((item) => item.slot === "badge")].slice(-MAX_BADGES);
        return toCosmetics([...kept.filter((item) => item.slot !== "badge"), ...cartItems.filter((item) => item.slot !== "badge"), ...badges]);
    }, [items, cartItems]);

    if (isLoading || !items || !user) return <Loader />;

    const name = user.firstName || user.username;

    const toggleCart = (item: ShopItem) =>
        setCart((current) => {
            if (current.includes(item.id)) return current.filter((id) => id !== item.id);
            if (item.slot === "badge") return [...current, item.id];
            return [...current.filter((id) => byId.get(id)?.slot !== item.slot), item.id];
        });

    const checkout = () =>
        buy.mutate(cart, {
            onSuccess: () => {
                setCart([]);
                toast.success(t("cart.success"));
            },
            onError: (error) => {
                const code = isAxiosError(error) ? (error.response?.data as { code?: string } | undefined)?.code : undefined;
                toast.error(t(code === "INSUFFICIENT_BALANCE" ? "cart.errors.insufficient" : code === "ALREADY_OWNED" ? "cart.errors.owned" : "cart.errors.generic"));
            },
        });

    const toggleEquip = (item: ShopItem) =>
        equip.mutate({ itemId: item.id, equipped: !item.equipped }, { onError: () => toast.error(t("cart.errors.generic")) });

    const groups = SLOTS.filter((item) => slot === "all" || item === slot)
        .map((item) => ({ slot: item, items: items.filter((shopItem) => shopItem.slot === item) }))
        .filter((group) => group.items.length > 0);

    return (
        <div className="min-h-screen bg-white dark:bg-bg-dark">
            <main className="mx-auto w-full max-w-[1280px] px-4 pt-32 pb-24 sm:px-6">
                <Breadcrumbs />
                <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-start">
                    <div className="flex min-w-0 flex-col gap-8">
                        <header className="flex flex-wrap items-start justify-between gap-6">
                            <div>
                                <h1 className="text-4xl font-semibold text-text dark:text-text-dark">{t("title")}</h1>
                                <p className="mt-3 max-w-[60ch] text-text-light dark:text-text-muted">{t("subtitle")}</p>
                            </div>
                            <div className="flex items-center gap-3 rounded-3xl bg-[#EEF5DC] px-6 py-4 dark:bg-success/15">
                                <BonusIcon className="shrink-0" />
                                <div>
                                    <p className="text-xs text-text-light dark:text-text-muted">{t("balance")}</p>
                                    <p className="text-2xl font-semibold text-text dark:text-text-dark">{formatNumber(balance, i18n.language)}</p>
                                </div>
                            </div>
                        </header>

                        <section className="rounded-3xl border border-black/10 p-5 dark:border-white/10">
                            <p className="font-medium text-text dark:text-text-dark">{t("preview.title")}</p>
                            <p className="mb-4 text-xs text-text-light dark:text-text-muted">{t("preview.description")}</p>
                            <div className="overflow-hidden rounded-3xl bg-surface dark:bg-input-dark">
                                <ProfileCover background={preview.background} className="h-28 w-full" />
                                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
                                    <AvatarFrame frame={preview.frame} className="-mt-16 size-28 shrink-0">
                                        {user.avatarUrl ? (
                                            <Image src={user.avatarUrl} alt="" width={112} height={112} className="size-28 rounded-full border-4 border-white object-cover dark:border-input-dark" />
                                        ) : (
                                            <span className="flex size-28 items-center justify-center rounded-full border-4 border-white bg-success/20 text-3xl font-semibold text-success dark:border-input-dark">
                                                {name.slice(0, 1).toUpperCase()}
                                            </span>
                                        )}
                                    </AvatarFrame>
                                    <div className="flex min-w-0 flex-col gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <StyledName cosmetics={preview} className="text-2xl font-semibold text-text dark:text-text-dark">
                                                {name}
                                            </StyledName>
                                            <BadgeList badges={preview.badges} />
                                            <RoleTag role={preview.role} />
                                        </div>
                                        <p className="line-clamp-2 text-sm text-text-light dark:text-text-muted">{user.bio || t("preview.sampleBio")}</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <div role="tablist" className="flex flex-wrap gap-2 rounded-full bg-surface p-1 dark:bg-input-dark">
                            {(["all", ...SLOTS] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    role="tab"
                                    aria-selected={slot === item}
                                    onClick={() => setSlot(item)}
                                    className={`flex-1 whitespace-nowrap rounded-full px-4 py-2 text-xs transition ${
                                        slot === item ? "bg-success text-white" : "bg-white text-text hover:bg-success/10 dark:bg-bg-dark dark:text-text-dark"
                                    }`}
                                >
                                    {t(`slots.${item}.title`)}
                                </button>
                            ))}
                        </div>

                        {groups.map((group) => (
                            <section key={group.slot} className="flex flex-col gap-3">
                                <div>
                                    <h2 className="text-2xl font-semibold text-text dark:text-text-dark">{t(`slots.${group.slot}.title`)}</h2>
                                    <p className="text-sm text-text-light dark:text-text-muted">{t(`slots.${group.slot}.description`)}</p>
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                                    {group.items.map((item) => {
                                        const inCart = cart.includes(item.id);
                                        return (
                                            <article
                                                key={item.id}
                                                className={`flex flex-col items-center gap-3 rounded-3xl border bg-surface p-4 text-center dark:bg-input-dark ${
                                                    inCart || item.equipped ? "border-success" : "border-transparent"
                                                }`}
                                            >
                                                <ItemVisual item={item} name={name} />
                                                <p className="text-lg font-semibold text-text dark:text-text-dark">{t(`items.${item.code}`)}</p>
                                                {item.owned ? (
                                                    <button
                                                        type="button"
                                                        disabled={equip.isPending}
                                                        onClick={() => toggleEquip(item)}
                                                        className="rounded-full border border-success px-4 py-1.5 text-xs text-success transition hover:bg-success hover:text-white disabled:opacity-50"
                                                    >
                                                        {item.equipped ? t("actions.unequip") : t("actions.equip")}
                                                    </button>
                                                ) : (
                                                    <div className="flex items-center gap-3">
                                                        <Price value={item.price} />
                                                        <button
                                                            type="button"
                                                            aria-pressed={inCart}
                                                            onClick={() => toggleCart(item)}
                                                            className={`rounded-full px-4 py-1.5 text-xs transition ${
                                                                inCart ? "bg-success text-white" : "border border-success text-success hover:bg-success/10"
                                                            }`}
                                                        >
                                                            {inCart ? t("actions.selected") : t("actions.select")}
                                                        </button>
                                                    </div>
                                                )}
                                            </article>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}
                    </div>

                    <aside className="flex flex-col gap-3 lg:sticky lg:top-[112px]">
                        <section className="rounded-3xl bg-surface p-5 dark:bg-input-dark">
                            <div className="mb-3 flex items-center justify-between">
                                <p className="font-medium text-text dark:text-text-dark">{t("cart.title")}</p>
                                <span className="text-sm text-text-light dark:text-text-muted">({cartItems.length})</span>
                            </div>
                            {cartItems.length === 0 ? (
                                <p className="text-sm text-text-light dark:text-text-muted">{t("cart.empty")}</p>
                            ) : (
                                <ul className="flex flex-col gap-2 border-b border-black/10 pb-3 dark:border-white/10">
                                    {cartItems.map((item) => (
                                        <li key={item.id} className="flex items-center justify-between gap-2 text-sm text-text dark:text-text-dark">
                                            <span>{t(`items.${item.code}`)}</span>
                                            <Price value={item.price} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-sm font-medium text-text dark:text-text-dark">{t("cart.total")}</span>
                                <Price value={total} />
                            </div>
                            {total > balance && <p className="mt-2 text-xs text-red-500">{t("cart.errors.insufficient")}</p>}
                            <ButtonGradient
                                text={t("cart.buy")}
                                onClick={checkout}
                                disabled={!cartItems.length || total > balance || buy.isPending}
                                className="mt-4 w-full disabled:opacity-50"
                            />
                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default ShopPage;

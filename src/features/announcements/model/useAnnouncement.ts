import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useCallback, useState } from "react";
import { getActiveAnnouncement } from "./api";
import type { Announcement } from "./types";

const STORAGE_KEY = "workzora:announcement-seen";

const stamp = (announcement: Announcement) => `${announcement.id}:${announcement.updatedAt}`;

const readSeen = () => {
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

export const youtubeEmbedUrl = (url: string | null) => {
    if (!url) return null;
    try {
        const parsed = new URL(url);
        const host = parsed.hostname.replace(/^(www\.|m\.)/, "");
        const id =
            host === "youtu.be"
                ? parsed.pathname.slice(1)
                : parsed.pathname.startsWith("/embed/") || parsed.pathname.startsWith("/shorts/")
                  ? parsed.pathname.split("/")[2]
                  : parsed.searchParams.get("v");
        return id && /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    } catch {
        return null;
    }
};

export const useAnnouncement = () => {
    const { locale, pathname } = useRouter();
    const [dismissed, setDismissed] = useState<string | null>(null);
    const enabled = typeof window !== "undefined" && !pathname.startsWith("/login") && !pathname.startsWith("/register");
    const { data } = useQuery({
        queryKey: ["announcement", locale],
        queryFn: () => getActiveAnnouncement(locale ?? "uk"),
        enabled,
        staleTime: 5 * 60 * 1000,
    });

    const visible = Boolean(data && enabled && dismissed !== stamp(data) && readSeen() !== stamp(data));

    const dismiss = useCallback(() => {
        if (!data) return;
        try {
            window.localStorage.setItem(STORAGE_KEY, stamp(data));
        } catch {
            setDismissed(stamp(data));
        }
        setDismissed(stamp(data));
    }, [data]);

    return { announcement: visible ? data ?? null : null, dismiss };
};

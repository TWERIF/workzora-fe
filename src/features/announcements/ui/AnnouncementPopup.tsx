import Link from "next/link";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import { useAnnouncement, youtubeEmbedUrl } from "../model/useAnnouncement";
import "@/shared/i18n/notifications";

export default function AnnouncementPopup() {
    const { t } = useTranslation("notifications");
    const { announcement, dismiss } = useAnnouncement();

    useEffect(() => {
        if (!announcement) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") dismiss();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [announcement, dismiss]);

    if (!announcement || typeof document === "undefined") return null;

    const video = youtubeEmbedUrl(announcement.youtubeUrl);
    const isExternal = announcement.linkUrl ? /^https?:\/\//.test(announcement.linkUrl) : false;

    return createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4" onClick={dismiss}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="announcement-title"
                onClick={(event) => event.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-20 bg-white p-6 text-text shadow-xl dark:bg-bg-dark dark:text-text-dark sm:p-8"
            >
                <button
                    type="button"
                    onClick={dismiss}
                    aria-label={t("announcement.close")}
                    title={t("announcement.close")}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none text-text-muted transition-colors hover:bg-black/5 hover:text-text dark:hover:bg-white/10"
                >
                    ×
                </button>
                <h2 id="announcement-title" className="pr-10 text-2xl font-bold">
                    {announcement.title}
                </h2>
                {video && (
                    <div className="mt-5 aspect-video w-full overflow-hidden rounded-xl bg-black">
                        <iframe
                            src={video}
                            title={announcement.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                )}
                {announcement.text && <p className="mt-5 whitespace-pre-line text-base leading-relaxed">{announcement.text}</p>}
                <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        onClick={dismiss}
                        className="rounded-full border border-main-100/30 px-6 py-2.5 text-sm font-medium transition-colors hover:border-success hover:text-success"
                    >
                        {t("announcement.close")}
                    </button>
                    {announcement.linkUrl && (
                        <Link
                            href={announcement.linkUrl}
                            onClick={dismiss}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="rounded-full bg-success px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                        >
                            {announcement.linkLabel || t("announcement.open")}
                        </Link>
                    )}
                </div>
            </div>
        </div>,
        document.body,
    );
}

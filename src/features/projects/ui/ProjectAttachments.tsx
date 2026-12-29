import Image from "next/image";
import { useTranslation } from "react-i18next";

import type { ProjectAttachment } from "../model/types";
import { formatFileSize, isImageAttachment } from "../model/useProjectAttachments";
import "@/shared/i18n/discussion";

export default function ProjectAttachments({ attachments }: { attachments?: ProjectAttachment[] }) {
    const { t } = useTranslation("discussion");
    if (!attachments?.length) return null;

    const images = attachments.filter(isImageAttachment);
    const files = attachments.filter((item) => !isImageAttachment(item));

    return (
        <section className="mt-8">
            <h2 className="mb-3 text-lg font-semibold">{t("attachments.title")}</h2>
            {images.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {images.map((item) => (
                        <a
                            key={item.url}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={item.name}
                            className="relative block aspect-video overflow-hidden rounded-xl border border-border/60 dark:border-white/10"
                        >
                            <Image src={item.url} alt={item.name} fill sizes="(max-width: 640px) 50vw, 300px" className="object-cover transition-transform hover:scale-105" />
                        </a>
                    ))}
                </div>
            )}
            {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                    {files.map((item) => (
                        <li key={item.url}>
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                download={item.name}
                                title={t("attachments.download")}
                                className="flex items-center gap-3 rounded-xl border border-border/60 px-4 py-3 text-sm transition-colors hover:border-success dark:border-white/10"
                            >
                                <span aria-hidden="true">📎</span>
                                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                                <span className="shrink-0 text-xs text-text-muted">{formatFileSize(item.size)}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

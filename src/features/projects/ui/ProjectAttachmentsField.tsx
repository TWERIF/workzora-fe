import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import type { ProjectAttachment } from "../model/types";
import {
    ATTACHMENT_ACCEPT,
    formatFileSize,
    MAX_ATTACHMENT_SIZE,
    MAX_PROJECT_ATTACHMENTS,
    useUploadProjectAttachment,
} from "../model/useProjectAttachments";
import { labelClass } from "../model/fieldStyles";
import "@/shared/i18n/createProject";

interface ProjectAttachmentsFieldProps {
    value: ProjectAttachment[];
    onChange: (next: ProjectAttachment[]) => void;
}

export default function ProjectAttachmentsField({ value, onChange }: ProjectAttachmentsFieldProps) {
    const { t } = useTranslation("createProject");
    const inputRef = useRef<HTMLInputElement>(null);
    const upload = useUploadProjectAttachment();

    const onFiles = async (files: FileList | null) => {
        if (!files?.length) return;
        let next = [...value];
        for (const file of Array.from(files)) {
            if (next.length >= MAX_PROJECT_ATTACHMENTS) {
                toast.error(t("attachments.tooMany", { max: MAX_PROJECT_ATTACHMENTS }));
                break;
            }
            if (file.size > MAX_ATTACHMENT_SIZE) {
                toast.error(t("attachments.tooBig", { name: file.name }));
                continue;
            }
            try {
                const uploaded = await upload.mutateAsync(file);
                next = [...next, uploaded];
                onChange(next);
            } catch {
                toast.error(t("attachments.uploadError", { name: file.name }));
            }
        }
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div>
            <span className={labelClass}>{t("attachments.label")}</span>
            <div className="rounded-20 border border-dashed border-main-10 p-4">
                {value.length > 0 && (
                    <ul className="mb-3 space-y-2">
                        {value.map((item) => (
                            <li key={item.url} className="flex items-center gap-3 text-sm">
                                <span className="min-w-0 flex-1 truncate" title={item.name}>
                                    {item.name}
                                </span>
                                <span className="shrink-0 text-xs text-text-muted">{formatFileSize(item.size)}</span>
                                <button
                                    type="button"
                                    onClick={() => onChange(value.filter((other) => other.url !== item.url))}
                                    aria-label={t("attachments.remove")}
                                    title={t("attachments.remove")}
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg leading-none text-text-muted hover:bg-black/5 hover:text-error dark:hover:bg-white/10"
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={upload.isPending || value.length >= MAX_PROJECT_ATTACHMENTS}
                    className="rounded-full border border-success px-5 py-2 text-sm font-medium text-success transition-colors hover:bg-success hover:text-white disabled:opacity-50"
                >
                    {upload.isPending ? t("attachments.uploading") : t("attachments.add")}
                </button>
                <p className="mt-2 text-xs text-text-muted">{t("attachments.hint", { max: MAX_PROJECT_ATTACHMENTS })}</p>
                <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept={ATTACHMENT_ACCEPT}
                    className="hidden"
                    onChange={(event) => void onFiles(event.target.files)}
                />
            </div>
        </div>
    );
}

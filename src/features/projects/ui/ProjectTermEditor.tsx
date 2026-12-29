import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import type { Project } from "../model/types";
import { projectKeys, useProjects } from "../model/useProjects";
import "@/shared/i18n/discussion";

export default function ProjectTermEditor({ project }: { project: Project }) {
    const { t } = useTranslation("discussion");
    const { updateMutation } = useProjects();
    const queryClient = useQueryClient();
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(String(project.time || 7));

    const days = Number(value);
    const isValid = Number.isInteger(days) && days >= 1 && days <= 365;

    const save = () => {
        if (!isValid) return;
        updateMutation.mutate(
            { id: project.id, body: { time: days } },
            {
                onSuccess: () => {
                    setIsEditing(false);
                    toast.success(t("term.saved"));
                    void queryClient.invalidateQueries({ queryKey: projectKeys.one(project.id) });
                },
                onError: () => toast.error(t("term.error")),
            },
        );
    };

    if (!isEditing) {
        return (
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-20 border border-border/60 p-4 text-sm dark:border-white/10">
                <span className="text-text-muted">{t("term.label")}:</span>
                <span className="font-medium">{project.time ? t("term.days", { count: project.time }) : t("term.notSet")}</span>
                <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    title={t("term.hint")}
                    className="ml-auto text-sm font-medium text-success hover:underline"
                >
                    {t("term.change")}
                </button>
            </div>
        );
    }

    return (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-20 border border-success/40 p-4 text-sm">
            <label htmlFor="project-term" className="text-text-muted">
                {t("term.label")}:
            </label>
            <input
                id="project-term"
                type="text"
                inputMode="numeric"
                value={value}
                onChange={(event) => setValue(event.target.value.replace(/\D/g, "").slice(0, 3))}
                aria-invalid={!isValid}
                className="w-20 rounded-full border border-border bg-transparent px-3 py-1.5 text-center outline-none focus:border-success dark:border-white/20"
            />
            <span className="text-text-muted">{t("term.unit")}</span>
            <div className="ml-auto flex gap-2">
                <button type="button" onClick={() => setIsEditing(false)} className="rounded-full px-4 py-1.5 text-text-muted hover:text-text dark:hover:text-text-dark">
                    {t("term.cancel")}
                </button>
                <button
                    type="button"
                    onClick={save}
                    disabled={!isValid || updateMutation.isPending}
                    className="rounded-full bg-success px-4 py-1.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                    {t("term.save")}
                </button>
            </div>
        </div>
    );
}

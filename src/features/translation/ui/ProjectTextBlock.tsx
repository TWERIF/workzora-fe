import { ProjectHeader } from "@/shared/components/ui/Project/ProjectHeader";
import type { ReactNode } from "react";
import { useTranslate } from "../model/useTranslate";
import TranslateToggle from "./TranslateToggle";

interface ProjectTextBlockProps {
    project: { id: string; title: string; description: string; price?: number | string | null };
    meta?: ReactNode;
}

export default function ProjectTextBlock({ project, meta }: ProjectTextBlockProps) {
    const title = useTranslate({ entityType: "project", entityId: project.id, field: "title", source: project.title });
    const description = useTranslate({ entityType: "project", entityId: project.id, field: "description", source: project.description });
    const available = title.available || description.available;

    const toggle = () => {
        if (title.available) title.toggle();
        if (description.available) description.toggle();
    };

    return (
        <>
            <ProjectHeader title={title.text} price={Number(project.price || 0)} />
            {meta}
            {available && (
                <TranslateToggle
                    className="mb-3"
                    isTranslated={title.isTranslated || description.isTranslated}
                    isLoading={title.isLoading || description.isLoading}
                    isError={title.isError || description.isError}
                    onToggle={toggle}
                />
            )}
            <div className="prose dark:prose-invert max-w-none text-text dark:text-text-dark text-[15px] leading-relaxed">
                <div dangerouslySetInnerHTML={{ __html: description.text }} />
            </div>
        </>
    );
}

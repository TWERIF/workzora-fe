import {
    AlertTriangle,
    ArrowUpRight,
    Gavel,
    History,
    Layers,
    Repeat,
    Scale,
    ShieldAlert,
    Wallet,
    type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import PageMeta from "@/shared/components/seo/PageMeta";
import "@/shared/i18n/sanctionsPolicy";

interface Row {
    label: string;
    text: string;
}

interface Block {
    title: string;
    paragraphs?: string[];
    items?: string[];
}

interface Point {
    title: string;
    rows: Row[];
}

interface Part {
    title: string;
    points: Point[];
}

interface PolicySection {
    id: string;
    eyebrow: string;
    title: string;
    accent?: "error";
    cta?: boolean;
    paragraphs?: string[];
    rows?: Row[];
    blocks?: Block[];
    parts?: Part[];
}

type SectionRefsMap = Record<string, HTMLElement | null>;

const SECTION_ICONS: Record<string, LucideIcon> = {
    general: Scale,
    levels: Layers,
    interim: ShieldAlert,
    violations: AlertTriangle,
    deals: Wallet,
    repeat: Repeat,
    appeal: Gavel,
    changes: History,
};

const LAST_UPDATED = "27.12.2026";

const textClass = "text-text/90 dark:text-text-dark/90";

function toSections(value: unknown): PolicySection[] {
    return Array.isArray(value) ? (value as PolicySection[]) : [];
}

export default function SanctionsPolicy() {
    const { t } = useTranslation("sanctionsPolicy");
    const sections = toSections(t("sections", { returnObjects: true }));
    const [activeSection, setActiveSection] = useState("general");
    const [progress, setProgress] = useState(0);
    const sectionRefs = useRef<SectionRefsMap>({});
    const articleRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const key = (entry.target as HTMLElement).dataset.section;
                        if (key) setActiveSection(key);
                    }
                });
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
        );
        Object.values(sectionRefs.current).forEach((el) => {
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [sections.length]);

    useEffect(() => {
        const onScroll = () => {
            const el = articleRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = rect.height - window.innerHeight * 0.6;
            const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
            setProgress(Math.min(100, (scrolled / Math.max(total, 1)) * 100));
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const registerSection = useCallback((id: string, el: HTMLElement | null) => {
        sectionRefs.current[id] = el;
    }, []);

    const scrollToSection = (key: string) => {
        sectionRefs.current[key]?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark">
            <PageMeta page="sanctionsPolicy" />
            <header className="border-b border-border/60 bg-bg-header dark:border-white/10 dark:bg-bg-dark">
                <div className="mx-auto max-w-5xl px-6 pb-13 pt-32 sm:px-15 lg:pt-[140px]">
                    <div className="h-1 w-14 rounded-full bg-gradient" aria-hidden="true" />
                    <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{t("meta.title")}</h1>
                    <p className="mt-2 text-sm text-muted">
                        {t("meta.updated")}: {LAST_UPDATED}
                    </p>
                    <p className={`mt-6 max-w-2xl text-base leading-relaxed ${textClass}`}>{t("meta.intro")}</p>
                    <p className={`mt-4 max-w-2xl text-base leading-relaxed ${textClass}`}>
                        {t("meta.intro2")}{" "}
                        <Link href="/code-of-conduct" className="font-medium text-success hover:underline">
                            {t("related.codeOfConduct")}
                        </Link>
                    </p>
                </div>
            </header>

            <div className="mx-auto max-w-5xl gap-10 px-6 py-10 sm:px-15 lg:flex lg:items-start">
                <details className="mb-8 rounded-20 border border-border/60 bg-bg-header p-4 shadow-input dark:border-white/10 dark:bg-bg-modalDark dark:shadow-input-dark lg:hidden">
                    <summary className="cursor-pointer select-none text-sm font-medium">{t("toc.label")}</summary>
                    <nav className="mt-3 flex flex-col gap-1">
                        {sections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => scrollToSection(section.id)}
                                className="rounded-lg px-2 py-2 text-left text-sm text-text/80 hover:bg-black/5 dark:text-text-dark/80 dark:hover:bg-white/5"
                            >
                                {section.title}
                            </button>
                        ))}
                    </nav>
                </details>

                <nav aria-label={t("toc.label")} className="sticky top-[128px] hidden w-64 shrink-0 lg:block">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">{t("toc.label")}</p>
                    <div className="relative pl-4">
                        <div className="absolute left-0 top-0 h-full w-px bg-border/70 dark:bg-white/10" />
                        <div
                            className="absolute left-0 top-0 w-px bg-gradient transition-[height] duration-150"
                            style={{ height: `${progress}%` }}
                            aria-hidden="true"
                        />
                        <ul className="flex flex-col gap-1">
                            {sections.map((section) => {
                                const isActive = activeSection === section.id;
                                return (
                                    <li key={section.id}>
                                        <button
                                            onClick={() => scrollToSection(section.id)}
                                            className={[
                                                "w-full rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success",
                                                isActive
                                                    ? "font-medium text-text dark:text-text-dark"
                                                    : "text-muted hover:text-text dark:hover:text-text-dark",
                                            ].join(" ")}
                                            aria-current={isActive ? "true" : undefined}
                                        >
                                            {section.title}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </nav>

                <article ref={articleRef} className="min-w-0 flex-1 space-y-10">
                    {sections.map((section) => (
                        <Section key={section.id} section={section} register={registerSection}>
                            <Paragraphs items={section.paragraphs} />
                            {section.rows && <Rows rows={section.rows} />}
                            {section.blocks?.map((block) => (
                                <div key={block.title} className="mt-6">
                                    <h3 className="text-base font-semibold">{block.title}</h3>
                                    <Paragraphs items={block.paragraphs} />
                                    {block.items && <BulletList items={block.items} />}
                                </div>
                            ))}
                            {section.parts?.map((part) => (
                                <div key={part.title} className="mt-8 first:mt-2">
                                    <h3 className="text-base font-semibold">{part.title}</h3>
                                    <div className="mt-3 space-y-4">
                                        {part.points.map((point) => (
                                            <div
                                                key={point.title}
                                                className="rounded-xl border border-border/60 p-4 dark:border-white/10"
                                            >
                                                <p className="font-medium">{point.title}</p>
                                                <Rows rows={point.rows} compact />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            {section.cta && (
                                <Link
                                    href="/support"
                                    className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-gradient px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success"
                                >
                                    {t("related.support")}
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            )}
                        </Section>
                    ))}
                </article>
            </div>
        </div>
    );
}

interface SectionProps {
    section: PolicySection;
    register: (id: string, el: HTMLElement | null) => void;
    children: ReactNode;
}

function Section({ section, register, children }: SectionProps) {
    const Icon = SECTION_ICONS[section.id] ?? Scale;
    const accentClasses = section.accent === "error" ? "bg-error/10 text-error" : "bg-success/10 text-success";
    return (
        <section
            id={section.id}
            data-section={section.id}
            ref={(el: HTMLElement | null) => register(section.id, el)}
            className="scroll-mt-[136px] rounded-20 border border-border/60 bg-bg-header p-6 shadow-input dark:border-white/10 dark:bg-bg-modalDark dark:shadow-input-dark sm:p-8"
        >
            <div className="flex items-start gap-4">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${accentClasses}`} aria-hidden="true">
                    <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{section.eyebrow}</p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight">{section.title}</h2>
                </div>
            </div>
            <div className="mt-5 text-[15px] leading-relaxed sm:pl-14">{children}</div>
        </section>
    );
}

function Paragraphs({ items }: { items?: string[] }) {
    if (!items?.length) return null;
    return (
        <>
            {items.map((item) => (
                <p key={item} className={`mt-3 first:mt-0 ${textClass}`}>
                    {item}
                </p>
            ))}
        </>
    );
}

function Rows({ rows, compact = false }: { rows: Row[]; compact?: boolean }) {
    return (
        <dl className={compact ? "mt-3 space-y-2" : "mt-4 space-y-3"}>
            {rows.map((row) => (
                <div key={row.label} className="grid gap-1 sm:grid-cols-[200px_1fr] sm:gap-4">
                    <dt className="text-sm font-medium text-muted">{row.label}</dt>
                    <dd className={textClass}>{row.text}</dd>
                </div>
            ))}
        </dl>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="mt-3 space-y-2.5">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
                    <span className={textClass}>{item}</span>
                </li>
            ))}
        </ul>
    );
}

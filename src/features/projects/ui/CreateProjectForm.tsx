"use client";

import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/router";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useAuth } from "@/features/auth/model/useAuth";
import { useUser } from "@/features/users/model/useUsers";

import TipTapEditor from "@/shared/components/ui/TipTapEditor";

import { FormValues, schema } from "../model/schema";
import { useProjects } from "../model/useProjects";
import SpecializationPicker from "@/features/categories/ui/SpecializationPicker";

import ChevronDownIcon from "@/shared/components/svg/ChevronDownIcon";
import UsFlagIcon from "@/shared/components/svg/UsFlagIcon";
import { fieldClass, groupFieldClass, labelClass } from "../model/fieldStyles";
import ProjectBriefChecklist from "./ProjectBriefChecklist";
import ProjectAttachmentsField from "./ProjectAttachmentsField";
import type { ProjectAttachment } from "../model/types";
import "@/shared/i18n/createProject";

interface Currency {
    code: string;
    symbol: string;
    Flag: ComponentType<SVGProps<SVGSVGElement>>;
}

const USD: Currency = { code: "USD", symbol: "$", Flag: UsFlagIcon };
const CURRENCIES: Currency[] = [USD];

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return (
        <p role="alert" className="mt-1.5 text-xs text-error">
            {message}
        </p>
    );
}

export default function CreateProjectForm() {
    const { t } = useTranslation("createProject");
    const tError = (message?: string) =>
        message ? t(message, { ns: ["common", "createProject"] }) : "";

    const { createMutation } = useProjects();
    const { user } = useAuth();
    const router = useRouter();
    const freelancerParam = typeof router.query.freelancerId === "string" ? router.query.freelancerId : undefined;
    const invitedId = freelancerParam && UUID_PATTERN.test(freelancerParam) ? freelancerParam : undefined;
    const { data: invited } = useUser(invitedId);
    const invitedName = invited ? `${invited.firstName ?? ""} ${invited.lastName ?? ""}`.trim() || invited.username : "";

    const [currencyCode, setCurrencyCode] = useState(USD.code);
    const [attachments, setAttachments] = useState<ProjectAttachment[]>([]);
    const currency = CURRENCIES.find((item) => item.code === currencyCode) ?? USD;

    const form = useForm({
        defaultValues: {
            title: "",
            description: "",
            price: 0,
            categories: [] as string[],
            time: 7,
            isUrgent: false as boolean,
        } satisfies FormValues,

        onSubmit: async ({ value }) => {
            const result = schema.safeParse(value);

            if (!result.success) {
                result.error.issues.forEach((issue) => {
                    toast.error(tError(issue.message));
                });
                return;
            }

            try {
                const created = await createMutation.mutateAsync({ ...result.data, attachments, invitedFreelancerId: invited ? invitedId : undefined });

                toast.success(t(invited ? "toast.success_offer" : "toast.success_created"));

                form.reset();
                setAttachments([]);
                if (invited && created?.id) void router.push(`/activeProjects/discussion/${created.id}`);
            } catch {
                toast.error(t("toast.error_creating"));
            }
        },
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
            }}
            className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_316px]"
        >
            <div className="min-w-0">
                <h1 className="mb-8 text-3xl font-bold text-text dark:text-text-dark sm:text-[40px] sm:leading-tight">
                    {t("form.heading")}
                </h1>

                {invited && (
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-20 border border-success/40 bg-success/10 px-5 py-4 text-sm text-text dark:text-text-dark">
                        <span>
                            {t("offer.banner")}{" "}
                            <Link href={`/public-profile/${invited.id}`} className="font-semibold text-success hover:underline">
                                {invitedName}
                            </Link>
                            . {t("offer.hint")}
                        </span>
                        <Link href="/create-project" className="text-xs text-text-muted underline hover:text-success">
                            {t("offer.makePublic")}
                        </Link>
                    </div>
                )}

                <div className="space-y-6">
                    <form.Field
                        name="title"
                        validators={{
                            onChange: ({ value }) => {
                                const res = schema.shape.title.safeParse(value);
                                return res.success ? undefined : tError(res.error.issues[0]?.message);
                            },
                        }}
                        children={(field) => {
                            const error = field.state.meta.errors[0];
                            return (
                                <div>
                                    <label htmlFor={field.name} className={labelClass}>
                                        {t("form.title_label")}
                                    </label>
                                    <input
                                        id={field.name}
                                        type="text"
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        placeholder={t("form.title_placeholder")}
                                        aria-invalid={Boolean(error)}
                                        className={`${fieldClass(Boolean(error))} h-[50px] px-4`}
                                    />
                                    <FieldError message={error} />
                                </div>
                            );
                        }}
                    />

                    <div className="grid items-start gap-x-3 gap-y-6 sm:grid-cols-2">
                        <form.Field
                            name="price"
                            validators={{
                                onChange: ({ value }) => {
                                    const res = schema.shape.price.safeParse(value);
                                    return res.success ? undefined : tError(res.error.issues[0]?.message);
                                },
                            }}
                            children={(field) => {
                                const error = field.state.meta.errors[0];
                                return (
                                    <div>
                                        <label htmlFor={field.name} className={labelClass}>
                                            {t("form.price_label")}
                                        </label>
                                        <div className={groupFieldClass(Boolean(error))}>
                                            <span className="flex w-12 shrink-0 items-center justify-center border-r border-inherit text-lg">
                                                {currency.symbol}
                                            </span>
                                            <input
                                                id={field.name}
                                                type="text"
                                                inputMode="numeric"
                                                value={field.state.value === 0 ? "" : field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => {
                                                    const onlyDigits = e.target.value.replace(/\D/g, "");
                                                    const parsedValue = onlyDigits ? parseInt(onlyDigits, 10) : 0;

                                                    field.handleChange(parsedValue);
                                                }}
                                                aria-invalid={Boolean(error)}
                                                className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
                                            />
                                        </div>
                                        {error ? (
                                            <FieldError message={error} />
                                        ) : (
                                            <p className="mt-2 text-xs text-text-muted">
                                                {t("form.price_hint")}
                                            </p>
                                        )}
                                    </div>
                                );
                            }}
                        />

                        <div>
                            <label htmlFor="currency" className={labelClass}>
                                {t("form.currency_label")}
                            </label>
                            <div className="relative">
                                <currency.Flag className="pointer-events-none absolute left-[15px] top-1/2 h-4 w-[22px] -translate-y-1/2" />
                                <select
                                    id="currency"
                                    value={currency.code}
                                    onChange={(e) => setCurrencyCode(e.target.value)}
                                    className={`${fieldClass(false)} h-[50px] cursor-pointer appearance-none pl-[43px] pr-10`}
                                >
                                    {CURRENCIES.map((item) => (
                                        <option key={item.code} value={item.code}>
                                            {t(`form.currency_options.${item.code}`)}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 text-text dark:text-text-dark" />
                            </div>
                        </div>
                    </div>

                    <form.Field
                        name="time"
                        validators={{
                            onChange: ({ value }) => {
                                const res = schema.shape.time.safeParse(value);
                                return res.success ? undefined : tError(res.error.issues[0]?.message);
                            },
                        }}
                        children={(field) => {
                            const error = field.state.meta.errors[0];
                            return (
                                <div className="sm:max-w-[50%] sm:pr-1.5">
                                    <label htmlFor={field.name} className={labelClass}>
                                        {t("form.time_label")}
                                    </label>
                                    <div className={groupFieldClass(Boolean(error))}>
                                        <input
                                            id={field.name}
                                            type="text"
                                            inputMode="numeric"
                                            value={field.state.value === 0 ? "" : field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => {
                                                const onlyDigits = e.target.value.replace(/\D/g, "").slice(0, 3);
                                                field.handleChange(onlyDigits ? parseInt(onlyDigits, 10) : 0);
                                            }}
                                            aria-invalid={Boolean(error)}
                                            className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
                                        />
                                        <span className="flex shrink-0 items-center border-l border-inherit px-4 text-sm text-text-muted">
                                            {t("form.time_unit")}
                                        </span>
                                    </div>
                                    {error ? <FieldError message={error} /> : <p className="mt-2 text-xs text-text-muted">{t("form.time_hint")}</p>}
                                </div>
                            );
                        }}
                    />

                    <form.Field
                        name="categories"
                        validators={{
                            onChange: ({ value }) => {
                                const res = schema.shape.categories.safeParse(value);
                                return res.success ? undefined : tError(res.error.issues[0]?.message);
                            },
                        }}
                        children={(field) => (
                            <SpecializationPicker
                                label={t("form.categories_label")}
                                max={3}
                                value={field.state.value as string[]}
                                onChange={field.handleChange}
                                error={field.state.meta.errors[0]}
                            />
                        )}
                    />

                    <form.Field
                        name="description"
                        validators={{
                            onChange: ({ value }) => {
                                const res = schema.shape.description.safeParse(value);
                                return res.success ? undefined : tError(res.error.issues[0]?.message);
                            },
                        }}
                        children={(field) => {
                            const error = field.state.meta.errors[0];
                            return (
                                <div>
                                    <span className={labelClass}>{t("form.description_label")}</span>
                                    <div className={error ? "rounded-20 border border-error" : ""}>
                                        <TipTapEditor
                                            value={field.state.value}
                                            onChange={(html) => field.handleChange(html)}
                                        />
                                    </div>
                                    <FieldError message={error} />
                                </div>
                            );
                        }}
                    />

                    <ProjectAttachmentsField value={attachments} onChange={setAttachments} />

                    <form.Field
                        name="isUrgent"
                        children={(field) => (
                            <label className="flex cursor-pointer items-start gap-3 rounded-20 border border-main-10 p-4 transition-colors hover:border-primary">
                                <input
                                    type="checkbox"
                                    checked={field.state.value}
                                    onChange={(event) => field.handleChange(event.target.checked)}
                                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary"
                                />
                                <span>
                                    <span className="block text-sm font-semibold">{t("form.urgent_label")}</span>
                                    <span className="block text-xs text-main-50">{t("form.urgent_hint")}</span>
                                </span>
                            </label>
                        )}
                    />
                </div>
            </div>

            <ProjectBriefChecklist isPending={createMutation.isPending} />
        </form>
    );
}

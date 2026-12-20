import ScrollRow from "@/shared/components/ui/ScrollRow";
import { useTranslation } from "react-i18next";
import { BLOG_TAGS } from "../model/types";
import "@/shared/i18n/blog";

interface CategoryTabsProps {
    value: string | null;
    onChange: (tag: string | null) => void;
}

export const CategoryTabs = ({ value, onChange }: CategoryTabsProps) => {
    const { t } = useTranslation("blog");
    const items = [{ value: null, key: "all" }, ...BLOG_TAGS];

    return (
        <ScrollRow role="tablist" className="flex gap-3 rounded-full bg-main-5 p-3">
            {items.map((item) => {
                const active = item.value === value;
                return (
                    <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(item.value)}
                        className={`h-14 min-w-[120px] flex-1 shrink-0 whitespace-nowrap rounded-full px-6 text-base transition-colors ${
                            active ? "bg-gradient text-white" : "bg-background hover:text-primary"
                        }`}
                    >
                        {t(`blog.categories.${item.key}`)}
                    </button>
                );
            })}
        </ScrollRow>
    );
};

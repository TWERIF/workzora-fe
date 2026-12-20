import UserCardHeader from "@/features/directory/ui/UserCardHeader";
import type { Cosmetics } from "@/features/shop/model/api";
import { useTranslation } from "react-i18next";
import type { TopClient } from "../model/types";
import { LastActivityBlock } from "./LastActivityBlock";
import { LastReviewBlock } from "./LastReviewBlock";
import "@/shared/i18n/topClients";

export const ClientCard = ({ client, cosmetics }: { client: TopClient; cosmetics?: Cosmetics }) => {
    const { t } = useTranslation("topClients");

    const fullName = `${client.firstName ?? ""} ${client.lastName ?? ""}`.trim() || t("card.anonymous");
    const rating = Number(client.ratings) || 0;
    const about = client.bio || client.position;

    return (
        <article className="flex flex-col justify-center gap-6 rounded-[24px] bg-surface p-4 transition-colors sm:rounded-36 sm:p-9 dark:bg-bg-modalDark">
            <UserCardHeader id={client.id} name={fullName} avatarUrl={client.avatarUrl} about={about} rating={rating} isVerified={Boolean(client.isVerified)} cosmetics={cosmetics} />

            {client.lastReview ? (
                <LastReviewBlock review={client.lastReview} />
            ) : (
                client.lastProject && <LastActivityBlock project={client.lastProject} />
            )}
        </article>
    );
};

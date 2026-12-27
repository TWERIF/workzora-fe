import { $api } from "@/shared/components/http";
import type { Announcement } from "./types";

export const getActiveAnnouncement = async (locale: string) => {
    const res = await $api.get<{ announcement: Announcement | null }>("/announcements/active", { params: { locale } });
    return res.data.announcement;
};

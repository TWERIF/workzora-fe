import { $api } from "@/shared/components/http";
import type { ProStatus } from "./types";

export const getProStatus = async () => (await $api.get<ProStatus>("/pro")).data;

export const subscribePro = async () => (await $api.post<ProStatus>("/pro/subscribe")).data;

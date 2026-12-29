import { useMutation } from "@tanstack/react-query";
import { uploadProjectAttachment } from "./api";

export const MAX_PROJECT_ATTACHMENTS = 10;
export const MAX_ATTACHMENT_SIZE = 20 * 1024 * 1024;
export const ATTACHMENT_ACCEPT = ".jpg,.jpeg,.png,.webp,.gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar";

export const useUploadProjectAttachment = () => useMutation({ mutationFn: uploadProjectAttachment });

export const isImageAttachment = (attachment: { type: string; url: string }) =>
    attachment.type.startsWith("image/") || /\.(jpe?g|png|webp|gif)$/i.test(attachment.url);

export const formatFileSize = (bytes: number) =>
    bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

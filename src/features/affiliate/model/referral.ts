const REF_COOKIE = "wz_ref";
const REF_MAX_AGE = 30 * 24 * 60 * 60;
const REF_PATTERN = /^[A-Za-z0-9._-]{1,100}$/;

export const saveReferral = (ref: string) => {
    if (typeof document === "undefined" || !REF_PATTERN.test(ref)) return;
    document.cookie = `${REF_COOKIE}=${encodeURIComponent(ref)}; Max-Age=${REF_MAX_AGE}; Path=/; SameSite=Lax`;
};

export const readReferral = (): string | undefined => {
    if (typeof document === "undefined") return undefined;
    const entry = document.cookie.split("; ").find((item) => item.startsWith(`${REF_COOKIE}=`));
    if (!entry) return undefined;
    const value = decodeURIComponent(entry.slice(REF_COOKIE.length + 1));
    return REF_PATTERN.test(value) ? value : undefined;
};

export const referralLink = (origin: string, username: string) => `${origin}/?ref=${encodeURIComponent(username)}`;

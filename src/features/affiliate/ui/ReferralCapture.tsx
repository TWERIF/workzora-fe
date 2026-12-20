import { useRouter } from "next/router";
import { useEffect } from "react";
import { saveReferral } from "../model/referral";

export const ReferralCapture = () => {
    const { query, isReady } = useRouter();
    const ref = typeof query.ref === "string" ? query.ref : undefined;

    useEffect(() => {
        if (isReady && ref) saveReferral(ref);
    }, [isReady, ref]);

    return null;
};

export default ReferralCapture;

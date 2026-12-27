import { useEffect, useRef } from "react";
import { useUnreadNotifications } from "./useNotifications";

const SOUND_URL = "/sounds/notification.mp3";

export const useNotificationSound = () => {
    const { data } = useUnreadNotifications();
    const previous = useRef<number | null>(null);
    const audio = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const total = data?.total;
        if (total === undefined) return;
        if (previous.current !== null && total > previous.current) {
            audio.current ??= new Audio(SOUND_URL);
            audio.current.currentTime = 0;
            void audio.current.play().catch(() => undefined);
        }
        previous.current = total;
    }, [data?.total]);
};

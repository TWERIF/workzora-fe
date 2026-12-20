import { useEffect, useState, type ImgHTMLAttributes } from "react";

export default function DeferredImage({ src, alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
    const [ready, setReady] = useState(false);

    useEffect(() => setReady(true), []);

    return <img loading="lazy" decoding="async" {...props} alt={alt} src={ready ? src : undefined} />;
}

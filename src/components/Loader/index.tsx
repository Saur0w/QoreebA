"use client";

import styles from "./style.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useEffect } from "react";

gsap.registerPlugin(useGSAP);

interface LoaderProps {
    onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
    const loaderRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLSpanElement>(null);
    const percentRef = useRef<HTMLSpanElement>(null);
    const onCompleteRef = useRef(onComplete);

    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useGSAP(() => {
        const mm = gsap.matchMedia();


    }, { scope: loaderRef });
    return (
        <section className={styles.loader} ref={loaderRef} aria-label="Loading portfolio">
            <div className={styles.bottomBar}>
                <span className={styles.percent} ref={percentRef}>
                    0%
                </span>
            </div>
        </section>
    )
}
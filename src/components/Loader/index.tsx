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

        mm.add("(prefers-reduced-motion: reduce)", () => {
            if (percentRef.current) {
                percentRef.current.textContent = "100%";
            }

            gsap.set(lineRef.current, {
                scaleX: 1
            });

            onCompleteRef.current();
        });

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const counter = { value: 0 };
            const tl = gsap.timeline();

            tl.to(counter, {
                value: 100,
                duration: 2,
                ease: "power2.inOut",
                onUpdate: () => {
                    if (percentRef.current) {
                        percentRef.current.textContent = `${Math.round(counter.value)}%`;
                    }
                }
            })
                .to(lineRef.current, {
                    scaleX: 1,
                    duration: 2,
                    ease: "power2.inOut"
                }, "<")
                .to(loaderRef.current, {
                    opacity: 0,
                    duration: 0.45,
                    ease: "power2.out",
                    onComplete: () => {
                        onCompleteRef.current();
                    }
                });
        });
    }, { scope: loaderRef });
    return (
        <section
            className={styles.loader}
            ref={loaderRef}
            aria-label="Loading portfolio"
        >
            <div className={styles.bottomBar}>
                <div className={styles.left}>
                    <span className={styles.label}>Pls be patient</span>
                    <span className={styles.track} aria-hidden="true">
                        <span className={styles.fill} ref={lineRef} />
                    </span>
                </div>
                <span className={styles.percent} ref={percentRef}>
                    0%
                </span>
            </div>
        </section>
    )
}   
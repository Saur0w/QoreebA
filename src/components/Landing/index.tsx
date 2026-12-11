"use client";

import styles from "./style.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import React, { useCallback, useRef, useState } from "react";
import Loader from "@/components/Loader";
import { Flip } from "gsap/Flip";
import Image from "next/image";

gsap.registerPlugin(Flip, useGSAP);

const IMG = [
    { url: "/images/flip/1.png" },
    { url: "/images/flip/2.png" },
    { url: "/images/flip/3.png" },
    { url: "/images/flip/5.png" },
    { url: "/images/flip/6.jpg" },
];

export default function Landing() {
    const landingRef = useRef<HTMLElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    const handleLoadComplete = useCallback(() => {
        setIsLoaded(true);
    }, []);
    return (
        <section className={styles.landing} ref={landingRef}>
            {!isLoaded && <Loader onComplete={handleLoadComplete} />}
            <div className={styles.content} data-ready={isLoaded}>
                <div className={styles.gallery} ref={galleryRef} data-phase="stacked">
                    {IMG.map((item, index) => (
                        <div
                            key={item.url}
                            className={styles.card}
                            style={{ "--stack-z": IMG.length - index } as React.CSSProperties}
                        >
                            <div className={styles.cardInner}>
                                <Image
                                    src={item.url}
                                    alt={`Featured work ${index + 1}`}
                                    fill
                                    priority
                                    className={styles.image}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
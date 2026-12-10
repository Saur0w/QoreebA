"use client";

import styles from "./style.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useCallback, useRef, useState } from "react";
import Loader from "@/components/Loader";

gsap.registerPlugin(useGSAP);

export default function Landing() {
    const landingRef = useRef<HTMLElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    const handleLoadComplete = useCallback(() => {
        setIsLoaded(true);
    }, []);
    return (
        <section className={styles.landing} ref={landingRef}>
            {!isLoaded && <Loader onComplete={handleLoadComplete} />}
            <div className={styles.content} data-ready={isLoaded}>

            </div>
        </section>
    );
}
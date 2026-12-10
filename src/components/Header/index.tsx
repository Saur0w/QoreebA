"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";

const NAV_LINKS = [
  { label: "Works", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Playground", href: "/playground" },
] as const;

const DESIGNER_TZ = {
  timeZone: "America/Chicago",
  label: "CST", 
};

function formatDesignerTime(date: Date): string {
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: DESIGNER_TZ.timeZone,
  }).format(date);

  return `${time}, ${DESIGNER_TZ.label}`;
}

export default function Header() {
  const pathname = usePathname();
  const [timeLabel, setTimeLabel] = useState("");

  useEffect(() => {
    const update = () => setTimeLabel(formatDesignerTime(new Date()));
    update();

    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Qoreeb
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`${styles.navLink} ${isActive ? styles.active : ""}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.meta}>
          <span className={styles.time}>{timeLabel || "\u00A0"}</span>
          <a href="mailto:hello@qoreeb.design" className={styles.email}>
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
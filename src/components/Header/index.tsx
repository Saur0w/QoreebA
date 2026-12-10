"use client";

import styles from "./style.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

interface NavProps {
  id: string;
  link: string;
}

const NAV_LINKS: NavProps[] = [
  {
    id: "Works",
    link: "/"
  },
  {
    id: "About",
    link: "/"
  },
  {
    id: "Playground",
    link: "/"
  }
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>

      </div>
      <nav className={styles.nav}>
        
      </nav>
    </header>
  )
}
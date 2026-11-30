"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/data/portfolio";
import styles from "../Hero.module.css";

export default function PhotoStage() {
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const host = frame.current;
    const img = photo.current;
    if (!host || !img) return;
    let disposed = false;
    let rafId = 0;

    const canTilt =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tilt = (event: PointerEvent) => {
      if (rafId) return;
      const x = event.clientX;
      const y = event.clientY;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (disposed) return;
        host.style.setProperty("--portrait-yaw", `${(x / window.innerWidth - 0.5) * 12}deg`);
        host.style.setProperty("--portrait-pitch", `${(0.5 - y / window.innerHeight) * 5}deg`);
      });
    };

    if (canTilt) {
      window.addEventListener("pointermove", tilt, { passive: true });
    }

    const settled = () => {
      if (disposed) return;
      host.dataset.scene = "ready";
      window.dispatchEvent(new Event("portfolio:scene-settled"));
    };

    const enhance = async () => {
      try {
        await img.decode();
        settled();
      } catch {
        settled();
      }
    };
    void enhance();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (canTilt) {
        window.removeEventListener("pointermove", tilt);
      }
    };
  }, []);

  return (
    <div className={styles.stage} ref={frame}>
      <Image
        className={styles.portrait}
        ref={photo}
        src={siteConfig.portrait.src}
        alt={siteConfig.portrait.alt}
        width={1003}
        height={1254}
        sizes="(max-width: 680px) 320px, 665px"
        fetchPriority="high"
        loading="eager"
        quality={75}
      />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Lenis from "lenis";

export const ease = [0.22, 1, 0.36, 1] as const;

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Yumuşak kaydırma (yalnızca fareli cihazlarda) + sayfa içi bağlantılar */
export function SmoothScroll() {
  useEffect(() => {
    const native = window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches;
    let lenis: Lenis | undefined;
    let id = 0;
    if (!native) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      const raf = (t: number) => {
        lenis!.raf(t);
        id = requestAnimationFrame(raf);
      };
      id = requestAnimationFrame(raf);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const m = href.match(/^\/?#(.+)$/);
      if (!m || (href.startsWith("/") && location.pathname !== "/")) return;
      const el = document.getElementById(m[1]);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", `#${m[1]}`);
      if (lenis) lenis.scrollTo(el, { offset: -84 });
      else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 84, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => (lenis ? lenis.scrollTo(el, { offset: -84, immediate: true }) : el.scrollIntoView()), 60);
    }
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}

export function Reveal({ children, delay = 0, y = 24, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease }} className={className}>
      {children}
    </motion.div>
  );
}

/** Satır satır maskeli yükselen başlık */
export function Lines({ lines, className = "", delay = 0, as: Tag = "h2" }: { lines: React.ReactNode[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <motion.span className="block" initial={{ y: "108%" }} animate={inView ? { y: "0%" } : undefined} transition={{ duration: 1.05, delay: delay + i * 0.1, ease }}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Bölüm etiketi: altın süs + başlık */
export function Eyebrow({ children, light = false, center = false }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`label mb-6 flex items-center gap-3 ${center ? "justify-center" : ""} ${light ? "text-champagne" : "text-gold-deep"}`}>
      <span className={`text-[10px] ${light ? "text-champagne" : "text-gold"}`}>✦</span>
      {children}
      {center && <span className={`text-[10px] ${light ? "text-champagne" : "text-gold"}`}>✦</span>}
    </p>
  );
}

/** Mıknatıslı öğe */
export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return <span ref={ref} className="inline-block transition-transform duration-500 ease-[var(--ease-soft)]">{children}</span>;
}

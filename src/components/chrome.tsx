"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { halls, nav, site, whatsappUrl } from "@/lib/data";
import { ease, Magnetic } from "./motion";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" aria-hidden>
        <circle cx="20" cy="20" r="18.5" stroke={light ? "#e8d8bb" : "#a47b2e"} strokeWidth="1" />
        <path d="M20 9 L28 30 M20 9 L12 30 M15 23 H25" stroke={light ? "#fbf8f3" : "#1a2340"} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20" cy="6.5" r="1.6" fill={light ? "#e8d8bb" : "#a47b2e"} />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-[26px] font-semibold tracking-[0.22em] ${light ? "text-pearl" : "text-midnight"}`}>ARYA</span>
        <span className={`mt-0.5 block text-[9.5px] uppercase tracking-[0.32em] ${light ? "text-champagne" : "text-gold-deep"}`}>Balo & Kongre</span>
      </span>
    </span>
  );
}

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const overHero = path === "/" && !scrolled && !open;
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${overHero ? "" : "bg-pearl/90 shadow-[0_1px_0_rgba(164,123,46,0.25)] backdrop-blur-xl"}`}>
        <div className="mx-auto flex h-[82px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <Link href="/"><Logo light={overHero} /></Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`group relative py-2 text-[14px] tracking-wide transition-colors ${overHero ? "text-pearl/85 hover:text-pearl" : "text-ink/75 hover:text-midnight"}`}>
                {n.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-center scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Magnetic>
              <Link href="/#planlayici" className={`hidden h-12 items-center rounded-full px-6 text-[14px] tracking-wide transition-colors sm:inline-flex ${overHero ? "bg-pearl text-midnight hover:bg-champagne" : "bg-midnight text-pearl hover:bg-midnight-2"}`}>Teklif al</Link>
            </Magnetic>
            <button onClick={() => setOpen((v) => !v)} className={`grid h-12 w-12 place-items-center rounded-full border lg:hidden ${overHero ? "border-pearl/40" : "border-midnight/20"}`} aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}>
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 transition-all duration-300 ${overHero ? "bg-pearl" : "bg-ink"} ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 transition-all duration-300 ${overHero ? "bg-pearl" : "bg-ink"} ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="fixed inset-0 z-40 flex flex-col bg-pearl px-6 pb-8 pt-28 lg:hidden">
            <nav className="flex flex-col items-center text-center" aria-label="Mobil menü">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-[2.2rem] text-midnight">{n.label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="ornament mx-auto my-6 w-40" />
            <div className="mt-auto grid gap-3">
              <Link href="/#planlayici" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-midnight tracking-wide text-pearl">Teklif al</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-full border border-midnight/20"><WaIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-midnight text-pearl">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-20 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Logo light />
          <p className="mt-6 max-w-lg font-serif text-[1.6rem] italic leading-snug text-champagne">“Her etkinlik, bir kez yaşanır. Biz o geceyi kusursuz kılmak için buradayız.”</p>
          <div className="ornament mt-8 w-48 opacity-70" />
        </div>
        <div className="mt-14 grid gap-10 text-[14.5px] md:grid-cols-3">
          <div>
            <p className="label mb-4 text-champagne">Salonlar</p>
            <ul className="space-y-2.5 text-pearl/80">{halls.map((h) => <li key={h.slug}><Link href={`/salonlar/${h.slug}`} className="hover:text-champagne">{h.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="label mb-4 text-champagne">İletişim</p>
            <address className="space-y-2.5 not-italic text-pearl/80">
              <p>{site.address}</p>
              <p><a href={site.phoneHref} className="hover:text-champagne">{site.phoneDisplay}</a></p>
              <p><a href={`mailto:${site.email}`} className="hover:text-champagne">{site.email}</a></p>
            </address>
          </div>
          <div>
            <p className="label mb-4 text-champagne">Keşif ziyareti</p>
            <p className="text-pearl/80">{site.hours}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/#planlayici" className="inline-flex h-11 items-center rounded-full bg-pearl px-5 text-[13.5px] text-midnight">Teklif al</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-pearl/25 px-5 text-[13.5px]"><WaIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-pearl/15 pt-6 text-[12.5px] text-pearl/55 md:flex-row md:justify-between">
          <p>Kapasiteler oturma düzenine ve sahne kurulumuna göre değişir. Görseller temsilidir.</p>
          <div className="flex gap-5">
            <Link href="/kvkk" className="hover:text-pearl">KVKK</Link>
            <span>© {new Date().getFullYear()} {site.short}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

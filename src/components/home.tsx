"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { events, faqs, gallery, halls, layouts, site, steps, tech } from "@/lib/data";
import { ease, Eyebrow, Lines, Magnetic, Reveal } from "./motion";

const H2 = "font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1]";
const SPARKS = [
  [12, 22, 0], [28, 14, 1.2], [44, 30, 2.1], [63, 18, 0.6], [78, 26, 1.8], [88, 12, 2.6], [20, 44, 1.4], [70, 40, 0.3], [52, 10, 2.9], [36, 52, 0.9],
];

/* ───────── Açılış ───────── */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const s = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden" aria-labelledby="hero-title">
      <motion.div style={{ y, scale: s }} className="absolute inset-0">
        <Image src="/img/balo.jpg" alt="Kristal avizelerle aydınlatılmış altın tonlu balo salonu" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#120f08]/90 via-[#120f08]/55 to-[#120f08]/35 sm:via-[#120f08]/25" />
      <div className="absolute inset-0" aria-hidden>
        {SPARKS.map(([x, yy, d], i) => <span key={i} className="sparkle" style={{ left: `${x}%`, top: `${yy}%`, animationDelay: `${d}s` }} />)}
      </div>
      <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 text-pearl sm:px-8 lg:pb-20">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="label flex items-center gap-3 text-champagne">
          <span>✦</span> {site.district} · {site.city} <span>✦</span>
        </motion.p>
        <h1 id="hero-title" className="mt-6 max-w-[15ch] font-serif text-[clamp(3.2rem,8vw,8rem)] font-medium leading-[0.95]">
          <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.1, ease }} className="block">Işıltının</motion.span>
          <motion.em initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.25, ease }} className="block text-champagne">en zarif hali.</motion.em>
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease }} className="max-w-lg text-[17.5px] leading-relaxed text-pearl/85">
            1.600 kişiye kadar düğünler, galalar ve kongreler için kristal balo salonu, gün ışıklı salonlar, teras ve beş toplantı salonu.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.65, ease }} className="flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/#planlayici" className="inline-flex h-14 items-center rounded-full bg-gradient-to-r from-gold to-[#c9a24d] px-8 text-[15px] tracking-wide text-white shadow-xl shadow-gold/30">Etkinliğini planla</Link>
            </Magnetic>
            <Link href="/#salonlar" className="inline-flex h-14 items-center rounded-full border border-pearl/40 px-8 text-[15px] tracking-wide backdrop-blur transition-colors hover:bg-pearl/10">Salonları keşfet</Link>
          </motion.div>
        </div>
        <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }} className="mt-14 grid grid-cols-2 gap-6 border-t border-pearl/20 pt-6 sm:grid-cols-4">
          {[{ k: "1.600", v: "kişiye kadar kokteyl" }, { k: "4", v: "salon ve teras" }, { k: "5", v: "toplantı salonu" }, { k: "9 m", v: "tavan yüksekliği" }].map((f) => (
            <div key={f.v}>
              <dt className="font-serif text-[2.4rem] font-medium leading-none text-champagne">{f.k}</dt>
              <dd className="mt-1 text-[13px] tracking-wide text-pearl/70">{f.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

/* ───────── Etkinlik türleri ───────── */
export function Events() {
  const [id, setId] = useState(events[0].id);
  const e = events.find((x) => x.id === id)!;
  return (
    <section id="etkinlikler" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col items-center text-center">
          <Eyebrow center>Etkinlikler</Eyebrow>
          <Lines className={H2} lines={["Bir mekân,", <em key="a" className="text-gold-deep">sayısız hikâye.</em>]} />
          <div className="mt-8 inline-flex flex-wrap justify-center gap-1 rounded-full border border-gold/30 bg-white p-1.5" role="tablist" aria-label="Etkinlik türleri">
            {events.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)} className={`relative rounded-full px-5 py-2.5 text-[14px] tracking-wide transition-colors ${x.id === id ? "text-pearl" : "text-ink/70 hover:text-midnight"}`}>
                {x.id === id && <motion.span layoutId="evt" className="absolute inset-0 rounded-full bg-midnight" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                <span className="relative">{x.label}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease }} className="grid items-center gap-8 lg:grid-cols-12">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] lift lg:col-span-7">
              <Image src={e.image} alt={e.label} fill sizes="(min-width:1024px) 56vw, 100vw" className="object-cover" />
            </div>
            <div className="lg:col-span-5">
              <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.05]">{e.title}</h3>
              <p className="mt-4 text-[16.5px] leading-relaxed text-mute">{e.text}</p>
              <ul className="mt-7 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 border-b border-gold/20 pb-3 text-[15.5px]"><span className="text-gold">✦</span>{p}</li>
                ))}
              </ul>
              <Link href="/#planlayici" className="mt-8 inline-flex h-12 items-center rounded-full bg-midnight px-6 text-[14px] tracking-wide text-pearl">Bu etkinlik için planla</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ───────── Salonlar ───────── */
export function Halls() {
  return (
    <section id="salonlar" className="scroll-mt-24 bg-midnight px-5 py-24 text-pearl sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 flex flex-col items-center text-center">
          <Eyebrow center light>Salonlar</Eyebrow>
          <Lines className={H2} lines={["Her ölçeğe", <em key="a" className="gold-text">bir salon.</em>]} />
        </div>
        <div className="space-y-6">
          {halls.map((h, i) => (
            <Reveal key={h.slug}>
              <article className={`grid items-stretch overflow-hidden rounded-[2rem] bg-pearl text-ink lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative min-h-[280px] lg:col-span-6">
                  <Image src={h.image} alt={h.name} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-5 top-5 rounded-full bg-pearl/90 px-3 py-1 text-[12px] tracking-wide text-gold-deep">{h.tag}</span>
                </div>
                <div className="flex flex-col p-7 sm:p-10 lg:col-span-6">
                  <h3 className="font-serif text-[2.4rem] font-medium leading-tight">{h.name}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-mute">{h.d}</p>
                  <dl className="mt-6 grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-gold/25 bg-gold/25 text-center">
                    {layouts.map((l) => (
                      <div key={l.id} className="bg-white px-2 py-3">
                        <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">{l.label}</dt>
                        <dd className="mt-1 font-serif text-[1.6rem] font-semibold text-midnight">{h.cap[l.id]}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {[`${h.area}`, `Tavan ${h.height}`, ...h.features].map((f) => <span key={f} className="rounded-full bg-ivory px-3 py-1.5 text-[12.5px] text-ink/75">{f}</span>)}
                  </div>
                  <Link href={`/salonlar/${h.slug}`} className="mt-auto inline-flex items-center gap-2 pt-7 text-[14px] tracking-wide text-gold-deep">Salon detayları <span>→</span></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Teknik altyapı ───────── */
export function Tech() {
  return (
    <section id="teknik" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Eyebrow>Teknik altyapı</Eyebrow>
          <Lines className={H2} lines={["Kongreden", <em key="a" className="text-gold-deep">canlı yayına.</em>]} />
          <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-mute">Kurumsal etkinliklerde sahne, ses, çeviri ve yayın altyapısını teknik ekibimiz kurar ve etkinlik boyunca yönetir.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2rem] lift">
            <Image src="/img/kongre.jpg" alt="Kongre düzeninde kurulmuş salon" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {tech.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.06}>
              <div className="h-full rounded-[1.5rem] border border-gold/20 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/10">
                <span className="font-serif text-[2rem] italic text-gold">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-[1.6rem] font-semibold">{t.t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-mute">{t.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Galeri ───────── */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="galeri" className="scroll-mt-24 bg-ivory px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col items-center text-center">
          <Eyebrow center>Galeri</Eyebrow>
          <Lines className={H2} lines={["Detaylarda", <em key="a" className="text-gold-deep">saklı zarafet.</em>]} />
        </div>
        <div className="columns-2 gap-4 lg:columns-4">
          {gallery.map((g, i) => (
            <button key={g.src} onClick={() => setOpen(i)} className={`group relative mb-4 block w-full overflow-hidden rounded-[1.5rem] ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} aria-label={`${g.t} görselini büyüt`}>
              <Image src={g.src} alt={g.t} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-pearl/90 px-3 py-1.5 text-left text-[12.5px] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{g.t}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-[#0d0f1a]/90 p-4 backdrop-blur" onClick={() => setOpen(null)} role="dialog" aria-label={gallery[open].t}>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} className="relative h-[78vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={gallery[open].src} alt={gallery[open].t} fill sizes="100vw" className="rounded-2xl object-contain" />
            </motion.div>
            <p className="absolute bottom-6 text-pearl/85">{gallery[open].t}</p>
            <button onClick={() => setOpen(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-pearl text-midnight" aria-label="Kapat">✕</button>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + gallery.length) % gallery.length); }} className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-pearl/90 text-midnight" aria-label="Önceki">←</button>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % gallery.length); }} className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-pearl/90 text-midnight" aria-label="Sonraki">→</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── Süreç ───────── */
export function Steps() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 flex flex-col items-center text-center">
          <Eyebrow center>Süreç</Eyebrow>
          <Lines className={H2} lines={["Keşiften", <em key="a" className="text-gold-deep">büyük geceye.</em>]} />
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t}>
              <Reveal delay={i * 0.08}>
                <div className="relative h-full rounded-[1.5rem] border border-gold/20 bg-white p-7 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold font-serif text-[1.6rem] italic text-gold-deep">{i + 1}</span>
                  <h3 className="mt-5 font-serif text-[1.5rem] font-semibold">{s.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{s.d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── SSS ───────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-ivory px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-10 flex flex-col items-center text-center">
          <Eyebrow center>Sık sorulanlar</Eyebrow>
          <Lines className={H2} lines={["Merak", <em key="a" className="text-gold-deep">ettikleriniz.</em>]} />
        </div>
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className="border-b border-gold/25">
              <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center gap-4 py-6 text-left">
                <span className="flex-1 font-serif text-[1.45rem] font-semibold leading-snug sm:text-[1.6rem]">{f.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold text-gold-deep transition-transform ${on ? "rotate-45 bg-gold text-white" : ""}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                    <p className="pb-6 pr-12 text-[16px] leading-relaxed text-mute">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────── İletişim şeridi ───────── */
export function ContactBand() {
  return (
    <section className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative overflow-hidden rounded-[2.5rem]">
        <Image src="/img/bursa.jpg" alt="Uludağ eteklerinde Bursa şehir manzarası" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/20" />
        <div className="relative mx-auto max-w-[1260px] px-6 py-20 text-pearl sm:px-12 lg:py-28">
          <Eyebrow light>Keşif ziyareti</Eyebrow>
          <Lines className="max-w-2xl font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1]" lines={["Salonları", <em key="a" className="text-champagne">birlikte gezelim.</em>]} />
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-pearl/80">{site.hours}. {site.address}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><Link href="/iletisim" className="inline-flex h-14 items-center rounded-full bg-pearl px-8 text-[15px] tracking-wide text-midnight">Ziyaret planla</Link></Magnetic>
            <a href={site.phoneHref} className="inline-flex h-14 items-center rounded-full border border-pearl/35 px-8 text-[15px] tracking-wide">{site.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

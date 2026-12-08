"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { halls, layouts, type Layout } from "@/lib/data";
import { ease, Eyebrow, Lines } from "./motion";

/* =========================================================
   1. Açılış Perdesi — Altın Monogram Çizim Animasyonu
   ========================================================= */
export function WeddingIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("arya-intro")) return;
    sessionStorage.setItem("arya-intro", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="arya-intro"
          className="fixed inset-0 z-[100] grid place-items-center bg-midnight"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease }}
        >
          <div className="text-center">
            <svg viewBox="0 0 64 64" className="mx-auto h-24 w-24" aria-hidden="true">
              <motion.circle
                cx="32"
                cy="32"
                r="30"
                fill="none"
                stroke="#e8d8bb"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease }}
              />
              <motion.circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#a47b2e"
                strokeWidth="0.6"
                strokeDasharray="1 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.2, ease }}
              />
              <motion.path
                d="M32 14 L45 48 M32 14 L19 48 M23.5 37 H40.5"
                fill="none"
                stroke="#fbf8f3"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.4, ease }}
              />
              <motion.circle
                cx="32"
                cy="9.5"
                r="2"
                fill="#e8d8bb"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.1, ease }}
              />
            </svg>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.45em" }}
              transition={{ duration: 1.4, delay: 0.6, ease }}
              className="mt-7 pl-[0.45em] font-serif text-3xl text-pearl"
            >
              ARYA
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 0.9, delay: 1, ease }}
              className="mt-2 text-[10px] uppercase tracking-[0.38em] text-champagne"
            >
              Balo & Kongre Merkezi
            </motion.p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 1.0, ease }}
              className="ornament mx-auto mt-5 block w-48"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   2. Akıllı Masa Planı — Kuşbakışı Animasyonlu Yerleşim
   ========================================================= */
type Slot = { x: number; y: number; w: number; h: number; r: number };
const N = 28;

function slotsFor(id: Layout): Slot[] {
  const out: Slot[] = [];
  if (id === "banket") {
    const ys = [140, 225, 310, 395];
    for (const y of ys) {
      for (let c = 0; c < 8; c++) {
        if ((y === 225 || y === 310) && (c === 3 || c === 4)) continue;
        out.push({ x: 70 + c * 95 - 22, y: y - 22, w: 44, h: 44, r: 22 });
      }
    }
  } else if (id === "sinif") {
    for (const y of [135, 200, 325, 390]) {
      for (let c = 0; c < 7; c++) {
        out.push({ x: 140 + c * 76, y: y - 14, w: 62, h: 24, r: 4 });
      }
    }
  } else if (id === "kokteyl") {
    for (let k = 0; k < N; k++) {
      const a = k * 2.399963;
      const rr = 40 + Math.sqrt(k / N) * 230;
      out.push({
        x: 400 + Math.cos(a) * rr * 1.35 - 13,
        y: 282 + Math.sin(a) * rr * 0.6 - 13,
        w: 26,
        h: 26,
        r: 13,
      });
    }
  } else {
    // tiyatro
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        out.push({ x: 115 + c * 84, y: 160 + r * 64, w: 72, h: 14, r: 4 });
      }
    }
  }
  return out.slice(0, N);
}

const perUnit: Record<Layout, number> = {
  banket: 10,
  tiyatro: 20,
  sinif: 6,
  kokteyl: 8,
};

export function SeatingPlan() {
  const [lay, setLay] = useState<Layout>("banket");
  const [guests, setGuests] = useState(400);
  const slots = useMemo(() => slotsFor(lay), [lay]);
  const L = layouts.find((l) => l.id === lay)!;
  const fits = halls.filter((h) => guests <= h.cap[lay]);
  const units = Math.ceil(guests / perUnit[lay]);

  return (
    <section id="masa-duzeni" className="scroll-mt-24 bg-ivory px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Akıllı masa planı</Eyebrow>
            <Lines
              className="font-serif text-[clamp(2.6rem,5.2vw,4.8rem)] font-medium leading-[1]"
              lines={["Düzeninizi", <em key="b" className="text-gold-deep">şimdiden görün.</em>]}
            />
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-mute">
            Masa düzenlerini canlı olarak karşılaştırın, davetli sayınızı seçin; size en uygun salonu anında önerelim.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-midnight p-4 sm:p-8 lg:col-span-8">
            <svg viewBox="0 0 800 500" className="w-full" role="img" aria-label={`${L.label} kuşbakışı yerleşim planı`}>
              <defs>
                <pattern id="arya-floor" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M24 0H0V24" fill="none" stroke="#e8d8bb" strokeOpacity=".08" />
                </pattern>
                <radialGradient id="arya-pist">
                  <stop offset="0" stopColor="#e8d8bb" stopOpacity=".35" />
                  <stop offset="1" stopColor="#a47b2e" stopOpacity=".05" />
                </radialGradient>
              </defs>
              <rect x="10" y="10" width="780" height="480" rx="18" fill="url(#arya-floor)" stroke="#e8d8bb" strokeOpacity=".25" />
              <motion.rect
                animate={{ x: lay === "tiyatro" ? 180 : 260, width: lay === "tiyatro" ? 440 : 280 }}
                y="30"
                height="56"
                rx="8"
                fill="#283463"
                stroke="#e8d8bb"
                strokeOpacity=".6"
                transition={{ duration: 0.85, ease }}
              />
              <text x="400" y="64" textAnchor="middle" fill="#e8d8bb" fontSize="13" letterSpacing="4">
                SAHNE
              </text>
              <motion.ellipse
                cx="400"
                cy="267"
                animate={{
                  rx: lay === "banket" ? 92 : lay === "sinif" ? 180 : 0,
                  ry: lay === "banket" ? 62 : lay === "sinif" ? 32 : 0,
                  opacity: lay === "kokteyl" || lay === "tiyatro" ? 0 : 1,
                }}
                fill="url(#arya-pist)"
                stroke="#e8d8bb"
                strokeOpacity=".5"
                strokeDasharray="4 6"
                transition={{ duration: 0.85, ease }}
              />
              {lay === "banket" && (
                <motion.text
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x="400"
                  y="271"
                  textAnchor="middle"
                  fill="#e8d8bb"
                  fontSize="11"
                  letterSpacing="3"
                >
                  DANS PİSTİ
                </motion.text>
              )}
              {slots.map((s, k) => (
                <motion.rect
                  key={k}
                  initial={false}
                  animate={{ x: s.x, y: s.y, width: s.w, height: s.h, rx: s.r }}
                  transition={{ duration: 0.85, delay: k * 0.012, ease }}
                  fill="#fbf8f3"
                  fillOpacity={lay === "tiyatro" ? 0.78 : 0.92}
                  stroke="#a47b2e"
                  strokeWidth="1.5"
                />
              ))}
              <rect x="360" y="468" width="80" height="14" rx="3" fill="#a47b2e" fillOpacity=".6" />
              <text x="400" y="460" textAnchor="middle" fill="#fbf8f3" fillOpacity=".55" fontSize="10" letterSpacing="3">
                GİRİŞ
              </text>
            </svg>
            <p className="mt-3 text-center text-xs text-pearl/45">
              Temsili kuşbakışı plan · Gerçek yerleşim salon keşfinde netleştirilir.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="grid grid-cols-2 gap-2">
              {layouts.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLay(l.id)}
                  aria-pressed={lay === l.id}
                  className={`rounded-2xl border p-4 text-left transition duration-300 ${
                    lay === l.id
                      ? "border-midnight bg-midnight text-pearl"
                      : "border-midnight/15 bg-pearl text-ink hover:border-midnight/40"
                  }`}
                >
                  <p className="font-serif text-xl leading-tight">{l.label}</p>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={lay}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-mute"
              >
                {L.d}
              </motion.p>
            </AnimatePresence>

            <div className="rounded-[1.75rem] bg-pearl p-6">
              <div className="flex items-baseline justify-between">
                <p className="label text-mute">Davetli sayısı</p>
                <p className="font-serif text-4xl tabular-nums text-midnight">
                  {guests.toLocaleString("tr-TR")}
                </p>
              </div>
              <input
                type="range"
                min={50}
                max={1600}
                step={10}
                value={guests}
                onChange={(e) => setGuests(+e.target.value)}
                className="mt-4 w-full accent-[#a47b2e]"
                aria-label="Davetli sayısı"
              />
              <div className="mt-1 flex justify-between text-xs text-mute">
                <span>50</span>
                <span>1.600</span>
              </div>
              <p className="mt-4 text-sm text-ink">
                Yaklaşık <b className="font-semibold">{units}</b>{" "}
                {lay === "tiyatro" ? "oturma sırası" : lay === "kokteyl" ? "bistro masa" : "masa"}
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-midnight p-6 text-pearl">
              <p className="label text-champagne">✦ Önerilen salonlar</p>
              <AnimatePresence mode="popLayout">
                {fits.length ? (
                  fits.map((h) => (
                    <motion.div
                      key={h.slug}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Link
                        href={`/salonlar/${h.slug}`}
                        className="group mt-3 flex items-center justify-between border-b border-pearl/10 pb-3 last:border-none last:pb-0"
                      >
                        <span>
                          <span className="block font-serif text-xl">{h.name}</span>
                          <span className="text-xs text-pearl/55">
                            Bu düzende {h.cap[lay].toLocaleString("tr-TR")} kişiye kadar
                          </span>
                        </span>
                        <span className="text-champagne transition group-hover:translate-x-1">→</span>
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  <motion.p key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-sm text-pearl/65">
                    Bu düzen ve davetli sayısı için özel bir kurgu hazırlayabiliriz.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   3. Dekorasyon Konfigüratörü — Canlı Masa Atmosferi
   ========================================================= */
const flowers = [
  { id: "beyaz", t: "Beyaz güller", c: ["#fbf7ef", "#efe6d6", "#e5d9c3", "#ffffff"], leaf: "#7d8a6a" },
  { id: "pudra", t: "Pudra ve şakayık", c: ["#f3d3d1", "#e8b4b8", "#f8e4e1", "#d99aa1"], leaf: "#8b927a" },
  { id: "bordo", t: "Bordo ve mürdüm", c: ["#7a1f2b", "#a33a47", "#5c1520", "#c45a63"], leaf: "#5d6650" },
  { id: "kir", t: "Kır çiçekleri", c: ["#f2c14e", "#e57a44", "#b7d1e8", "#f6f1e7"], leaf: "#6f8a4f" },
];
const lights = [
  { id: "mum", t: "Mum ışığı", bg: ["#3a2a17", "#111629"], glow: "#ffb45e" },
  { id: "kristal", t: "Kristal ışıltı", bg: ["#242d47", "#0f1424"], glow: "#e9f0ff" },
  { id: "los", t: "Loş ve romantik", bg: ["#3a1b2a", "#11101d"], glow: "#ff8aa0" },
];
const cloths = [
  { id: "fildisi", t: "Fildişi", c: "#f2ebde", s: "#d9cdb8" },
  { id: "sampanya", t: "Şampanya", c: "#e2cb98", s: "#b89d68" },
  { id: "gece", t: "Gece mavisi", c: "#1e2a4a", s: "#121a30" },
];

export function DecorConfigurator() {
  const [f, setF] = useState(flowers[0]);
  const [l, setL] = useState(lights[0]);
  const [c, setC] = useState(cloths[0]);

  const blooms = useMemo(() => {
    const out: { x: number; y: number; r: number; k: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4;
      const rr = 8 + (i % 7) * 7;
      out.push({
        x: 300 + Math.cos(a) * rr * 1.6,
        y: 205 - Math.abs(Math.sin(a)) * rr * 0.9 - (i % 3) * 6,
        r: 9 + (i % 4) * 2.5,
        k: i % 4,
      });
    }
    return out;
  }, []);

  return (
    <section className="relative overflow-hidden bg-midnight px-5 py-24 text-pearl sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow light>Dekorasyon stüdyosu</Eyebrow>
          <Lines
            className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[1]"
            lines={["Masanızı", <em key="b" className="text-champagne">siz tasarlayın.</em>]}
          />
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-pearl/65">
            Çiçek paletini, ışık atmosferini ve masa örtüsünü seçin; davet masanızın hissini anında önizleyin.
          </p>

          <div className="mt-8 grid gap-6">
            <div>
              <p className="label mb-3 text-champagne">Çiçek paleti</p>
              <div className="flex flex-wrap gap-2">
                {flowers.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => setF(x)}
                    aria-pressed={f.id === x.id}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm transition ${
                      f.id === x.id
                        ? "border-champagne bg-champagne/15 text-pearl"
                        : "border-pearl/15 text-pearl/65 hover:border-pearl/40"
                    }`}
                  >
                    <span className="flex -space-x-1">
                      {x.c.slice(0, 3).map((cc) => (
                        <span key={cc} className="h-3.5 w-3.5 rounded-full border border-midnight" style={{ background: cc }} />
                      ))}
                    </span>
                    {x.t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label mb-3 text-champagne">Işık atmosferi</p>
              <div className="flex flex-wrap gap-2">
                {lights.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => setL(x)}
                    aria-pressed={l.id === x.id}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm transition ${
                      l.id === x.id
                        ? "border-champagne bg-champagne/15 text-pearl"
                        : "border-pearl/15 text-pearl/65 hover:border-pearl/40"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full" style={{ background: x.glow, boxShadow: `0 0 10px ${x.glow}` }} />
                    {x.t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label mb-3 text-champagne">Masa örtüsü</p>
              <div className="flex flex-wrap gap-2">
                {cloths.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => setC(x)}
                    aria-pressed={c.id === x.id}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm transition ${
                      c.id === x.id
                        ? "border-champagne bg-champagne/15 text-pearl"
                        : "border-pearl/15 text-pearl/65 hover:border-pearl/40"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-pearl/30" style={{ background: x.c }} />
                    {x.t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[2rem] border border-champagne/25 shadow-2xl">
            <svg viewBox="0 0 600 420" className="block w-full" role="img" aria-label={`${f.t}, ${l.t}, ${c.t} örtü ile masa önizlemesi`}>
              <defs>
                <radialGradient id="arya-room" cx="50%" cy="30%" r="80%">
                  <motion.stop offset="0" animate={{ stopColor: l.bg[0] }} transition={{ duration: 0.9 }} />
                  <motion.stop offset="1" animate={{ stopColor: l.bg[1] }} transition={{ duration: 0.9 }} />
                </radialGradient>
                <radialGradient id="arya-glow">
                  <motion.stop offset="0" animate={{ stopColor: l.glow }} stopOpacity=".55" />
                  <stop offset="1" stopColor="#000" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="arya-cloth" x1="0" y1="0" x2="0" y2="1">
                  <motion.stop offset="0" animate={{ stopColor: c.c }} transition={{ duration: 0.7 }} />
                  <motion.stop offset="1" animate={{ stopColor: c.s }} transition={{ duration: 0.7 }} />
                </linearGradient>
              </defs>
              <rect width="600" height="420" fill="url(#arya-room)" />
              <circle cx="300" cy="145" r="190" fill="url(#arya-glow)" />

              {/* Masa örtüsü */}
              <path d="M70 290 Q300 250 530 290 L555 420 L45 420 Z" fill="url(#arya-cloth)" />
              <ellipse cx="300" cy="292" rx="230" ry="38" fill={c.c} stroke="#a47b2e" strokeOpacity=".35" />

              {/* Şamdan & Mumlar */}
              {[195, 405].map((cx) => (
                <g key={cx}>
                  <rect x={cx - 4} y="220" width="8" height="58" rx="3" fill="#fbf8f3" />
                  <ellipse cx={cx} cy="278" rx="14" ry="4" fill="#c9a24d" />
                  <motion.ellipse
                    cx={cx}
                    cy="211"
                    rx="4"
                    ry="8"
                    fill={l.glow}
                    animate={{ scaleY: [1, 1.18, 0.95, 1], opacity: [0.85, 1, 0.9, 0.85] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                </g>
              ))}

              {/* Altın vazo */}
              <path d="M278 232 L322 232 L314 282 L286 282 Z" fill="#c9a24d" opacity=".85" />
              <ellipse cx="300" cy="282" rx="18" ry="5" fill="#a47b2e" />

              {/* Yapraklar ve çiçek aranjmanı */}
              <ellipse cx="300" cy="212" rx="88" ry="32" fill={f.leaf} opacity=".65" />
              {blooms.map((b, idx) => (
                <motion.circle
                  key={idx}
                  cx={b.x}
                  cy={b.y}
                  r={b.r}
                  animate={{ fill: f.c[b.k] }}
                  transition={{ duration: 0.6, delay: idx * 0.015 }}
                  stroke="#000"
                  strokeOpacity=".08"
                />
              ))}

              {/* Supla tabakları */}
              {[165, 300, 435].map((px) => (
                <g key={px}>
                  <ellipse cx={px} cy="322" rx="34" ry="11" fill="#c9a24d" opacity=".7" />
                  <ellipse cx={px} cy="321" rx="26" ry="8" fill="#fbf8f3" opacity=".92" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}


/* =========================================================
   4. Örnek Davet Menüleri (Sekmeli)
   ========================================================= */
const SAMPLE_MENUS = [
  {
    id: "dugun",
    label: "Düğün Menüsü",
    sub: "Dört kap sıcak servis · Tadım dahil",
    courses: [
      { k: "Karşılama", v: "Somon fümeli kanepeler, peynir kulesi, taze meyveli hoş geldiniz kokteyli" },
      { k: "Başlangıç", v: "Zeytinyağlı enginar kalbi, isli patlıcan beğendi, Ege otları ve tulum peyniri" },
      { k: "Ara Sıcak", v: "Trüf yağlı mantarlı su böreği veya ıspanaklı krep bohça" },
      { k: "Ana Yemek", v: "Ağır ateşte dana bonfile, patates püresi, kuşkonmaz ve demi-glace sos" },
      { k: "Pasta & İkram", v: "Kişiye özel tasarım düğün pastası, sınırsız soft içecek ve çay/kahve servisi" },
    ],
  },
  {
    id: "kokteyl",
    label: "Kokteyl Prolonge",
    sub: "Bistro masalı · Ayakta ikram akışı",
    courses: [
      { k: "Soğuk İkramlar", v: "Mini brioche sandviçler, avokadolu bruschetta, peynir ve şarküteri istasyonu" },
      { k: "Sıcak İkramlar", v: "Mini çıtır börekler, susamlı tavuk şiş, mini köfte ve patates kroket" },
      { k: "Tatlı Köşesi", v: "Makaron kulesi, mini ekler, meyve tartöletleri ve çikolata şelalesi" },
      { k: "İçecek Barı", v: "Ev yapımı limonata, taze meyve kokteylleri ve barista kahve servisi" },
    ],
  },
  {
    id: "gala",
    label: "Gala & Kongre",
    sub: "Kurumsal davetler ve ödül törenleri",
    courses: [
      { k: "Başlangıç Tabağı", v: "Akdeniz yeşillikleri, keçi peyniri, nar soslu köz biber ve zeytinyağlı seçki" },
      { k: "Ara Sıcak", v: "Kremalı mantarlı vol-au-vent" },
      { k: "Ana Yemek", v: "Fırınlanmış kuzu tandır veya ızgara levrek, sebze buketi ve safranlı pilav" },
      { k: "Tatlı", v: "Sıcak çikolatalı sufle, vanilyalı dondurma ve filtre kahve servisi" },
    ],
  },
];

export function SampleMenus() {
  const [tab, setTab] = useState(SAMPLE_MENUS[0].id);
  const current = SAMPLE_MENUS.find((m) => m.id === tab)!;

  return (
    <section id="menuler" className="scroll-mt-24 bg-pearl px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Mutfak & İkram</Eyebrow>
            <Lines
              className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[1]"
              lines={["Örnek davet", <em key="a" className="text-gold-deep">menülerimiz.</em>]}
            />
          </div>
          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-gold/30 bg-white p-1.5">
            {SAMPLE_MENUS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setTab(m.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  tab === m.id ? "bg-midnight text-pearl shadow" : "text-ink/70 hover:text-midnight"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
            className="rounded-[2rem] border border-gold/25 bg-white p-7 shadow-xl sm:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold/20 pb-5">
              <h3 className="font-serif text-3xl text-midnight">{current.label}</h3>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">{current.sub}</span>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {current.courses.map((c, idx) => (
                <div key={c.k} className="rounded-2xl bg-ivory/70 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                    0{idx + 1} · {c.k}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{c.v}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* =========================================================
   5. Çift & Organizasyon Yorumları
   ========================================================= */
const REVIEWS = [
  {
    name: "Ece & Kaan Yıldırım",
    event: "Kristal Balo Salonu · 650 Kişi",
    quote: "Karşılama kokteylinden gece sonuna kadar tek bir aksaklık bile yaşamadık. Misafirlerimiz hâlâ yemekleri ve ışık atmosferini konuşuyor.",
  },
  {
    name: "Merve & Burak Aktaş",
    event: "Zümrüt Teras · Nişan Daveti",
    quote: "Gün batımında terasta çekilen fotoğraflarımız hayal ettiğimizden bile güzel oldu. Koordinatörümüz her detayı biz düşünmeden çözdü.",
  },
  {
    name: "Uludağ Teknoloji Zirvesi",
    event: "Kongre & Gala · 900 Katılımcı",
    quote: "Simultane çeviri, LED ekran ve paralel toplantı odaları sorunsuz çalıştı. Kurumsal etkinlikler için Bursa'daki en düzenli mekân.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-ivory px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 text-center">
          <Eyebrow center>Misafirlerimizden</Eyebrow>
          <Lines
            className="font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1]"
            lines={["Unutulmayan gecelerden", <em key="a" className="text-gold-deep">gerçek notlar.</em>]}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <article key={r.name} className="flex flex-col justify-between rounded-[2rem] border border-gold/20 bg-white p-8 shadow-lg">
              <div>
                <p className="text-gold tracking-[0.2em]">★★★★★</p>
                <p className="mt-4 font-serif text-[1.25rem] italic leading-relaxed text-midnight">“{r.quote}”</p>
              </div>
              <div className="mt-6 border-t border-gold/15 pt-4">
                <p className="font-semibold text-midnight">{r.name}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-mute">{r.event}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

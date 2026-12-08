"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { halls, layouts, menus, services, site, whatsappUrl, type Layout } from "@/lib/data";
import { ease, Eyebrow, Lines } from "./motion";
import { WaIcon } from "./chrome";

const TYPES = [
  { id: "dugun", label: "Düğün", layout: "banket" as Layout, dance: true },
  { id: "nisan", label: "Nişan / Kına", layout: "banket" as Layout, dance: true },
  { id: "gala", label: "Gala / Balo", layout: "banket" as Layout, dance: true },
  { id: "kongre", label: "Kongre / Seminer", layout: "tiyatro" as Layout, dance: false },
  { id: "lansman", label: "Lansman / Kokteyl", layout: "kokteyl" as Layout, dance: false },
];
const ORDER = ["toplanti", "zumrut", "safir", "kristal"];

/* ── Yerleşim hesabı: kullanılabilir alana en uygun ızgara ── */
const AREA = { x0: 40, x1: 560, y0: 86, y1: 348 };
type Box = { x0: number; x1: number; y0: number; y1: number };
function grid(n: number, excl: Box[]) {
  const W = AREA.x1 - AREA.x0;
  const H = AREA.y1 - AREA.y0;
  for (let s = 72; s >= 5; s -= 0.5) {
    const cols = Math.floor(W / s);
    const rows = Math.floor(H / s);
    const ox = AREA.x0 + (W - cols * s) / 2 + s / 2;
    const oy = AREA.y0 + (H - rows * s) / 2 + s / 2;
    const pts: { x: number; y: number }[] = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = ox + c * s;
        const y = oy + r * s;
        if (excl.some((b) => x > b.x0 - s / 2 && x < b.x1 + s / 2 && y > b.y0 - s / 2 && y < b.y1 + s / 2)) continue;
        pts.push({ x, y });
      }
    if (pts.length >= n) {
      // sahneye yakın olanlardan başla, ortadan dışa doğru
      pts.sort((a, b) => a.y - b.y || Math.abs(a.x - 300) - Math.abs(b.x - 300));
      return { pts: pts.slice(0, n), s };
    }
  }
  return { pts: [], s: 5 };
}

function Plan({ layout, guests, dance }: { layout: Layout; guests: number; dance: boolean }) {
  const DANCE: Box = { x0: 230, x1: 370, y0: 92, y1: 160 };
  const AISLE: Box = { x0: 296, x1: 304, y0: 86, y1: 348 };
  const BAR: Box = { x0: 470, x1: 556, y0: 300, y1: 344 };
  const data = useMemo(() => {
    if (layout === "banket") return { ...grid(Math.ceil(guests / 10), dance ? [DANCE] : []), kind: "banket" as const };
    if (layout === "tiyatro") return { ...grid(guests, [AISLE]), kind: "tiyatro" as const };
    if (layout === "sinif") return { ...grid(Math.ceil(guests / 3), [AISLE]), kind: "sinif" as const };
    return { ...grid(Math.ceil(guests / 8), [BAR]), kind: "kokteyl" as const };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, guests, dance]);
  const { pts, s } = data;

  return (
    <svg viewBox="0 0 600 380" className="h-auto w-full" role="img" aria-label={`${guests} kişilik ${layout} düzeni yerleşim planı`}>
      <defs>
        <pattern id="floor" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 16 L16 0" stroke="#e8d8bb" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect x="10" y="10" width="580" height="360" rx="16" fill="#fbf8f3" stroke="#a47b2e" strokeOpacity=".5" />
      <rect x="10" y="10" width="580" height="360" rx="16" fill="url(#floor)" opacity=".5" />
      <rect x="200" y="22" width="200" height="40" rx="6" fill="#1a2340" />
      <text x="300" y="47" textAnchor="middle" fontSize="12" letterSpacing="4" fill="#e8d8bb">SAHNE</text>
      {layout === "banket" && dance && (
        <g>
          <rect x={DANCE.x0} y={DANCE.y0} width={DANCE.x1 - DANCE.x0} height={DANCE.y1 - DANCE.y0} rx="8" fill="#f5ede2" stroke="#a47b2e" strokeDasharray="4 4" />
          <text x="300" y="131" textAnchor="middle" fontSize="11" letterSpacing="3" fill="#7f5c1c">DANS PİSTİ</text>
        </g>
      )}
      {layout === "kokteyl" && (
        <g>
          <rect x={BAR.x0} y={BAR.y0} width={BAR.x1 - BAR.x0} height={BAR.y1 - BAR.y0} rx="8" fill="#1a2340" />
          <text x={(BAR.x0 + BAR.x1) / 2} y={BAR.y0 + 27} textAnchor="middle" fontSize="11" letterSpacing="3" fill="#e8d8bb">BAR</text>
        </g>
      )}
      <motion.g key={`${layout}-${pts.length}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        {pts.map((p, i) => {
          if (data.kind === "banket") {
            const r = Math.max(2.4, s * 0.3);
            return (
              <g key={i}>
                {s >= 26 &&
                  Array.from({ length: 10 }).map((_, k) => {
                    const a = (k / 10) * Math.PI * 2;
                    return <circle key={k} cx={p.x + Math.cos(a) * (r + 3.5)} cy={p.y + Math.sin(a) * (r + 3.5)} r={1.6} fill="#a47b2e" opacity=".7" />;
                  })}
                <circle cx={p.x} cy={p.y} r={r} fill="#fff" stroke="#1a2340" strokeWidth={s > 14 ? 1.2 : 0.6} />
              </g>
            );
          }
          if (data.kind === "tiyatro") {
            const w = Math.max(2, s * 0.72);
            return <rect key={i} x={p.x - w / 2} y={p.y - w / 2} width={w} height={w * 0.8} rx={w * 0.2} fill="#1a2340" opacity=".85" />;
          }
          if (data.kind === "sinif") {
            const w = s * 0.9;
            return (
              <g key={i}>
                <rect x={p.x - w / 2} y={p.y - s * 0.22} width={w} height={s * 0.22} rx="1.5" fill="#fff" stroke="#1a2340" strokeWidth=".8" />
                {s >= 18 && [-1, 0, 1].map((k) => <circle key={k} cx={p.x + k * w * 0.3} cy={p.y + s * 0.14} r={Math.max(1.2, s * 0.06)} fill="#a47b2e" />)}
              </g>
            );
          }
          const r = Math.max(2, s * 0.16);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={r} fill="#1a2340" />
              {s >= 22 && [0, 1, 2, 3, 4, 5].map((k) => {
                const a = (k / 6) * Math.PI * 2 + i;
                return <circle key={k} cx={p.x + Math.cos(a) * (r + 6)} cy={p.y + Math.sin(a) * (r + 6)} r={1.8} fill="#a47b2e" opacity=".6" />;
              })}
            </g>
          );
        })}
      </motion.g>
    </svg>
  );
}

export function Planner() {
  const [type, setType] = useState(TYPES[0]);
  const [guests, setGuests] = useState(350);
  const [layout, setLayout] = useState<Layout>("banket");
  const [date, setDate] = useState("");
  const [menu, setMenu] = useState(menus[1]);
  const [extras, setExtras] = useState<string[]>(["Profesyonel ses ve ışık"]);
  const [name, setName] = useState("");

  const hall = ORDER.map((s) => halls.find((h) => h.slug === s)!).find((h) => h.cap[layout] >= guests);
  const fill = hall ? guests / hall.cap[layout] : 1;
  const unit = layout === "banket" ? `${Math.ceil(guests / 10)} yuvarlak masa` : layout === "sinif" ? `${Math.ceil(guests / 3)} sınıf masası` : layout === "kokteyl" ? `${Math.ceil(guests / 8)} bistro masa` : `${guests} sandalye`;
  const pickType = (t: (typeof TYPES)[number]) => {
    setType(t);
    setLayout(t.layout);
    if (t.id === "kongre") setMenu(menus[3]);
    else if (t.id === "lansman") setMenu(menus[0]);
    else if (t.id === "gala") setMenu(menus[2]);
    else setMenu(menus[1]);
  };
  const msg = [
    `Merhaba ${site.short}, teklif talebi:`,
    "",
    `Etkinlik: ${type.label}`,
    `Kişi sayısı: ${guests}`,
    `Düzen: ${layouts.find((l) => l.id === layout)!.label} (${unit})`,
    `Önerilen salon: ${hall ? hall.name : "Salon birleştirme gerekiyor"}`,
    `Tarih tercihi: ${date ? new Date(date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "Esnek"}`,
    `Menü: ${menu}`,
    `Hizmetler: ${extras.length ? extras.join(", ") : "-"}`,
    name ? `\nAd Soyad: ${name}` : "",
  ].join("\n");
  const chip = (on: boolean) => `rounded-full border px-4 py-2.5 text-[13.5px] tracking-wide transition-all duration-300 ${on ? "border-midnight bg-midnight text-pearl" : "border-midnight/15 bg-white text-ink/75 hover:border-gold"}`;

  return (
    <section id="planlayici" className="scroll-mt-24 bg-ivory px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 text-center">
          <Eyebrow center>Etkinlik planlayıcı</Eyebrow>
          <Lines className="mx-auto font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1]" lines={["Gecenizi şimdi", <em key="a" className="gold-text">kendiniz kurgulayın.</em>]} />
          <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-mute">Etkinlik türünü, kişi sayısını ve düzeni seçin; size uygun salonu ve yerleşimi anında görün. Sonra tek dokunuşla teklif isteyin.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Kontroller */}
          <div className="space-y-5 rounded-[2rem] bg-white p-6 lift sm:p-8 lg:col-span-5">
            <div>
              <p className="label text-[10.5px] text-gold-deep">1 · Etkinlik</p>
              <div className="mt-3 flex flex-wrap gap-2">{TYPES.map((t) => <button key={t.id} onClick={() => pickType(t)} aria-pressed={type.id === t.id} className={chip(type.id === t.id)}>{t.label}</button>)}</div>
            </div>
            <div>
              <div className="flex items-end justify-between">
                <p className="label text-[10.5px] text-gold-deep">2 · Kişi sayısı</p>
                <p className="font-serif text-[2.4rem] font-semibold leading-none text-midnight">{guests}</p>
              </div>
              <input type="range" min={20} max={1600} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} aria-label="Kişi sayısı" className="gold-range mt-4 w-full" style={{ ["--p" as string]: `${((guests - 20) / 1580) * 100}%` }} />
              <div className="mt-2 flex justify-between text-[12px] text-mute"><span>20</span><span>800</span><span>1600</span></div>
            </div>
            <div>
              <p className="label text-[10.5px] text-gold-deep">3 · Oturma düzeni</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {layouts.map((l) => (
                  <button key={l.id} onClick={() => setLayout(l.id)} aria-pressed={layout === l.id} className={`rounded-2xl border px-4 py-3 text-left transition-all ${layout === l.id ? "border-midnight bg-midnight text-pearl" : "border-midnight/15 bg-white hover:border-gold"}`}>
                    <span className="block font-serif text-[1.3rem] font-semibold">{l.label}</span>
                    <span className={`block text-[12px] ${layout === l.id ? "text-pearl/70" : "text-mute"}`}>{l.d}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="label text-[10.5px] text-gold-deep">4 · Tarih tercihi</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-midnight/15 bg-pearl px-4 text-[15px] outline-none focus:border-gold" />
              </label>
              <label className="block">
                <span className="label text-[10.5px] text-gold-deep">Menü</span>
                <select value={menu} onChange={(e) => setMenu(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-midnight/15 bg-pearl px-3 text-[15px] outline-none focus:border-gold">
                  {menus.map((m) => <option key={m}>{m}</option>)}
                </select>
              </label>
            </div>
          </div>

          {/* Plan ve öneri */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="rounded-[2rem] bg-white p-4 lift sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="font-serif text-[1.4rem] font-semibold text-midnight">{unit}</p>
                <p className="text-[13px] text-mute">Temsili yerleşim · ölçeksiz</p>
              </div>
              <Plan layout={layout} guests={guests} dance={type.dance} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={hall?.slug || "yok"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="grid overflow-hidden rounded-[2rem] bg-midnight text-pearl sm:grid-cols-[220px_1fr]">
                {hall ? (
                  <>
                    <div className="relative min-h-[160px]"><Image src={hall.image} alt={hall.name} fill sizes="220px" className="object-cover" /></div>
                    <div className="p-6">
                      <p className="label text-[10px] text-champagne">Önerilen salon</p>
                      <p className="mt-1 font-serif text-[2rem] font-medium leading-tight">{hall.name}</p>
                      <div className="mt-3 flex items-center gap-3 text-[13px] text-pearl/70">
                        <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-pearl/15">
                          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold to-champagne" initial={false} animate={{ width: `${Math.min(100, fill * 100)}%` }} transition={{ duration: 0.5 }} />
                        </span>
                        {guests} / {hall.cap[layout]} kişi
                      </div>
                      <Link href={`/salonlar/${hall.slug}`} className="mt-4 inline-block text-[13.5px] text-champagne underline underline-offset-4">Salonu incele</Link>
                    </div>
                  </>
                ) : (
                  <div className="p-6 sm:col-span-2">
                    <p className="font-serif text-[1.7rem]">Bu düzende tek salon yetmiyor.</p>
                    <p className="mt-1 text-[14px] text-pearl/70">Salon ve fuaye birleşimiyle çözüm için koordinatörümüzle görüşün.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Hizmetler ve gönderim */}
        <div className="mt-5 grid gap-5 rounded-[2rem] bg-white p-6 lift sm:p-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-[10.5px] text-gold-deep">5 · Ek hizmetler</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {services.map((s) => {
                const on = extras.includes(s);
                return <button key={s} onClick={() => setExtras((x) => (on ? x.filter((y) => y !== s) : [...x, s]))} aria-pressed={on} className={chip(on)}>{on ? "✓ " : "+ "}{s}</button>;
              })}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad soyad (isteğe bağlı)" aria-label="Ad soyad" className="h-14 flex-1 rounded-full border border-midnight/15 bg-pearl px-5 text-[15px] outline-none focus:border-gold" />
            <a href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-deep to-gold px-7 text-[15px] tracking-wide text-white shadow-lg shadow-gold/30"><WaIcon className="h-4 w-4" /> Teklif iste</a>
          </div>
        </div>
      </div>
    </section>
  );
}

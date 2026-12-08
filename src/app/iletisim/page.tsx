import type { Metadata } from "next";
import { site, whatsappUrl } from "@/lib/data";
import { PageHero } from "@/components/page";
import { Planner } from "@/components/planner";

export const metadata: Metadata = {
  title: "İletişim ve Keşif Ziyareti",
  description: `${site.full} iletişim, keşif ziyareti ve teklif talebi. ${site.address}.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const rows = [
    { k: "Adres", v: site.address },
    { k: "Telefon", v: site.phoneDisplay, href: site.phoneHref },
    { k: "E-posta", v: site.email, href: `mailto:${site.email}` },
    { k: "Keşif ziyareti", v: site.hours },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/iletisim", label: "İletişim" }]} kicker="İletişim" title="Salonları" accent="birlikte gezelim." lead="Keşif ziyareti için arayın veya yazın; dilerseniz aşağıdaki planlayıcıyla teklif talebinizi hemen oluşturun." image="/img/yaldiz.jpg" />
      <section className="px-5 pb-6 sm:px-8">
        <dl className="mx-auto grid max-w-[1320px] gap-px overflow-hidden rounded-[2rem] border border-gold/25 bg-gold/25 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((r) => (
            <div key={r.k} className="bg-white p-6">
              <dt className="label text-[10px] text-gold-deep">{r.k}</dt>
              <dd className="mt-2 text-[15.5px] leading-relaxed">{r.href ? <a href={r.href} className="hover:text-gold-deep">{r.v}</a> : r.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto mt-4 flex max-w-[1320px] flex-wrap gap-3">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-midnight px-6 text-[14px] tracking-wide text-pearl">WhatsApp</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-midnight/20 px-6 text-[14px] tracking-wide">Yol tarifi</a>
        </div>
      </section>
      <Planner />
    </>
  );
}

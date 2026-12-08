import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { halls, layouts } from "@/lib/data";
import { PageHero } from "@/components/page";
import { ContactBand } from "@/components/home";
import { Planner } from "@/components/planner";

export function generateStaticParams() {
  return halls.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = halls.find((x) => x.slug === slug);
  if (!h) return {};
  return { title: h.name, description: h.d, alternates: { canonical: `/salonlar/${h.slug}` } };
}

export default async function HallPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = halls.find((x) => x.slug === slug);
  if (!h) notFound();
  const others = halls.filter((x) => x.slug !== h.slug);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/#salonlar", label: "Salonlar" }]} kicker={h.tag} title={h.name} lead={h.d} image={h.image} />
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] bg-white p-8 lift lg:col-span-7">
            <h2 className="font-serif text-[2rem] font-semibold">Kapasite</h2>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {layouts.map((l) => (
                <div key={l.id} className="rounded-2xl bg-ivory p-5 text-center">
                  <dt className="text-[12px] uppercase tracking-[0.16em] text-mute">{l.label}</dt>
                  <dd className="mt-1 font-serif text-[2.2rem] font-semibold text-midnight">{h.cap[l.id]}</dd>
                  <p className="text-[12px] text-mute">{l.d}</p>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[13px] text-mute">Kapasiteler sahne kurulumu ve dans pisti ölçüsüne göre değişebilir.</p>
          </div>
          <div className="rounded-[2rem] bg-midnight p-8 text-pearl lg:col-span-5">
            <h2 className="font-serif text-[2rem] font-semibold">Özellikler</h2>
            <ul className="mt-6 space-y-3">
              {[`Alan: ${h.area}`, `Tavan yüksekliği: ${h.height}`, ...h.features].map((f) => <li key={f} className="flex gap-3 text-[15.5px]"><span className="text-champagne">✦</span>{f}</li>)}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1320px]">
          <p className="label mb-5 text-gold-deep">Diğer salonlar</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/salonlar/${o.slug}`} className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-3 lift">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={o.image} alt="" fill sizes="64px" className="object-cover" /></span>
                <span className="font-serif text-[1.35rem] font-semibold leading-tight group-hover:text-gold-deep">{o.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Planner />
      <ContactBand />
    </>
  );
}

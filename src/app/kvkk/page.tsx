import type { Metadata } from "next";
import { site } from "@/lib/data";
import { PageHero } from "@/components/page";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };

const sections = [
  { h: "Veri sorumlusu", p: `6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu ${site.full}'dir (${site.address}).` },
  { h: "İşlenen veriler", p: "Teklif talebi sırasında ad soyad, etkinlik türü, kişi sayısı, tarih tercihi ve seçilen hizmetler işlenir." },
  { h: "Amaç ve hukuki sebep", p: "Veriler, teklif hazırlanması ve sizinle iletişime geçilmesi amacıyla Kanun'un 5. maddesinin 2. fıkrasının (c) bendine dayanılarak işlenir." },
  { h: "Aktarım", p: "Teklif talebi sitede saklanmaz; tercihinize göre WhatsApp aracılığıyla iletilir. Bu hizmetin kendi gizlilik koşulları geçerlidir." },
  { h: "Haklarınız", p: `Kanun'un 11. maddesi kapsamındaki taleplerinizi ${site.email} adresine iletebilirsiniz.` },
];

export default function KvkkPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/kvkk", label: "KVKK" }]} kicker="Aydınlatma metni" title="Kişisel verilerin" accent="korunması." />
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          {sections.map((s, i) => (
            <div key={s.h} className="border-b border-gold/25 py-7">
              <p className="label text-gold-deep">0{i + 1}</p>
              <h2 className="mt-2 font-serif text-[1.9rem] font-semibold">{s.h}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{s.p}</p>
            </div>
          ))}
          <p className="pt-6 text-[13px] text-mute">Bu metin bir taslaktır; yayına almadan önce mekânın gerçek veri işleme faaliyetlerine göre güncellenmelidir.</p>
        </div>
      </section>
    </>
  );
}

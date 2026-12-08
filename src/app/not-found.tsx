import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center justify-center px-5 pt-24 text-center">
      <div>
        <p className="label text-gold-deep">✦ Hata 404 ✦</p>
        <h1 className="mt-5 font-serif text-[clamp(3rem,7vw,6rem)] font-medium leading-[1]">Bu sayfa <em className="text-gold-deep">bulunamadı.</em></h1>
        <p className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-mute">Aradığınız sayfa taşınmış olabilir. Ana sayfadan devam edebilir veya bizimle iletişime geçebilirsiniz.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-14 items-center rounded-full bg-midnight px-8 tracking-wide text-pearl">Ana sayfa</Link>
          <Link href="/iletisim" className="inline-flex h-14 items-center rounded-full border border-midnight/20 px-8 tracking-wide">İletişim</Link>
        </div>
      </div>
    </section>
  );
}

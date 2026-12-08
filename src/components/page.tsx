"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ease, Lines } from "./motion";

export function PageHero({ crumbs, kicker, title, accent, lead, image }: { crumbs: { href: string; label: string }[]; kicker: string; title: string; accent?: string; lead?: string; image?: string }) {
  return (
    <section className="px-5 pb-14 pt-36 sm:px-8 lg:pb-20 lg:pt-44">
      <div className={`mx-auto grid max-w-[1320px] gap-10 ${image ? "lg:grid-cols-12 lg:items-center" : ""}`}>
        <div className={image ? "lg:col-span-6" : ""}>
          <nav aria-label="Konum" className="mb-7 flex flex-wrap items-center gap-2 text-[13px] tracking-wide text-mute">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-gold">✦</span>}
                <Link href={c.href} className="hover:text-midnight">{c.label}</Link>
              </span>
            ))}
          </nav>
          <p className="label text-gold-deep">{kicker}</p>
          <Lines as="h1" className="mt-4 max-w-[15ch] font-serif text-[clamp(2.8rem,6vw,5.6rem)] font-medium leading-[0.98]" lines={accent ? [title, <em key="a" className="text-gold-deep">{accent}</em>] : [title]} />
          {lead && (
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="mt-6 max-w-xl text-[17.5px] leading-relaxed text-mute">
              {lead}
            </motion.p>
          )}
        </div>
        {image && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease }} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lift lg:col-span-6">
            <Image src={image} alt="" fill priority sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

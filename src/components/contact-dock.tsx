"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site, whatsappUrl } from "@/lib/data";

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WaSvg({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

function MapPinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function ChatBubbleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const mapQuery = encodeURIComponent(`${site.district}, ${site.city}, Türkiye`);
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="w-[260px] overflow-hidden rounded-3xl border border-white/15 bg-neutral-950/95 p-2.5 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1fa855] text-white shadow-md transition group-hover:scale-105">
                  <WaSvg className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">WhatsApp</span>
                  <span className="mt-0.5 block text-[11.5px] text-white/60">Hemen mesaj gönderin</span>
                </span>
              </a>

              <a
                href={site.phoneHref}
                onClick={() => setOpen(false)}
                className="group mt-1 flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-300/30 transition group-hover:scale-105">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">Direkt Ara</span>
                  <span className="mt-0.5 block truncate text-[11.5px] text-white/60">{site.phoneDisplay}</span>
                </span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group mt-1 flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30 transition group-hover:scale-105">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">Konum & Yol Tarifi</span>
                  <span className="mt-0.5 block text-[11.5px] text-white/60">{site.district} / {site.city}</span>
                </span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "İletişim menüsünü kapat" : "Hızlı iletişim menüsünü aç"}
          className="group relative flex h-14 items-center gap-3 rounded-full bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-800 pl-3.5 pr-5 text-sm font-semibold tracking-wide text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.55)] ring-1 ring-white/20 transition duration-300 hover:scale-[1.04] hover:ring-amber-300/50 active:scale-95"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/30">
            {open ? <CloseIcon className="h-4 w-4" /> : <ChatBubbleIcon className="h-4 w-4" />}
            {!open && (
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
            )}
          </span>
          <span>{open ? "Kapat" : "İletişim"}</span>
        </button>
      </div>
    </>
  );
}

export function LocationMap() {
  return (
    <section id="konum-harita" className="scroll-mt-24 border-t border-black/10 bg-neutral-950 px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">Konum ve Ulaşım</p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                {site.district} / {site.city}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75">{site.address}</p>
              <p className="mt-2 text-xs text-white/55">{site.hours}</p>
            </div>

            <div className="mt-8 grid gap-3">
              <a
                href={site.phoneHref}
                className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-white text-sm font-medium text-neutral-950 transition hover:bg-amber-200"
              >
                <PhoneIcon className="h-4 w-4" />
                Direkt Ara · {site.phoneDisplay}
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#1fa855] text-sm font-medium text-white transition hover:bg-[#199349]"
                >
                  <WaSvg className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  <MapPinIcon className="h-4 w-4" />
                  Yol Tarifi
                </a>
              </div>
            </div>
          </div>

          <div className="min-h-[340px] overflow-hidden rounded-3xl border border-white/10 lg:col-span-7">
            <iframe
              title={`${site.district} ${site.city} Harita Konumu`}
              src={embedUrl}
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * MEKÂN VERİLERİ — tasarım taslağıdır.
 * Mekân adı, salonlar, kapasiteler ve iletişim bilgileri kurgusaldır.
 */
export const site = {
  name: "Arya",
  full: "Arya Balo ve Kongre Merkezi",
  short: "Arya Balo & Kongre",
  city: "Bursa",
  district: "Nilüfer",
  address: "Odunluk Mahallesi, Akademi Caddesi No: 000, Nilüfer / Bursa",
  phoneDisplay: "0 (224) 000 00 00",
  phoneHref: "tel:+902240000000",
  whatsapp: "905000000000",
  email: "etkinlik@aryabalo.com.tr",
  hours: "Keşif ziyaretleri her gün 10.00 – 20.00 · Randevu ile",
  site: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://arya-balo.vercel.app",
};

export const nav = [
  { href: "/#etkinlikler", label: "Etkinlikler" },
  { href: "/#salonlar", label: "Salonlar" },
  { href: "/#planlayici", label: "Planlayıcı" },
  { href: "/#teknik", label: "Teknik Altyapı" },
  { href: "/#galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
];

export function whatsappUrl(text?: string) {
  const t = text || `Merhaba, ${site.full} web sitesi üzerinden yazıyorum. Etkinliğim için bilgi almak istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;
}

export type Layout = "banket" | "tiyatro" | "sinif" | "kokteyl";
export const layouts: { id: Layout; label: string; d: string }[] = [
  { id: "banket", label: "Banket", d: "10 kişilik yuvarlak masalar" },
  { id: "tiyatro", label: "Tiyatro", d: "Sahneye dönük sıralı oturma" },
  { id: "sinif", label: "Sınıf", d: "Masalı, not alınabilir düzen" },
  { id: "kokteyl", label: "Kokteyl", d: "Ayakta, bistro masalı" },
];

export type Hall = { slug: string; name: string; tag: string; image: string; area: string; height: string; cap: Record<Layout, number>; d: string; features: string[]; ratio: number };
export const halls: Hall[] = [
  { slug: "kristal", name: "Kristal Balo Salonu", tag: "Büyük düğün ve gala", image: "/img/kristal.jpg", area: "1.450 m²", height: "9 m", cap: { banket: 900, tiyatro: 1400, sinif: 700, kokteyl: 1600 }, d: "Kristal avizeleri, kolonsuz geniş alanı ve dans pistiyle büyük düğünler, galalar ve kurumsal yıl sonu etkinlikleri için tasarlandı.", features: ["Kolonsuz salon", "Sabit sahne ve LED ekran", "Ayrı gelin odası", "Doğrudan otopark bağlantısı"], ratio: 1.6 },
  { slug: "safir", name: "Safir Salonu", tag: "Nişan, kına ve seminer", image: "/img/safir.jpg", area: "620 m²", height: "6 m", cap: { banket: 420, tiyatro: 600, sinif: 300, kokteyl: 700 }, d: "Gün ışığı alan, bölünebilir yapısıyla orta ölçekli düğünler, nişanlar ve seminerler için esnek bir salon.", features: ["Gün ışığı", "İkiye bölünebilir", "Mobil sahne", "Fuaye bağlantısı"], ratio: 1.4 },
  { slug: "zumrut", name: "Zümrüt Teras", tag: "Kokteyl ve açık hava", image: "/img/teras.jpg", area: "380 m² + teras", height: "5 m", cap: { banket: 240, tiyatro: 300, sinif: 150, kokteyl: 450 }, d: "Cam cepheli salon ve bahçe terasıyla kokteyller, lansmanlar ve samimi davetler için.", features: ["Bahçe terası", "Cam cephe", "Bar alanı", "Gün batımı manzarası"], ratio: 1.3 },
  { slug: "toplanti", name: "Toplantı Salonları", tag: "5 salon · 20–80 kişi", image: "/img/toplanti.jpg", area: "45–110 m²", height: "3,5 m", cap: { banket: 60, tiyatro: 80, sinif: 48, kokteyl: 100 }, d: "Kongrelerde paralel oturumlar, yönetim toplantıları ve eğitimler için donanımlı beş toplantı salonu.", features: ["Ekran ve video konferans", "Doğal ışık", "Ses yalıtımı", "Kahve molası alanı"], ratio: 1.5 },
];

export const events = [
  { id: "dugun", label: "Düğün ve nişan", image: "/img/balo.jpg", title: "Ömür boyu hatırlanacak bir gece.", text: "Karşılama kokteylinden pastaya kadar tüm akışı sizinle planlıyor, gece boyunca tek bir koordinatörle ilerliyoruz.", points: ["Kişiye özel menü ve tadım", "Gelin odası ve fotoğraf alanları", "Masa düzeni ve oturma planı", "Işık ve dekor uyumu"] },
  { id: "gala", label: "Gala ve balo", image: "/img/gala.jpg", title: "Kurumsal geceler için görkemli sahne.", text: "Ödül törenleri, yıl sonu galaları ve mezuniyet baloları için sahne, ışık ve servis akışını tek elden kurguluyoruz.", points: ["Sahne ve LED ekran", "Kurumsal kimliğe uygun dekor", "Zamanlanmış servis akışı", "Kayıt ve karşılama masası"] },
  { id: "kongre", label: "Kongre ve lansman", image: "/img/kongre.jpg", title: "Paralel oturumlardan lansmana.", text: "Ana salon ve toplantı salonlarıyla çok oturumlu kongreleri, ürün lansmanlarını ve eğitimleri aynı çatı altında yürütüyoruz.", points: ["Simultane çeviri altyapısı", "Paralel oturum salonları", "Kayıt ve yaka kartı sistemi", "Canlı yayın bağlantısı"] },
];

export const services = ["Sahne ve LED ekran", "Profesyonel ses ve ışık", "Simultane çeviri", "Canlı müzik veya DJ", "Çiçek ve dekor", "Fotoğraf ve video", "Vale hizmeti", "Konaklama anlaşması"];
export const menus = ["Kokteyl ikramı", "Dört kap akşam yemeği", "Gala menüsü", "Kahve molası ve öğle yemeği"];

export const tech = [
  { t: "Sahne ve LED", d: "Kristal Salon'da sabit sahne ve geniş LED ekran; diğer salonlarda mobil sahne." },
  { t: "Ses ve ışık", d: "Salonlara özel ayarlanmış ses sistemi ve programlanabilir sahne ışıkları." },
  { t: "Simultane çeviri", d: "Çeviri kabinleri ve kablosuz kulaklık altyapısı." },
  { t: "Canlı yayın", d: "Fiber internet ve kamera bağlantı noktalarıyla hibrit etkinlik altyapısı." },
  { t: "Kayıt sistemi", d: "Karekodlu giriş, yaka kartı baskısı ve katılımcı listesi yönetimi." },
  { t: "Erişilebilirlik", d: "Tüm salonlara asansör ve rampa ile engelsiz erişim." },
];

export const steps = [
  { t: "Keşif ziyareti", d: "Salonları birlikte gezer, tarihinizi ve beklentilerinizi konuşuruz." },
  { t: "Yazılı teklif", d: "Kişi sayısı, menü ve hizmetlere göre ayrıntılı teklif hazırlanır." },
  { t: "Tadım", d: "Menü seçenekleri şefimizle birlikte tadılır ve netleştirilir." },
  { t: "Teknik prova", d: "Sahne, ses, ışık ve oturma planı etkinlikten önce kontrol edilir." },
  { t: "Etkinlik günü", d: "Koordinatörünüz akışı baştan sona yönetir; siz yalnızca anın tadını çıkarırsınız." },
];

export const gallery = [
  { src: "/img/kristal.jpg", t: "Kristal Balo Salonu" },
  { src: "/img/masa.jpg", t: "Düğün masa düzeni" },
  { src: "/img/sutunlu.jpg", t: "Safir Salonu davet düzeni" },
  { src: "/img/avize.jpg", t: "Kristal avize" },
  { src: "/img/cicek.jpg", t: "Çiçek ve masa süslemesi" },
  { src: "/img/lansman.jpg", t: "Lansman düzeni" },
  { src: "/img/masa-2.jpg", t: "Gala masası" },
  { src: "/img/yaldiz.jpg", t: "Fuaye" },
];

export const faqs = [
  { q: "Tarih uygunluğunu nasıl öğrenebilirim?", a: "Planlayıcıda tercih ettiğiniz tarihi ve etkinlik bilgilerini seçip gönderin; koordinatörümüz aynı gün içinde uygunluk ve teklif için size dönüş yapar." },
  { q: "Dışarıdan organizasyon firmasıyla çalışabilir miyiz?", a: "Evet. Dekor, müzik veya fotoğraf için kendi tercih ettiğiniz firmalarla çalışabilirsiniz; teknik koordinasyonu birlikte sağlarız." },
  { q: "Menü tadımı ücretli mi?", a: "Tadım süreci ve koşulları teklif aşamasında yazılı olarak paylaşılır." },
  { q: "Kongrelerde konaklama desteği var mı?", a: "Yakındaki otellerle yapılan anlaşmalar kapsamında katılımcılarınız için konaklama ve transfer koordinasyonu sağlanabilir." },
  { q: "Engelli misafirlerimiz için erişim nasıl?", a: "Tüm salonlara asansör ve rampa ile erişim vardır; engelli tuvaletleri ve ayrılmış otopark alanları bulunur." },
];

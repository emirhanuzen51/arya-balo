# Arya Balo ve Kongre Merkezi

RealWeb vitrinindeki **Düğün Salonu 03 (Balo & Kongre)** tasarım taslağı. Bursa Nilüfer'de düğün, gala ve kongreye hizmet veren, kurgusal bir balo ve kongre merkezi için hazırlanmıştır.

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Lenis

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Tasarım dili
- **Renkler:** inci `#FBF8F3`, şampanya `#E8D8BB`, altın `#A47B2E`, gece mavisi `#1A2340`
- **Yazı tipleri:** Cormorant Garamond (başlıklar), Jost (metin)
- **Ayrıntılar:** akan altın yazı efekti, ışıltı parçacıkları, ✦ süslemeleri

## Öne çıkanlar
- **Etkinlik planlayıcı:**
  - Seçilenler: etkinlik türü (düğün, nişan, gala, kongre, lansman), kişi sayısı (20–1.600) ve oturma düzeni (banket, tiyatro, sınıf, kokteyl).
  - Seçimlere göre sahne, dans pisti, masa ve sandalyelerle **SVG yerleşim planı anında çizilir**.
  - Kapasiteye göre en uygun salon doluluk çubuğuyla önerilir. Tek salon yetmezse bu bildirilir.
  - Tarih, menü ve ek hizmetler eklenir; teklif talebi WhatsApp ile gönderilir.
- **Etkinlik türleri:** düğün, gala ve kongre için kayan sekmeli içerik.
- **Salonlar:** dört salonun her biri için dört düzende kapasite tablosu, alan ve özellikler; ayrıca her salonun detay sayfası.
- **Diğer:** teknik altyapı (sahne, simultane çeviri, canlı yayın, kayıt), büyüten galeri (ok tuşlu), beş adımlı süreç, SSS, keşif ziyareti çağrısı, KVKK, özel 404, otomatik OG görseli.

## Yayından önce
- `src/lib/data.ts`: mekân adı, salonlar, kapasiteler ve iletişim bilgileri **kurgusaldır**.

Fotoğraflar Unsplash lisanslıdır ve temsilidir.

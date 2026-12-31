# Atelier Maren — Zamansız Mimari Mobilya & Yaşam Alanları

Mimari editoryal estetik, yüksek dönüşümlü ürün keşfi ve stateless üretim altyapısıyla tasarlanan **Atelier Maren** web uygulaması.

## Özellikler
- **İnteraktif "Mekânı Keşfet" (Shop the Room):** Salon kompozisyonu üzerinde tıklanabilir ürün pinleriyle anında ölçü, malzeme ve fiyat önizlemesi.
- **Canlı Doku & Kartela Stüdyosu:** İmza tasarım *Sora Modüler Kanepe* üzerinde gerçek stüdyo ışığında anlık kumaş geçişi (*Yulaf Bukle*, *Adaçayı Belçika Keteni*, *Yanık Kil Nubuk*).
- **Temiz URL Mimarisi:** `/`, `/koleksiyonlar`, `/urun/:slug`, `/mekanlar`, `/projeler`, `/malzemeler`, `/showroom`.
- **Stateless Medya & Altyapı:** Tüm yüksek çözünürlüklü görseller Google Cloud Storage (`eycodex/atelier-maren/images/*`) CDN üzerinden sunulur; sunucuda gereksiz medya dosyası tutulmaz.
- **Çalışan Teklif & Randevu API'si:** `POST /api/inquiries` (Showroom randevusu, özel ölçü teklifi, kartela kutusu ve bülten) ve `GET /api/health` (Dokploy healthcheck).

## Geliştirme & Yayınlama (Bun + Dokploy)
```bash
bun install
bun run dev       # Yerel geliştirme (Vite)
bun run build     # TypeScript kontrolü ve üretim derlemesi
bun run start     # Üretim Bun sunucusu (Port 3000)
```
Dokploy dağıtımı için kök dizindeki `Dockerfile` doğrudan hazırdır.

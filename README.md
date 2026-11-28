# İLMƏ Studio — V3

Bu versiyada sayt editorial / boutique istiqamətində yenilənib:
- girişdə avtomatik dəyişən hero səhnələri,
- xüsusi kolleksiya bölmələri,
- scroll reveal animasiyaları,
- məhsul üçün daha güclü detal pəncərəsi,
- WhatsApp məlumat axını,
- uyğun cihazlarda məhsul şəklini native share ilə paylaşma cəhdi.

## Fayllar
- `index.html` — əsas səhifə
- `style.css` — dizayn və animasiya stilləri
- `products.js` — 40 məhsul məlumatı
- `config.js` — WhatsApp nömrəsi daxil edilir
- `app.js` — interaktivlik
- `assets/` — 40 lokal şəkil

## WhatsApp nömrəsi
`config.js` daxilində `SHOP.whatsapp` dəyərinə ölkə kodu ilə nömrəni yazın.
Məsələn: `994501234567`

## Vacib qeyd
Statik saytda məhsul şəklini birbaşa WhatsApp mesajına avtomatik qoşmaq hər brauzerdə zəmanətli deyil.
Bu səbəbdən belə işləyir:
1. Dəstəklənən cihazlarda `navigator.share()` ilə şəkil + mətn paylaşmağa çalışır.
2. Əgər bu alınmasa, WhatsApp mətni açılır və şəkil ayrıca yeni tab-da açılır.

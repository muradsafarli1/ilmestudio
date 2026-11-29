const PRODUCTS = [
    {
        "id":  41,
        "name":  "Şirniyyat üçün yaşıl bayram çəkməsi",
        "price":  26,
        "category":  "Hədiyyə qabları",
        "img":  "assets/41.webp",
        "collection":  "Yeni il",
        "code":  "129830041"
    },
    {
        "id":  42,
        "name":  "İkiqat toxunma şüşə qabı",
        "price":  25,
        "category":  "Şüşə üzlükləri",
        "img":  "assets/42.webp",
        "collection":  "Yeni il",
        "code":  "129830042"
    },
    {
        "id":  43,
        "name":  "Yolka naxışlı qırmızı şüşə üzlüyü",
        "price":  14,
        "category":  "Şüşə üzlükləri",
        "img":  "assets/43.webp",
        "collection":  "Yeni il",
        "code":  "129830043"
    },
    {
        "id":  44,
        "name":  "Şaxta baba naxışlı yaşıl şüşə üzlüyü",
        "price":  14,
        "category":  "Şüşə üzlükləri",
        "img":  "assets/44.webp",
        "collection":  "Yeni il",
        "code":  "129830044"
    },
    {
        "id":  45,
        "name":  "Qızılı kəmərli hədiyyə kisəsi",
        "price":  29,
        "category":  "Hədiyyə qabları",
        "img":  "assets/45.webp",
        "collection":  "Yeni il",
        "code":  "129830045"
    },
    {
        "id":  46,
        "name":  "Şaxta baba papaqlı şirniyyat səbəti",
        "price":  32,
        "category":  "Hədiyyə qabları",
        "img":  "assets/46.webp",
        "collection":  "Yeni il",
        "code":  "129830046"
    },
    {
        "id":  47,
        "name":  "Toxunma yolka topları — 6 ədəd",
        "price":  30,
        "category":  "Yolka bəzəkləri",
        "img":  "assets/47.webp",
        "collection":  "Yeni il",
        "code":  "129830047"
    },
    {
        "id":  48,
        "name":  "Şaxta baba fincanaltıları — 4 ədəd",
        "price":  16,
        "category":  "Süfrə dekoru",
        "img":  "assets/48.webp",
        "collection":  "Yeni il",
        "code":  "129830048"
    },
    {
        "id":  49,
        "name":  "Qırmızı lentli bayram çəkməsi",
        "price":  22,
        "category":  "Hədiyyə qabları",
        "img":  "assets/49.webp",
        "collection":  "Yeni il",
        "code":  "129830049"
    },
    {
        "id":  50,
        "name":  "Yaşıl bayram çəkməsi",
        "price":  22,
        "category":  "Hədiyyə qabları",
        "img":  "assets/50.webp",
        "collection":  "Yeni il",
        "code":  "129830050"
    },
    {
        "id":  51,
        "name":  "Kəmərli qırmızı səbət",
        "price":  20,
        "category":  "Hədiyyə qabları",
        "img":  "assets/51.webp",
        "collection":  "Yeni il",
        "code":  "129830051"
    },
    {
        "id":  52,
        "name":  "Eynəkli Şaxta baba səbəti",
        "price":  25,
        "category":  "Hədiyyə qabları",
        "img":  "assets/52.webp",
        "collection":  "Yeni il",
        "code":  "129830052"
    },
    {
        "id":  53,
        "name":  "Qırmızı lentli hədiyyə səbəti",
        "price":  24,
        "category":  "Hədiyyə qabları",
        "img":  "assets/53.webp",
        "collection":  "Yeni il",
        "code":  "129830053"
    },
    {
        "id":  54,
        "name":  "Yaşıl lentli hədiyyə səbəti",
        "price":  24,
        "category":  "Hədiyyə qabları",
        "img":  "assets/54.webp",
        "collection":  "Yeni il",
        "code":  "129830054"
    },
    {
        "id":  55,
        "name":  "Şaxta baba fincan üzlüyü",
        "price":  12,
        "category":  "Fincan üzlükləri",
        "img":  "assets/55.webp",
        "collection":  "Yeni il",
        "code":  "129830055"
    },
    {
        "id":  56,
        "name":  "Qar adamı fincan üzlüyü",
        "price":  13,
        "category":  "Fincan üzlükləri",
        "img":  "assets/56.webp",
        "collection":  "Yeni il",
        "code":  "129830056"
    },
    {
        "id":  57,
        "name":  "Maral fincan üzlüyü",
        "price":  15,
        "category":  "Fincan üzlükləri",
        "img":  "assets/57.webp",
        "collection":  "Yeni il",
        "code":  "129830057"
    },
    {
        "id":  58,
        "name":  "Yolka naxışlı fincan üzlüyü",
        "price":  14,
        "category":  "Fincan üzlükləri",
        "img":  "assets/58.webp",
        "collection":  "Yeni il",
        "code":  "129830058"
    },
    {
        "id":  59,
        "name":  "Zəncəfilli peçenye fincan üzlüyü",
        "price":  13,
        "category":  "Fincan üzlükləri",
        "img":  "assets/59.webp",
        "collection":  "Yeni il",
        "code":  "129830059"
    },
    {
        "id":  60,
        "name":  "Qırmızı-ağ spiral fincan üzlüyü",
        "price":  11,
        "category":  "Fincan üzlükləri",
        "img":  "assets/60.webp",
        "collection":  "Yeni il",
        "code":  "129830060"
    },
    {
        "id":  61,
        "name":  "Qırmızı şərfli maral",
        "price":  27,
        "category":  "Amigurumi",
        "img":  "assets/61.webp",
        "collection":  "Yeni il",
        "code":  "129830061"
    },
    {
        "id":  62,
        "name":  "Bayram pinqvini",
        "price":  24,
        "category":  "Amigurumi",
        "img":  "assets/62.webp",
        "collection":  "Yeni il",
        "code":  "129830062"
    },
    {
        "id":  63,
        "name":  "Qar dənəli şərfli qütb ayısı",
        "price":  29,
        "category":  "Amigurumi",
        "img":  "assets/63.webp",
        "collection":  "Yeni il",
        "code":  "129830063"
    },
    {
        "id":  64,
        "name":  "Yaşıl geyimli elf",
        "price":  32,
        "category":  "Amigurumi",
        "img":  "assets/64.webp",
        "collection":  "Yeni il",
        "code":  "129830064"
    },
    {
        "id":  65,
        "name":  "Silindr papaqlı qar adamı",
        "price":  26,
        "category":  "Amigurumi",
        "img":  "assets/65.webp",
        "collection":  "Yeni il",
        "code":  "129830065"
    },
    {
        "id":  66,
        "name":  "Papaqlı zəncəfil peçenye fiquru",
        "price":  24,
        "category":  "Amigurumi",
        "img":  "assets/66.webp",
        "collection":  "Yeni il",
        "code":  "129830066"
    },
    {
        "id":  67,
        "name":  "Klassik toxunma Şaxta baba",
        "price":  34,
        "category":  "Amigurumi",
        "img":  "assets/67.webp",
        "collection":  "Yeni il",
        "code":  "129830067"
    },
    {
        "id":  68,
        "name":  "Qırmızı donlu dovşan",
        "price":  30,
        "category":  "Amigurumi",
        "img":  "assets/68.webp",
        "collection":  "Yeni il",
        "code":  "129830068"
    },
    {
        "id":  69,
        "name":  "Toxunma fındıqqıran",
        "price":  39,
        "category":  "Amigurumi",
        "img":  "assets/69.webp",
        "collection":  "Yeni il",
        "code":  "129830069"
    },
    {
        "id":  70,
        "name":  "Yaşıl şərfli tülkü",
        "price":  28,
        "category":  "Amigurumi",
        "img":  "assets/70.webp",
        "collection":  "Yeni il",
        "code":  "129830070"
    },
    {
        "id":  71,
        "name":  "Qırmızı papaqlı qar adamı",
        "price":  25,
        "category":  "Amigurumi",
        "img":  "assets/71.webp",
        "collection":  "Yeni il",
        "code":  "129830071"
    },
    {
        "id":  72,
        "name":  "İşıqlı bayram evi modeli",
        "price":  38,
        "category":  "Ev dekoru",
        "img":  "assets/72.webp",
        "collection":  "Yeni il",
        "code":  "129830072"
    },
    {
        "id":  73,
        "name":  "Toxunma çiçəkli çələng",
        "price":  42,
        "category":  "Ev dekoru",
        "img":  "assets/73.webp",
        "collection":  "Yeni il",
        "code":  "129830073"
    },
    {
        "id":  74,
        "name":  "Qırmızı bantlı zənglər",
        "price":  15,
        "category":  "Yolka bəzəkləri",
        "img":  "assets/74.webp",
        "collection":  "Yeni il",
        "code":  "129830074"
    },
    {
        "id":  75,
        "name":  "Ulduzlu toxunma yolka",
        "price":  29,
        "category":  "Ev dekoru",
        "img":  "assets/75.webp",
        "collection":  "Yeni il",
        "code":  "129830075"
    },
    {
        "id":  76,
        "name":  "Qar dənəli fincanaltı dəsti",
        "price":  18,
        "category":  "Süfrə dekoru",
        "img":  "assets/76.webp",
        "collection":  "Yeni il",
        "code":  "129830076"
    },
    {
        "id":  77,
        "name":  "Ağ bantlı hədiyyə səbəti",
        "price":  30,
        "category":  "Hədiyyə qabları",
        "img":  "assets/77.webp",
        "collection":  "Yeni il",
        "code":  "129830077"
    },
    {
        "id":  78,
        "name":  "Uzunayaqlı bayram elfi",
        "price":  35,
        "category":  "Amigurumi",
        "img":  "assets/78.webp",
        "collection":  "Yeni il",
        "code":  "129830078"
    },
    {
        "id":  79,
        "name":  "Uzunqulaqlı qış dovşanı",
        "price":  29,
        "category":  "Amigurumi",
        "img":  "assets/79.webp",
        "collection":  "Yeni il",
        "code":  "129830079"
    },
    {
        "id":  80,
        "name":  "Oturmuş qırmızı şərfli maral",
        "price":  26,
        "category":  "Amigurumi",
        "img":  "assets/80.webp",
        "collection":  "Yeni il",
        "code":  "129830080"
    },
    {
        "id":  81,
        "name":  "Mirvarili qırmızı məxmər bant",
        "price":  8,
        "category":  "Lent dekorları",
        "img":  "assets/81.webp",
        "collection":  "Yeni il",
        "code":  "129830081"
    },
    {
        "id":  82,
        "name":  "Qızılı lentdən ulduz",
        "price":  10,
        "category":  "Lent dekorları",
        "img":  "assets/82.webp",
        "collection":  "Yeni il",
        "code":  "129830082"
    },
    {
        "id":  83,
        "name":  "Mirvarili krem rəngli mələk",
        "price":  12,
        "category":  "Lent dekorları",
        "img":  "assets/83.webp",
        "collection":  "Yeni il",
        "code":  "129830083"
    },
    {
        "id":  84,
        "name":  "Yaşıl lentdən mini yolka",
        "price":  14,
        "category":  "Lent dekorları",
        "img":  "assets/84.webp",
        "collection":  "Yeni il",
        "code":  "129830084"
    },
    {
        "id":  85,
        "name":  "Qızılı lentli qoşa zəng",
        "price":  12,
        "category":  "Lent dekorları",
        "img":  "assets/85.webp",
        "collection":  "Yeni il",
        "code":  "129830085"
    },
    {
        "id":  86,
        "name":  "Qırmızı-yaşıl lent çələngi",
        "price":  15,
        "category":  "Lent dekorları",
        "img":  "assets/86.webp",
        "collection":  "Yeni il",
        "code":  "129830086"
    },
    {
        "id":  87,
        "name":  "Mirvarili qırmızı-ağ lent kürəsi",
        "price":  14,
        "category":  "Lent dekorları",
        "img":  "assets/87.webp",
        "collection":  "Yeni il",
        "code":  "129830087"
    },
    {
        "id":  88,
        "name":  "Məxmər bantlı şam qozası",
        "price":  9,
        "category":  "Lent dekorları",
        "img":  "assets/88.webp",
        "collection":  "Yeni il",
        "code":  "129830088"
    },
    {
        "id":  89,
        "name":  "Lentdən miniatür hədiyyə qutusu",
        "price":  11,
        "category":  "Lent dekorları",
        "img":  "assets/89.webp",
        "collection":  "Yeni il",
        "code":  "129830089"
    }
];

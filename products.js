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
        "id":  81,
        "name":  "Mirvarili qırmızı məxmər bant",
        "price":  8,
        "category":  "Lent dekorları",
        "img":  "assets/81.webp",
        "collection":  "Yeni il",
        "code":  "129830081"
    },
    {
        "id":  1001,
        "name":  "Zümrüd hörgülü mini çanta",
        "price":  49,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1001.webp",
        "collection":  "Çantalar",
        "code":  "129831001"
    },
    {
        "id":  1002,
        "name":  "Fil sümüyü rəngli zəncirli çanta",
        "price":  52,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1002.webp",
        "collection":  "Çantalar",
        "code":  "129831002"
    },
    {
        "id":  1003,
        "name":  "Boz hörgülü saçaqlı çanta",
        "price":  46,
        "category":  "Çiyin çantaları",
        "img":  "assets/premium-1003.webp",
        "collection":  "Çantalar",
        "code":  "129831003"
    },
    {
        "id":  1004,
        "name":  "Qara zəncirli əl çantası",
        "price":  40,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1004.webp",
        "collection":  "Çantalar",
        "code":  "129831004"
    },
    {
        "id":  1005,
        "name":  "Lavanda rəngli mini çanta",
        "price":  39,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1005.webp",
        "collection":  "Çantalar",
        "code":  "129831005"
    },
    {
        "id":  1007,
        "name":  "Bordo dairəvi çanta",
        "price":  42,
        "category":  "Çiyin çantaları",
        "img":  "assets/premium-1007.webp",
        "collection":  "Çantalar",
        "code":  "129831007"
    },
    {
        "id":  1009,
        "name":  "Qəhvəyi qabırğalı saçaqlı çanta",
        "price":  49,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1009.webp",
        "collection":  "Çantalar",
        "code":  "129831009"
    },
    {
        "id":  1010,
        "name":  "Krem çiçək naxışlı tote",
        "price":  58,
        "category":  "Yay çantaları",
        "img":  "assets/premium-1010.webp",
        "collection":  "Çantalar",
        "code":  "129831010"
    },
    {
        "id":  1011,
        "name":  "Kral mavisi qabırğalı çanta",
        "price":  48,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1011.webp",
        "collection":  "Çantalar",
        "code":  "129831011"
    },
    {
        "id":  1013,
        "name":  "Mirvarili və çəhrayı kristallı çanta",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1013.webp",
        "collection":  "Çantalar",
        "code":  "129831013"
    },
    {
        "id":  1014,
        "name":  "Rafiya dəniz motivli yay çantası",
        "price":  65,
        "category":  "Yay çantaları",
        "img":  "assets/premium-1014.webp",
        "collection":  "Çantalar",
        "code":  "129831014"
    },
    {
        "id":  1017,
        "name":  "Qara tüklü tote",
        "price":  55,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1017.webp",
        "collection":  "Çantalar",
        "code":  "129831017"
    },
    {
        "id":  1043,
        "name":  "Mavi dalğa naxışlı çanta",
        "price":  48,
        "category":  "Yay çantaları",
        "img":  "assets/premium-1043.webp",
        "collection":  "Çantalar",
        "code":  "129831043"
    },
    {
        "id":  1051,
        "name":  "Açıq mavi mirvari bəzəkli çanta",
        "price":  56,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1051.webp",
        "collection":  "Çantalar",
        "code":  "129831051"
    },
    {
        "id":  1052,
        "name":  "Mavi düzbucaqlı gündəlik çanta",
        "price":  49,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1052.webp",
        "collection":  "Çantalar",
        "code":  "129831052"
    },
    {
        "id":  1053,
        "name":  "Toz çəhrayı hörgülü çanta",
        "price":  49,
        "category":  "Toxunma çantalar",
        "img":  "assets/premium-1053.webp",
        "collection":  "Çantalar",
        "code":  "129831053"
    },
    {
        "id":  1054,
        "name":  "Karamel-krem bel çantası",
        "price":  42,
        "category":  "Bel çantaları",
        "img":  "assets/premium-1054.webp",
        "collection":  "Çantalar",
        "code":  "129831054"
    },
    {
        "id":  1055,
        "name":  "Adaçayı yaşıl və krem çanta",
        "price":  49,
        "category":  "Çiyin çantaları",
        "img":  "assets/premium-1055.webp",
        "collection":  "Çantalar",
        "code":  "129831055"
    },
    {
        "id":  1056,
        "name":  "Bordo bantlı qızılı çərçivəli klaç",
        "price":  55,
        "category":  "Klaç və ziyafət",
        "img":  "assets/premium-1056.webp",
        "collection":  "Çantalar",
        "code":  "129831056"
    },
    {
        "id":  66,
        "name":  "Papaqlı zəncəfil peçenye fiquru",
        "price":  24,
        "category":  "Amigurumi",
        "img":  "assets/premium-66.webp",
        "collection":  "Yeni il",
        "code":  "129830066"
    },
    {
        "id":  67,
        "name":  "Klassik toxunma Şaxta baba",
        "price":  34,
        "category":  "Amigurumi",
        "img":  "assets/premium-67.webp",
        "collection":  "Yeni il",
        "code":  "129830067"
    },
    {
        "id":  71,
        "name":  "Qırmızı papaqlı qar adamı",
        "price":  25,
        "category":  "Amigurumi",
        "img":  "assets/premium-71.webp",
        "collection":  "Yeni il",
        "code":  "129830071"
    },
    {
        "id":  1061,
        "name":  "Ağ mirvarili zəncirli mini çanta",
        "price":  69,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1061.webp",
        "collection":  "Çantalar",
        "code":  "129831061"
    },
    {
        "id":  1062,
        "name":  "Zümrüd kristal muncuqlu çiyin çantası",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1062.webp",
        "collection":  "Çantalar",
        "code":  "129831062"
    },
    {
        "id":  1063,
        "name":  "Çəhrayı kristal muncuqlu çanta",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1063.webp",
        "collection":  "Çantalar",
        "code":  "129831063"
    },
    {
        "id":  1064,
        "name":  "Qara kristal muncuqlu əl çantası",
        "price":  60,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1064.webp",
        "collection":  "Çantalar",
        "code":  "129831064"
    },
    {
        "id":  1065,
        "name":  "Şampan rəngli kristal çanta",
        "price":  68,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1065.webp",
        "collection":  "Çantalar",
        "code":  "129831065"
    },
    {
        "id":  1066,
        "name":  "Gecə mavisi kristal muncuqlu çanta",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/premium-1066.webp",
        "collection":  "Çantalar",
        "code":  "129831066"
    }
];

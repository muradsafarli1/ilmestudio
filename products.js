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
        "id":  1001,
        "name":  "Zümrüd hörgülü mini çanta",
        "price":  49,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1001.webp",
        "collection":  "Çantalar",
        "code":  "129831001"
    },
    {
        "id":  1002,
        "name":  "Fil sümüyü rəngli zəncirli çanta",
        "price":  52,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1002.webp",
        "collection":  "Çantalar",
        "code":  "129831002"
    },
    {
        "id":  1003,
        "name":  "Boz hörgülü saçaqlı çanta",
        "price":  46,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1003.webp",
        "collection":  "Çantalar",
        "code":  "129831003"
    },
    {
        "id":  1004,
        "name":  "Qara zəncirli klaç",
        "price":  40,
        "category":  "Klaç və ziyafət",
        "img":  "assets/bag-1004.webp",
        "collection":  "Çantalar",
        "code":  "129831004"
    },
    {
        "id":  1005,
        "name":  "Lavanda rəngli mini çanta",
        "price":  39,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1005.webp",
        "collection":  "Çantalar",
        "code":  "129831005"
    },
    {
        "id":  1006,
        "name":  "Fuşya hörgülü çanta",
        "price":  48,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1006.webp",
        "collection":  "Çantalar",
        "code":  "129831006"
    },
    {
        "id":  1007,
        "name":  "Bordo dairəvi çanta",
        "price":  42,
        "category":  "Çiyin çantaları",
        "img":  "assets/bag-1007.webp",
        "collection":  "Çantalar",
        "code":  "129831007"
    },
    {
        "id":  1008,
        "name":  "Açıq mavi yumşaq toxuma çanta",
        "price":  40,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1008.webp",
        "collection":  "Çantalar",
        "code":  "129831008"
    },
    {
        "id":  1009,
        "name":  "Qəhvəyi qabırğalı saçaqlı çanta",
        "price":  49,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1009.webp",
        "collection":  "Çantalar",
        "code":  "129831009"
    },
    {
        "id":  1010,
        "name":  "Krem rəngli gündəlik tote",
        "price":  58,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1010.webp",
        "collection":  "Çantalar",
        "code":  "129831010"
    },
    {
        "id":  1011,
        "name":  "Kral mavisi qabırğalı çanta",
        "price":  48,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1011.webp",
        "collection":  "Çantalar",
        "code":  "129831011"
    },
    {
        "id":  1012,
        "name":  "Qırmızı bantlı əl çantası",
        "price":  55,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1012.webp",
        "collection":  "Çantalar",
        "code":  "129831012"
    },
    {
        "id":  1013,
        "name":  "Çəhrayı kristal muncuqlu mini çanta",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/bag-1013.webp",
        "collection":  "Çantalar",
        "code":  "129831013"
    },
    {
        "id":  1014,
        "name":  "Rafiya dəniz motivli yay çantası",
        "price":  65,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1014.webp",
        "collection":  "Çantalar",
        "code":  "129831014"
    },
    {
        "id":  1015,
        "name":  "Krem iri qabarcıqlı çanta",
        "price":  48,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1015.webp",
        "collection":  "Çantalar",
        "code":  "129831015"
    },
    {
        "id":  1016,
        "name":  "Tünd göy fermuarlı çanta",
        "price":  62,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1016.webp",
        "collection":  "Çantalar",
        "code":  "129831016"
    },
    {
        "id":  1017,
        "name":  "Qara tüklü tote",
        "price":  55,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1017.webp",
        "collection":  "Çantalar",
        "code":  "129831017"
    },
    {
        "id":  1018,
        "name":  "Lavanda qatlı çanta",
        "price":  43,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1018.webp",
        "collection":  "Çantalar",
        "code":  "129831018"
    },
    {
        "id":  1019,
        "name":  "Dəniz qabığı formalı çanta",
        "price":  46,
        "category":  "Klaç və ziyafət",
        "img":  "assets/bag-1019.webp",
        "collection":  "Çantalar",
        "code":  "129831019"
    },
    {
        "id":  1020,
        "name":  "Qırmızı ürək formalı çanta",
        "price":  38,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1020.webp",
        "collection":  "Çantalar",
        "code":  "129831020"
    },
    {
        "id":  1021,
        "name":  "Krem büzməli vedrə çantası",
        "price":  42,
        "category":  "Çiyin çantaları",
        "img":  "assets/bag-1021.webp",
        "collection":  "Çantalar",
        "code":  "129831021"
    },
    {
        "id":  1022,
        "name":  "Mavi çiçəkli kvadrat motivli tote",
        "price":  48,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1022.webp",
        "collection":  "Çantalar",
        "code":  "129831022"
    },
    {
        "id":  1023,
        "name":  "Yaşıl çobanyastığı çantası",
        "price":  43,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1023.webp",
        "collection":  "Çantalar",
        "code":  "129831023"
    },
    {
        "id":  1024,
        "name":  "Günəbaxan motivli əl çantası",
        "price":  45,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1024.webp",
        "collection":  "Çantalar",
        "code":  "129831024"
    },
    {
        "id":  1025,
        "name":  "Lalə motivli krem çanta",
        "price":  46,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1025.webp",
        "collection":  "Çantalar",
        "code":  "129831025"
    },
    {
        "id":  1026,
        "name":  "Çiyələk formalı mini çanta",
        "price":  34,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1026.webp",
        "collection":  "Çantalar",
        "code":  "129831026"
    },
    {
        "id":  1027,
        "name":  "Albalı motivli əl çantası",
        "price":  40,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1027.webp",
        "collection":  "Çantalar",
        "code":  "129831027"
    },
    {
        "id":  1028,
        "name":  "Qara pişik formalı çanta",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1028.webp",
        "collection":  "Çantalar",
        "code":  "129831028"
    },
    {
        "id":  1029,
        "name":  "Ağ dovşan formalı çanta",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1029.webp",
        "collection":  "Çantalar",
        "code":  "129831029"
    },
    {
        "id":  1030,
        "name":  "Qəhvəyi ayı formalı çanta",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1030.webp",
        "collection":  "Çantalar",
        "code":  "129831030"
    },
    {
        "id":  1031,
        "name":  "Panda formalı mini çanta",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1031.webp",
        "collection":  "Çantalar",
        "code":  "129831031"
    },
    {
        "id":  1032,
        "name":  "Tülkü formalı mini çanta",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1032.webp",
        "collection":  "Çantalar",
        "code":  "129831032"
    },
    {
        "id":  1033,
        "name":  "Bənövşəyi bayquş çantası",
        "price":  35,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1033.webp",
        "collection":  "Çantalar",
        "code":  "129831033"
    },
    {
        "id":  1034,
        "name":  "Lavanda mini bel çantası",
        "price":  52,
        "category":  "Bel çantaları",
        "img":  "assets/bag-1034.webp",
        "collection":  "Çantalar",
        "code":  "129831034"
    },
    {
        "id":  1035,
        "name":  "Krem toqqalı bel çantası",
        "price":  55,
        "category":  "Bel çantaları",
        "img":  "assets/bag-1035.webp",
        "collection":  "Çantalar",
        "code":  "129831035"
    },
    {
        "id":  1036,
        "name":  "Zeytun yaşıl hobo çanta",
        "price":  45,
        "category":  "Çiyin çantaları",
        "img":  "assets/bag-1036.webp",
        "collection":  "Çantalar",
        "code":  "129831036"
    },
    {
        "id":  1037,
        "name":  "Saçaqlı boho makrame çanta",
        "price":  50,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1037.webp",
        "collection":  "Çantalar",
        "code":  "129831037"
    },
    {
        "id":  1038,
        "name":  "Açıq torlu makrame tote",
        "price":  49,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1038.webp",
        "collection":  "Çantalar",
        "code":  "129831038"
    },
    {
        "id":  1039,
        "name":  "Bənövşəyi torlu bazar çantası",
        "price":  29,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1039.webp",
        "collection":  "Çantalar",
        "code":  "129831039"
    },
    {
        "id":  1040,
        "name":  "Yaşıl-krem iki rəngli tote",
        "price":  45,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1040.webp",
        "collection":  "Çantalar",
        "code":  "129831040"
    },
    {
        "id":  1041,
        "name":  "Tünd göy zolaqlı çanta",
        "price":  46,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1041.webp",
        "collection":  "Çantalar",
        "code":  "129831041"
    },
    {
        "id":  1042,
        "name":  "Qəhvəyi dama naxışlı çanta",
        "price":  48,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1042.webp",
        "collection":  "Çantalar",
        "code":  "129831042"
    },
    {
        "id":  1043,
        "name":  "Mavi dalğa naxışlı çanta",
        "price":  48,
        "category":  "Gündəlik və yay çantaları",
        "img":  "assets/bag-1043.webp",
        "collection":  "Çantalar",
        "code":  "129831043"
    },
    {
        "id":  1044,
        "name":  "Altıbucaqlı çiçək motivli çanta",
        "price":  44,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1044.webp",
        "collection":  "Çantalar",
        "code":  "129831044"
    },
    {
        "id":  1045,
        "name":  "Bənövşəyi çiçək motivli çanta",
        "price":  46,
        "category":  "Xüsusi dizaynlar",
        "img":  "assets/bag-1045.webp",
        "collection":  "Çantalar",
        "code":  "129831045"
    },
    {
        "id":  1046,
        "name":  "Çəhrayı qabarcıq toxuma çanta",
        "price":  44,
        "category":  "Toxunma əl çantaları",
        "img":  "assets/bag-1046.webp",
        "collection":  "Çantalar",
        "code":  "129831046"
    },
    {
        "id":  1047,
        "name":  "Qızılı çərçivəli krem klaç",
        "price":  48,
        "category":  "Klaç və ziyafət",
        "img":  "assets/bag-1047.webp",
        "collection":  "Çantalar",
        "code":  "129831047"
    },
    {
        "id":  1048,
        "name":  "Qara mirvarili ziyafət çantası",
        "price":  65,
        "category":  "Muncuqlu və mirvarili",
        "img":  "assets/bag-1048.webp",
        "collection":  "Çantalar",
        "code":  "129831048"
    }
];

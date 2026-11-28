const PRODUCTS = [
  {
    "id": 1,
    "name": "Naxışlı keçə ulduz",
    "price": 7,
    "category": "Yolka bəzəkləri",
    "img": "assets/01.webp",
    "collection": "Yeni il",
    "code": "129830001"
  },
  {
    "id": 2,
    "name": "Toxunma qar dənəsi",
    "price": 5,
    "category": "Yolka bəzəkləri",
    "img": "assets/02.webp",
    "collection": "Yeni il",
    "code": "129830002"
  },
  {
    "id": 3,
    "name": "Taxta meşə medalyonu",
    "price": 9,
    "category": "Fərdi hədiyyələr",
    "img": "assets/03.webp",
    "collection": "Yeni il",
    "code": "129830003"
  },
  {
    "id": 4,
    "name": "Məxmər bant",
    "price": 8,
    "category": "Yolka bəzəkləri",
    "img": "assets/04.webp",
    "collection": "Yeni il",
    "code": "129830004"
  },
  {
    "id": 5,
    "name": "Portağal və darçın asılqanı",
    "price": 6,
    "category": "Yolka bəzəkləri",
    "img": "assets/05.webp",
    "collection": "Yeni il",
    "code": "129830005"
  },
  {
    "id": 6,
    "name": "Toxunma qar adamı",
    "price": 22,
    "category": "Toxunma",
    "img": "assets/06.webp",
    "collection": "Yeni il",
    "code": "129830006"
  },
  {
    "id": 7,
    "name": "Balaca maral",
    "price": 25,
    "category": "Toxunma",
    "img": "assets/07.webp",
    "collection": "Yeni il",
    "code": "129830007"
  },
  {
    "id": 8,
    "name": "Toxunma Şaxta baba",
    "price": 28,
    "category": "Toxunma",
    "img": "assets/08.webp",
    "collection": "Yeni il",
    "code": "129830008"
  },
  {
    "id": 9,
    "name": "Keçə peçenye fiquru",
    "price": 8,
    "category": "Yolka bəzəkləri",
    "img": "assets/09.webp",
    "collection": "Yeni il",
    "code": "129830009"
  },
  {
    "id": 10,
    "name": "Qış pinqvini",
    "price": 19,
    "category": "Toxunma",
    "img": "assets/10.webp",
    "collection": "Yeni il",
    "code": "129830010"
  },
  {
    "id": 11,
    "name": "Klassik qapı çələngi",
    "price": 42,
    "category": "Ev dekoru",
    "img": "assets/11.webp",
    "collection": "Yeni il",
    "code": "129830011"
  },
  {
    "id": 12,
    "name": "Sitrus çələngi",
    "price": 35,
    "category": "Ev dekoru",
    "img": "assets/12.webp",
    "collection": "Yeni il",
    "code": "129830012"
  },
  {
    "id": 13,
    "name": "Evkalipt çələngi",
    "price": 38,
    "category": "Ev dekoru",
    "img": "assets/13.webp",
    "collection": "Digər əl işləri",
    "code": "129830013"
  },
  {
    "id": 14,
    "name": "Qozalı qış çələngi",
    "price": 39,
    "category": "Ev dekoru",
    "img": "assets/14.webp",
    "collection": "Yeni il",
    "code": "129830014"
  },
  {
    "id": 15,
    "name": "Mirvari bəzəkli mini yolka",
    "price": 25,
    "category": "Ev dekoru",
    "img": "assets/15.webp",
    "collection": "Yeni il",
    "code": "129830015"
  },
  {
    "id": 16,
    "name": "Yolka formalı şam",
    "price": 14,
    "category": "Şamlar",
    "img": "assets/16.webp",
    "collection": "Yeni il",
    "code": "129830016"
  },
  {
    "id": 17,
    "name": "Bordo sütun şam",
    "price": 16,
    "category": "Şamlar",
    "img": "assets/17.webp",
    "collection": "Digər əl işləri",
    "code": "129830017"
  },
  {
    "id": 18,
    "name": "Ulduz formalı şam",
    "price": 12,
    "category": "Şamlar",
    "img": "assets/18.webp",
    "collection": "Yeni il",
    "code": "129830018"
  },
  {
    "id": 19,
    "name": "Darçın ətirli banka şamı",
    "price": 19,
    "category": "Şamlar",
    "img": "assets/19.webp",
    "collection": "Yeni il",
    "code": "129830019"
  },
  {
    "id": 20,
    "name": "Ulduzlu keramika şamdan",
    "price": 24,
    "category": "Şamlar",
    "img": "assets/20.webp",
    "collection": "Digər əl işləri",
    "code": "129830020"
  },
  {
    "id": 21,
    "name": "Naxışlı bayram corabı",
    "price": 23,
    "category": "Toxunma",
    "img": "assets/21.webp",
    "collection": "Yeni il",
    "code": "129830021"
  },
  {
    "id": 22,
    "name": "Qış şərfi",
    "price": 35,
    "category": "Geyim və aksesuarlar",
    "img": "assets/22.webp",
    "collection": "Digər əl işləri",
    "code": "129830022"
  },
  {
    "id": 23,
    "name": "Naxışlı kətan salfet",
    "price": 12,
    "category": "Süfrə dekoru",
    "img": "assets/23.webp",
    "collection": "Yeni il",
    "code": "129830023"
  },
  {
    "id": 24,
    "name": "Toxunma fincan üzlüyü",
    "price": 10,
    "category": "Geyim və aksesuarlar",
    "img": "assets/24.webp",
    "collection": "Digər əl işləri",
    "code": "129830024"
  },
  {
    "id": 25,
    "name": "Qış evi yastığı",
    "price": 34,
    "category": "Ev dekoru",
    "img": "assets/25.webp",
    "collection": "Yeni il",
    "code": "129830025"
  },
  {
    "id": 26,
    "name": "Taxta maral bəzəyi",
    "price": 9,
    "category": "Yolka bəzəkləri",
    "img": "assets/26.webp",
    "collection": "Yeni il",
    "code": "129830026"
  },
  {
    "id": 27,
    "name": "Pəncə xatirə bəzəyi",
    "price": 12,
    "category": "Fərdi hədiyyələr",
    "img": "assets/27.webp",
    "collection": "Digər əl işləri",
    "code": "129830027"
  },
  {
    "id": 28,
    "name": "Keramika naxışlı ulduz",
    "price": 12,
    "category": "Yolka bəzəkləri",
    "img": "assets/28.webp",
    "collection": "Yeni il",
    "code": "129830028"
  },
  {
    "id": 29,
    "name": "Mirvari qar dənəsi",
    "price": 14,
    "category": "Yolka bəzəkləri",
    "img": "assets/29.webp",
    "collection": "Yeni il",
    "code": "129830029"
  },
  {
    "id": 30,
    "name": "Toxunma konfet çubuğu",
    "price": 7,
    "category": "Yolka bəzəkləri",
    "img": "assets/30.webp",
    "collection": "Yeni il",
    "code": "129830030"
  },
  {
    "id": 31,
    "name": "Bayram hədiyyə qutusu",
    "price": 39,
    "category": "Fərdi hədiyyələr",
    "img": "assets/31.webp",
    "collection": "Yeni il",
    "code": "129830031"
  },
  {
    "id": 32,
    "name": "İşıqlı qış evi",
    "price": 32,
    "category": "Ev dekoru",
    "img": "assets/32.webp",
    "collection": "Yeni il",
    "code": "129830032"
  },
  {
    "id": 33,
    "name": "Qış xatirə kürəsi",
    "price": 29,
    "category": "Ev dekoru",
    "img": "assets/33.webp",
    "collection": "Yeni il",
    "code": "129830033"
  },
  {
    "id": 34,
    "name": "Əl işi təbrik açıqcası",
    "price": 6,
    "category": "Fərdi hədiyyələr",
    "img": "assets/34.webp",
    "collection": "Yeni il",
    "code": "129830034"
  },
  {
    "id": 35,
    "name": "Naxışlı hədiyyə kisəsi",
    "price": 13,
    "category": "Fərdi hədiyyələr",
    "img": "assets/35.webp",
    "collection": "Yeni il",
    "code": "129830035"
  },
  {
    "id": 36,
    "name": "Keçə yolka girlyandı",
    "price": 22,
    "category": "Ev dekoru",
    "img": "assets/36.webp",
    "collection": "Yeni il",
    "code": "129830036"
  },
  {
    "id": 37,
    "name": "Toxunma mini yolka",
    "price": 24,
    "category": "Toxunma",
    "img": "assets/37.webp",
    "collection": "Yeni il",
    "code": "129830037"
  },
  {
    "id": 38,
    "name": "Naxışlı keramika fincan",
    "price": 22,
    "category": "Süfrə dekoru",
    "img": "assets/38.webp",
    "collection": "Yeni il",
    "code": "129830038"
  },
  {
    "id": 39,
    "name": "Bayram masa kompozisiyası",
    "price": 37,
    "category": "Süfrə dekoru",
    "img": "assets/39.webp",
    "collection": "Yeni il",
    "code": "129830039"
  },
  {
    "id": 40,
    "name": "Bəzək boyama dəsti",
    "price": 26,
    "category": "Fərdi hədiyyələr",
    "img": "assets/40.webp",
    "collection": "Yeni il",
    "code": "129830040"
  }
];

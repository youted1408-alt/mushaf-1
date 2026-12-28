export interface SurahMeta {
  id: number;
  nameEn: string;
  nameAr: string;
  startPage: number;
  endPage: number;
  revelation: 'makki' | 'madani';
  ayahCountHafs: number;
}

export interface JuzMeta {
  id: number;
  surahId: number;
  ayah: number;
  startPage: number;
  nameAr: string;
  nameEn: string;
}

export const TOTAL_PAGES = 604;

export const SURAHS: SurahMeta[] = [
  {
    "id": 1,
    "nameEn": "Al-Fatihah",
    "nameAr": "الفاتحة",
    "startPage": 1,
    "endPage": 1,
    "revelation": "makki",
    "ayahCountHafs": 7
  },
  {
    "id": 2,
    "nameEn": "Al-Baqarah",
    "nameAr": "البقرة",
    "startPage": 2,
    "endPage": 49,
    "revelation": "madani",
    "ayahCountHafs": 286
  },
  {
    "id": 3,
    "nameEn": "Aal Imran",
    "nameAr": "آل عمران",
    "startPage": 50,
    "endPage": 76,
    "revelation": "madani",
    "ayahCountHafs": 200
  },
  {
    "id": 4,
    "nameEn": "An-Nisa'",
    "nameAr": "النساء",
    "startPage": 77,
    "endPage": 106,
    "revelation": "madani",
    "ayahCountHafs": 176
  },
  {
    "id": 5,
    "nameEn": "Al-Ma'idah",
    "nameAr": "المائدة",
    "startPage": 106,
    "endPage": 127,
    "revelation": "madani",
    "ayahCountHafs": 120
  },
  {
    "id": 6,
    "nameEn": "Al-An'am",
    "nameAr": "الأنعام",
    "startPage": 128,
    "endPage": 150,
    "revelation": "makki",
    "ayahCountHafs": 165
  },
  {
    "id": 7,
    "nameEn": "Al-A'raf",
    "nameAr": "الأعراف",
    "startPage": 151,
    "endPage": 176,
    "revelation": "makki",
    "ayahCountHafs": 206
  },
  {
    "id": 8,
    "nameEn": "Al-Anfal",
    "nameAr": "الأنفال",
    "startPage": 177,
    "endPage": 186,
    "revelation": "madani",
    "ayahCountHafs": 75
  },
  {
    "id": 9,
    "nameEn": "At-Taubah",
    "nameAr": "التوبة",
    "startPage": 187,
    "endPage": 207,
    "revelation": "madani",
    "ayahCountHafs": 129
  },
  {
    "id": 10,
    "nameEn": "Yunus",
    "nameAr": "يونس",
    "startPage": 208,
    "endPage": 221,
    "revelation": "makki",
    "ayahCountHafs": 109
  },
  {
    "id": 11,
    "nameEn": "Hood",
    "nameAr": "هود",
    "startPage": 221,
    "endPage": 235,
    "revelation": "makki",
    "ayahCountHafs": 123
  },
  {
    "id": 12,
    "nameEn": "Yusuf",
    "nameAr": "يوسف",
    "startPage": 235,
    "endPage": 248,
    "revelation": "makki",
    "ayahCountHafs": 111
  },
  {
    "id": 13,
    "nameEn": "Ar-Ra'd",
    "nameAr": "الرعد",
    "startPage": 249,
    "endPage": 255,
    "revelation": "madani",
    "ayahCountHafs": 43
  },
  {
    "id": 14,
    "nameEn": "Ibrahim",
    "nameAr": "إبراهيم",
    "startPage": 255,
    "endPage": 261,
    "revelation": "makki",
    "ayahCountHafs": 52
  },
  {
    "id": 15,
    "nameEn": "Al-Hijr",
    "nameAr": "الحجر",
    "startPage": 262,
    "endPage": 267,
    "revelation": "makki",
    "ayahCountHafs": 99
  },
  {
    "id": 16,
    "nameEn": "An-Nahl",
    "nameAr": "النحل",
    "startPage": 267,
    "endPage": 281,
    "revelation": "makki",
    "ayahCountHafs": 128
  },
  {
    "id": 17,
    "nameEn": "Al-Isra",
    "nameAr": "الإسراء",
    "startPage": 282,
    "endPage": 293,
    "revelation": "makki",
    "ayahCountHafs": 111
  },
  {
    "id": 18,
    "nameEn": "Al-Kahf",
    "nameAr": "الكهف",
    "startPage": 293,
    "endPage": 304,
    "revelation": "makki",
    "ayahCountHafs": 110
  },
  {
    "id": 19,
    "nameEn": "Maryam",
    "nameAr": "مريم",
    "startPage": 305,
    "endPage": 312,
    "revelation": "makki",
    "ayahCountHafs": 98
  },
  {
    "id": 20,
    "nameEn": "Ta­Ha",
    "nameAr": "طه",
    "startPage": 312,
    "endPage": 321,
    "revelation": "makki",
    "ayahCountHafs": 135
  },
  {
    "id": 21,
    "nameEn": "Al-Anbiya'",
    "nameAr": "الأنبياء",
    "startPage": 322,
    "endPage": 331,
    "revelation": "makki",
    "ayahCountHafs": 112
  },
  {
    "id": 22,
    "nameEn": "Al-Hajj",
    "nameAr": "الحج",
    "startPage": 332,
    "endPage": 341,
    "revelation": "madani",
    "ayahCountHafs": 78
  },
  {
    "id": 23,
    "nameEn": "Al-Mu'minun",
    "nameAr": "المؤمنون",
    "startPage": 342,
    "endPage": 349,
    "revelation": "makki",
    "ayahCountHafs": 118
  },
  {
    "id": 24,
    "nameEn": "An-Nur",
    "nameAr": "النور",
    "startPage": 350,
    "endPage": 359,
    "revelation": "madani",
    "ayahCountHafs": 64
  },
  {
    "id": 25,
    "nameEn": "Al-Furqan",
    "nameAr": "الفرقان",
    "startPage": 359,
    "endPage": 366,
    "revelation": "makki",
    "ayahCountHafs": 77
  },
  {
    "id": 26,
    "nameEn": "Ash-Shu'ara'",
    "nameAr": "الشعراء",
    "startPage": 367,
    "endPage": 376,
    "revelation": "makki",
    "ayahCountHafs": 227
  },
  {
    "id": 27,
    "nameEn": "An-Naml",
    "nameAr": "النمل",
    "startPage": 377,
    "endPage": 385,
    "revelation": "makki",
    "ayahCountHafs": 93
  },
  {
    "id": 28,
    "nameEn": "Al-Qasas",
    "nameAr": "القصص",
    "startPage": 385,
    "endPage": 396,
    "revelation": "makki",
    "ayahCountHafs": 88
  },
  {
    "id": 29,
    "nameEn": "Al-'Ankabut",
    "nameAr": "العنكبوت",
    "startPage": 396,
    "endPage": 404,
    "revelation": "makki",
    "ayahCountHafs": 69
  },
  {
    "id": 30,
    "nameEn": "Ar­Room",
    "nameAr": "الروم",
    "startPage": 404,
    "endPage": 410,
    "revelation": "makki",
    "ayahCountHafs": 60
  },
  {
    "id": 31,
    "nameEn": "Luqman",
    "nameAr": "لقمان",
    "startPage": 411,
    "endPage": 414,
    "revelation": "makki",
    "ayahCountHafs": 34
  },
  {
    "id": 32,
    "nameEn": "As­Sajdah",
    "nameAr": "السجدة",
    "startPage": 415,
    "endPage": 417,
    "revelation": "makki",
    "ayahCountHafs": 30
  },
  {
    "id": 33,
    "nameEn": "Al­Ahzab",
    "nameAr": "الأحزاب",
    "startPage": 418,
    "endPage": 427,
    "revelation": "madani",
    "ayahCountHafs": 73
  },
  {
    "id": 34,
    "nameEn": "Saba'",
    "nameAr": "سبأ",
    "startPage": 428,
    "endPage": 434,
    "revelation": "makki",
    "ayahCountHafs": 54
  },
  {
    "id": 35,
    "nameEn": "Fatir",
    "nameAr": "فاطر",
    "startPage": 434,
    "endPage": 440,
    "revelation": "makki",
    "ayahCountHafs": 45
  },
  {
    "id": 36,
    "nameEn": "Ya­Sin",
    "nameAr": "يس",
    "startPage": 440,
    "endPage": 445,
    "revelation": "makki",
    "ayahCountHafs": 83
  },
  {
    "id": 37,
    "nameEn": "As-Saffat",
    "nameAr": "الصافات",
    "startPage": 446,
    "endPage": 452,
    "revelation": "makki",
    "ayahCountHafs": 182
  },
  {
    "id": 38,
    "nameEn": "Sad",
    "nameAr": "ص",
    "startPage": 453,
    "endPage": 458,
    "revelation": "makki",
    "ayahCountHafs": 88
  },
  {
    "id": 39,
    "nameEn": "Az-Zumar",
    "nameAr": "الزمر",
    "startPage": 458,
    "endPage": 467,
    "revelation": "makki",
    "ayahCountHafs": 75
  },
  {
    "id": 40,
    "nameEn": "Ghafir",
    "nameAr": "غافر",
    "startPage": 467,
    "endPage": 476,
    "revelation": "makki",
    "ayahCountHafs": 85
  },
  {
    "id": 41,
    "nameEn": "Fussilat",
    "nameAr": "فصلت",
    "startPage": 477,
    "endPage": 482,
    "revelation": "makki",
    "ayahCountHafs": 54
  },
  {
    "id": 42,
    "nameEn": "Ash-Shura",
    "nameAr": "الشورى",
    "startPage": 483,
    "endPage": 489,
    "revelation": "makki",
    "ayahCountHafs": 53
  },
  {
    "id": 43,
    "nameEn": "Az-Zukhruf",
    "nameAr": "الزخرف",
    "startPage": 489,
    "endPage": 495,
    "revelation": "makki",
    "ayahCountHafs": 89
  },
  {
    "id": 44,
    "nameEn": "Ad-Dukhan",
    "nameAr": "الدّخان",
    "startPage": 496,
    "endPage": 498,
    "revelation": "makki",
    "ayahCountHafs": 59
  },
  {
    "id": 45,
    "nameEn": "Al-Jathiya",
    "nameAr": "الجاثية",
    "startPage": 499,
    "endPage": 502,
    "revelation": "makki",
    "ayahCountHafs": 37
  },
  {
    "id": 46,
    "nameEn": "Al-Ahqaf",
    "nameAr": "الأحقاف",
    "startPage": 502,
    "endPage": 506,
    "revelation": "makki",
    "ayahCountHafs": 35
  },
  {
    "id": 47,
    "nameEn": "Muhammad",
    "nameAr": "محمد",
    "startPage": 507,
    "endPage": 510,
    "revelation": "madani",
    "ayahCountHafs": 38
  },
  {
    "id": 48,
    "nameEn": "Al-Fath",
    "nameAr": "الفتح",
    "startPage": 511,
    "endPage": 515,
    "revelation": "madani",
    "ayahCountHafs": 29
  },
  {
    "id": 49,
    "nameEn": "Al-Hujurat",
    "nameAr": "الحجرات",
    "startPage": 515,
    "endPage": 517,
    "revelation": "madani",
    "ayahCountHafs": 18
  },
  {
    "id": 50,
    "nameEn": "Qaf",
    "nameAr": "ق",
    "startPage": 518,
    "endPage": 520,
    "revelation": "makki",
    "ayahCountHafs": 45
  },
  {
    "id": 51,
    "nameEn": "Az-Zariyat",
    "nameAr": "الذاريات",
    "startPage": 520,
    "endPage": 523,
    "revelation": "makki",
    "ayahCountHafs": 60
  },
  {
    "id": 52,
    "nameEn": "At-Tur",
    "nameAr": "الطور",
    "startPage": 523,
    "endPage": 525,
    "revelation": "makki",
    "ayahCountHafs": 49
  },
  {
    "id": 53,
    "nameEn": "An-Najm",
    "nameAr": "النجم",
    "startPage": 526,
    "endPage": 528,
    "revelation": "makki",
    "ayahCountHafs": 62
  },
  {
    "id": 54,
    "nameEn": "Al-Qamar",
    "nameAr": "القمر",
    "startPage": 528,
    "endPage": 531,
    "revelation": "makki",
    "ayahCountHafs": 55
  },
  {
    "id": 55,
    "nameEn": "Ar-Rahman",
    "nameAr": "الرحمن",
    "startPage": 531,
    "endPage": 534,
    "revelation": "madani",
    "ayahCountHafs": 78
  },
  {
    "id": 56,
    "nameEn": "Al-Waqi'ah",
    "nameAr": "الواقعة",
    "startPage": 534,
    "endPage": 537,
    "revelation": "makki",
    "ayahCountHafs": 96
  },
  {
    "id": 57,
    "nameEn": "Al-Hadid",
    "nameAr": "الحديد",
    "startPage": 537,
    "endPage": 541,
    "revelation": "madani",
    "ayahCountHafs": 29
  },
  {
    "id": 58,
    "nameEn": "Al-Mujadilah",
    "nameAr": "المجادلة",
    "startPage": 542,
    "endPage": 545,
    "revelation": "madani",
    "ayahCountHafs": 22
  },
  {
    "id": 59,
    "nameEn": "Al-Hashr",
    "nameAr": "الحشر",
    "startPage": 545,
    "endPage": 548,
    "revelation": "madani",
    "ayahCountHafs": 24
  },
  {
    "id": 60,
    "nameEn": "Al-Mumtahinah",
    "nameAr": "الممتحنة",
    "startPage": 549,
    "endPage": 551,
    "revelation": "madani",
    "ayahCountHafs": 13
  },
  {
    "id": 61,
    "nameEn": "As-Saff",
    "nameAr": "الصف",
    "startPage": 551,
    "endPage": 552,
    "revelation": "madani",
    "ayahCountHafs": 14
  },
  {
    "id": 62,
    "nameEn": "Al-Jumu'ah",
    "nameAr": "الجمعة",
    "startPage": 553,
    "endPage": 554,
    "revelation": "madani",
    "ayahCountHafs": 11
  },
  {
    "id": 63,
    "nameEn": "Al-Munafiqun",
    "nameAr": "المنافقون",
    "startPage": 554,
    "endPage": 555,
    "revelation": "madani",
    "ayahCountHafs": 11
  },
  {
    "id": 64,
    "nameEn": "At-Taghabun",
    "nameAr": "التغابن",
    "startPage": 556,
    "endPage": 557,
    "revelation": "madani",
    "ayahCountHafs": 18
  },
  {
    "id": 65,
    "nameEn": "At-Talaq",
    "nameAr": "الطلاق",
    "startPage": 558,
    "endPage": 559,
    "revelation": "madani",
    "ayahCountHafs": 12
  },
  {
    "id": 66,
    "nameEn": "At-Tahrim",
    "nameAr": "التحريم",
    "startPage": 560,
    "endPage": 561,
    "revelation": "madani",
    "ayahCountHafs": 12
  },
  {
    "id": 67,
    "nameEn": "Al-Mulk",
    "nameAr": "الملك",
    "startPage": 562,
    "endPage": 564,
    "revelation": "makki",
    "ayahCountHafs": 30
  },
  {
    "id": 68,
    "nameEn": "Al-Qalam",
    "nameAr": "القلم",
    "startPage": 564,
    "endPage": 566,
    "revelation": "makki",
    "ayahCountHafs": 52
  },
  {
    "id": 69,
    "nameEn": "Al-Haqqah",
    "nameAr": "الحاقة",
    "startPage": 566,
    "endPage": 568,
    "revelation": "makki",
    "ayahCountHafs": 52
  },
  {
    "id": 70,
    "nameEn": "Al-Ma'arij",
    "nameAr": "المعارج",
    "startPage": 568,
    "endPage": 570,
    "revelation": "makki",
    "ayahCountHafs": 44
  },
  {
    "id": 71,
    "nameEn": "Nooh",
    "nameAr": "نوح",
    "startPage": 570,
    "endPage": 571,
    "revelation": "makki",
    "ayahCountHafs": 28
  },
  {
    "id": 72,
    "nameEn": "Al-Jinn",
    "nameAr": "الجن",
    "startPage": 572,
    "endPage": 573,
    "revelation": "makki",
    "ayahCountHafs": 28
  },
  {
    "id": 73,
    "nameEn": "Al-Muzzammil",
    "nameAr": "المزمل",
    "startPage": 574,
    "endPage": 575,
    "revelation": "makki",
    "ayahCountHafs": 20
  },
  {
    "id": 74,
    "nameEn": "Al-Muddaththir",
    "nameAr": "المدثر",
    "startPage": 575,
    "endPage": 577,
    "revelation": "makki",
    "ayahCountHafs": 56
  },
  {
    "id": 75,
    "nameEn": "Al-Qiyamah",
    "nameAr": "القيامة",
    "startPage": 577,
    "endPage": 578,
    "revelation": "makki",
    "ayahCountHafs": 40
  },
  {
    "id": 76,
    "nameEn": "Al-Insan",
    "nameAr": "الإنسان",
    "startPage": 578,
    "endPage": 580,
    "revelation": "madani",
    "ayahCountHafs": 31
  },
  {
    "id": 77,
    "nameEn": "Al-Mursalat",
    "nameAr": "المرسلات",
    "startPage": 580,
    "endPage": 581,
    "revelation": "makki",
    "ayahCountHafs": 50
  },
  {
    "id": 78,
    "nameEn": "An-Naba'",
    "nameAr": "النبأ",
    "startPage": 582,
    "endPage": 583,
    "revelation": "makki",
    "ayahCountHafs": 40
  },
  {
    "id": 79,
    "nameEn": "An-Nazi'at",
    "nameAr": "النازعات",
    "startPage": 583,
    "endPage": 584,
    "revelation": "makki",
    "ayahCountHafs": 46
  },
  {
    "id": 80,
    "nameEn": "Abasa",
    "nameAr": "عبس",
    "startPage": 585,
    "endPage": 586,
    "revelation": "makki",
    "ayahCountHafs": 42
  },
  {
    "id": 81,
    "nameEn": "At-Takwir",
    "nameAr": "التكوير",
    "startPage": 586,
    "endPage": 586,
    "revelation": "makki",
    "ayahCountHafs": 29
  },
  {
    "id": 82,
    "nameEn": "Al-Infitar",
    "nameAr": "الإنفطار",
    "startPage": 587,
    "endPage": 587,
    "revelation": "makki",
    "ayahCountHafs": 19
  },
  {
    "id": 83,
    "nameEn": "Al-Mutaffifin",
    "nameAr": "المطففين",
    "startPage": 587,
    "endPage": 589,
    "revelation": "makki",
    "ayahCountHafs": 36
  },
  {
    "id": 84,
    "nameEn": "Al-Inshiqaq",
    "nameAr": "الإنشقاق",
    "startPage": 589,
    "endPage": 590,
    "revelation": "makki",
    "ayahCountHafs": 25
  },
  {
    "id": 85,
    "nameEn": "Al-Buruj",
    "nameAr": "البروج",
    "startPage": 590,
    "endPage": 590,
    "revelation": "makki",
    "ayahCountHafs": 22
  },
  {
    "id": 86,
    "nameEn": "At-Tariq",
    "nameAr": "الطارق",
    "startPage": 591,
    "endPage": 591,
    "revelation": "makki",
    "ayahCountHafs": 17
  },
  {
    "id": 87,
    "nameEn": "Al-A'la",
    "nameAr": "الأعلى",
    "startPage": 591,
    "endPage": 592,
    "revelation": "makki",
    "ayahCountHafs": 19
  },
  {
    "id": 88,
    "nameEn": "Al-Ghashiyah",
    "nameAr": "الغاشية",
    "startPage": 592,
    "endPage": 593,
    "revelation": "makki",
    "ayahCountHafs": 26
  },
  {
    "id": 89,
    "nameEn": "Al-Fajr",
    "nameAr": "الفجر",
    "startPage": 593,
    "endPage": 594,
    "revelation": "makki",
    "ayahCountHafs": 30
  },
  {
    "id": 90,
    "nameEn": "Al-Balad",
    "nameAr": "البلد",
    "startPage": 594,
    "endPage": 595,
    "revelation": "makki",
    "ayahCountHafs": 20
  },
  {
    "id": 91,
    "nameEn": "Ash-Shams",
    "nameAr": "الشمس",
    "startPage": 595,
    "endPage": 595,
    "revelation": "makki",
    "ayahCountHafs": 15
  },
  {
    "id": 92,
    "nameEn": "Al-Lail",
    "nameAr": "الليل",
    "startPage": 595,
    "endPage": 596,
    "revelation": "makki",
    "ayahCountHafs": 21
  },
  {
    "id": 93,
    "nameEn": "Ad-Duha",
    "nameAr": "الضحى",
    "startPage": 596,
    "endPage": 596,
    "revelation": "makki",
    "ayahCountHafs": 11
  },
  {
    "id": 94,
    "nameEn": "Ash-Sharh",
    "nameAr": "الشرح",
    "startPage": 596,
    "endPage": 597,
    "revelation": "makki",
    "ayahCountHafs": 8
  },
  {
    "id": 95,
    "nameEn": "At-Tin",
    "nameAr": "التين",
    "startPage": 597,
    "endPage": 597,
    "revelation": "makki",
    "ayahCountHafs": 8
  },
  {
    "id": 96,
    "nameEn": "Al-'Alaq",
    "nameAr": "العلق",
    "startPage": 597,
    "endPage": 598,
    "revelation": "makki",
    "ayahCountHafs": 19
  },
  {
    "id": 97,
    "nameEn": "Al-Qadr",
    "nameAr": "القدر",
    "startPage": 598,
    "endPage": 598,
    "revelation": "makki",
    "ayahCountHafs": 5
  },
  {
    "id": 98,
    "nameEn": "Al-Baiyinah",
    "nameAr": "البينة",
    "startPage": 598,
    "endPage": 599,
    "revelation": "madani",
    "ayahCountHafs": 8
  },
  {
    "id": 99,
    "nameEn": "Az-Zalzalah",
    "nameAr": "الزلزلة",
    "startPage": 599,
    "endPage": 599,
    "revelation": "madani",
    "ayahCountHafs": 8
  },
  {
    "id": 100,
    "nameEn": "Al-'Adiyat",
    "nameAr": "العاديات",
    "startPage": 599,
    "endPage": 600,
    "revelation": "makki",
    "ayahCountHafs": 11
  },
  {
    "id": 101,
    "nameEn": "Al-Qari'ah",
    "nameAr": "القارعة",
    "startPage": 600,
    "endPage": 600,
    "revelation": "makki",
    "ayahCountHafs": 11
  },
  {
    "id": 102,
    "nameEn": "At-Takathur",
    "nameAr": "التكاثر",
    "startPage": 600,
    "endPage": 600,
    "revelation": "makki",
    "ayahCountHafs": 8
  },
  {
    "id": 103,
    "nameEn": "Al-'Asr",
    "nameAr": "العصر",
    "startPage": 601,
    "endPage": 601,
    "revelation": "makki",
    "ayahCountHafs": 3
  },
  {
    "id": 104,
    "nameEn": "Al-Humazah",
    "nameAr": "الهمزة",
    "startPage": 601,
    "endPage": 601,
    "revelation": "makki",
    "ayahCountHafs": 9
  },
  {
    "id": 105,
    "nameEn": "Al-Fil",
    "nameAr": "الفيل",
    "startPage": 601,
    "endPage": 601,
    "revelation": "makki",
    "ayahCountHafs": 5
  },
  {
    "id": 106,
    "nameEn": "Quraish",
    "nameAr": "قريش",
    "startPage": 602,
    "endPage": 602,
    "revelation": "makki",
    "ayahCountHafs": 4
  },
  {
    "id": 107,
    "nameEn": "Al-Ma'un",
    "nameAr": "الماعون",
    "startPage": 602,
    "endPage": 602,
    "revelation": "makki",
    "ayahCountHafs": 7
  },
  {
    "id": 108,
    "nameEn": "Al-Kauthar",
    "nameAr": "الكوثر",
    "startPage": 602,
    "endPage": 602,
    "revelation": "makki",
    "ayahCountHafs": 3
  },
  {
    "id": 109,
    "nameEn": "Al-Kafirun",
    "nameAr": "الكافرون",
    "startPage": 603,
    "endPage": 603,
    "revelation": "makki",
    "ayahCountHafs": 6
  },
  {
    "id": 110,
    "nameEn": "An-Nasr",
    "nameAr": "النصر",
    "startPage": 603,
    "endPage": 603,
    "revelation": "madani",
    "ayahCountHafs": 3
  },
  {
    "id": 111,
    "nameEn": "Al-Masad",
    "nameAr": "المسد",
    "startPage": 603,
    "endPage": 603,
    "revelation": "makki",
    "ayahCountHafs": 5
  },
  {
    "id": 112,
    "nameEn": "Al-Ikhlas",
    "nameAr": "الإخلاص",
    "startPage": 604,
    "endPage": 604,
    "revelation": "makki",
    "ayahCountHafs": 4
  },
  {
    "id": 113,
    "nameEn": "Al-Falaq",
    "nameAr": "الفلق",
    "startPage": 604,
    "endPage": 604,
    "revelation": "makki",
    "ayahCountHafs": 5
  },
  {
    "id": 114,
    "nameEn": "An-Nas",
    "nameAr": "الناس",
    "startPage": 604,
    "endPage": 604,
    "revelation": "makki",
    "ayahCountHafs": 6
  }
];

export const JUZS: JuzMeta[] = [
  {
    "id": 1,
    "surahId": 1,
    "ayah": 1,
    "startPage": 1,
    "nameAr": "الفاتحة",
    "nameEn": "Al-Fatihah"
  },
  {
    "id": 2,
    "surahId": 2,
    "ayah": 142,
    "startPage": 22,
    "nameAr": "البقرة",
    "nameEn": "Al-Baqarah"
  },
  {
    "id": 3,
    "surahId": 2,
    "ayah": 253,
    "startPage": 42,
    "nameAr": "البقرة",
    "nameEn": "Al-Baqarah"
  },
  {
    "id": 4,
    "surahId": 3,
    "ayah": 93,
    "startPage": 62,
    "nameAr": "آل عمران",
    "nameEn": "Aal Imran"
  },
  {
    "id": 5,
    "surahId": 4,
    "ayah": 24,
    "startPage": 82,
    "nameAr": "النساء",
    "nameEn": "An-Nisa'"
  },
  {
    "id": 6,
    "surahId": 4,
    "ayah": 148,
    "startPage": 102,
    "nameAr": "النساء",
    "nameEn": "An-Nisa'"
  },
  {
    "id": 7,
    "surahId": 5,
    "ayah": 82,
    "startPage": 121,
    "nameAr": "المائدة",
    "nameEn": "Al-Ma'idah"
  },
  {
    "id": 8,
    "surahId": 6,
    "ayah": 111,
    "startPage": 142,
    "nameAr": "الأنعام",
    "nameEn": "Al-An'am"
  },
  {
    "id": 9,
    "surahId": 7,
    "ayah": 88,
    "startPage": 162,
    "nameAr": "الأعراف",
    "nameEn": "Al-A'raf"
  },
  {
    "id": 10,
    "surahId": 8,
    "ayah": 41,
    "startPage": 182,
    "nameAr": "الأنفال",
    "nameEn": "Al-Anfal"
  },
  {
    "id": 11,
    "surahId": 9,
    "ayah": 93,
    "startPage": 201,
    "nameAr": "التوبة",
    "nameEn": "At-Taubah"
  },
  {
    "id": 12,
    "surahId": 11,
    "ayah": 6,
    "startPage": 222,
    "nameAr": "هود",
    "nameEn": "Hood"
  },
  {
    "id": 13,
    "surahId": 12,
    "ayah": 53,
    "startPage": 242,
    "nameAr": "يوسف",
    "nameEn": "Yusuf"
  },
  {
    "id": 14,
    "surahId": 15,
    "ayah": 1,
    "startPage": 262,
    "nameAr": "الحجر",
    "nameEn": "Al-Hijr"
  },
  {
    "id": 15,
    "surahId": 17,
    "ayah": 1,
    "startPage": 282,
    "nameAr": "الإسراء",
    "nameEn": "Al-Isra"
  },
  {
    "id": 16,
    "surahId": 18,
    "ayah": 75,
    "startPage": 302,
    "nameAr": "الكهف",
    "nameEn": "Al-Kahf"
  },
  {
    "id": 17,
    "surahId": 21,
    "ayah": 1,
    "startPage": 322,
    "nameAr": "الأنبياء",
    "nameEn": "Al-Anbiya'"
  },
  {
    "id": 18,
    "surahId": 23,
    "ayah": 1,
    "startPage": 342,
    "nameAr": "المؤمنون",
    "nameEn": "Al-Mu'minun"
  },
  {
    "id": 19,
    "surahId": 25,
    "ayah": 21,
    "startPage": 362,
    "nameAr": "الفرقان",
    "nameEn": "Al-Furqan"
  },
  {
    "id": 20,
    "surahId": 27,
    "ayah": 56,
    "startPage": 382,
    "nameAr": "النمل",
    "nameEn": "An-Naml"
  },
  {
    "id": 21,
    "surahId": 29,
    "ayah": 46,
    "startPage": 402,
    "nameAr": "العنكبوت",
    "nameEn": "Al-'Ankabut"
  },
  {
    "id": 22,
    "surahId": 33,
    "ayah": 31,
    "startPage": 422,
    "nameAr": "الأحزاب",
    "nameEn": "Al­Ahzab"
  },
  {
    "id": 23,
    "surahId": 36,
    "ayah": 28,
    "startPage": 442,
    "nameAr": "يس",
    "nameEn": "Ya­Sin"
  },
  {
    "id": 24,
    "surahId": 39,
    "ayah": 32,
    "startPage": 462,
    "nameAr": "الزمر",
    "nameEn": "Az-Zumar"
  },
  {
    "id": 25,
    "surahId": 41,
    "ayah": 47,
    "startPage": 482,
    "nameAr": "فصلت",
    "nameEn": "Fussilat"
  },
  {
    "id": 26,
    "surahId": 46,
    "ayah": 1,
    "startPage": 502,
    "nameAr": "الأحقاف",
    "nameEn": "Al-Ahqaf"
  },
  {
    "id": 27,
    "surahId": 51,
    "ayah": 31,
    "startPage": 522,
    "nameAr": "الذاريات",
    "nameEn": "Az-Zariyat"
  },
  {
    "id": 28,
    "surahId": 58,
    "ayah": 1,
    "startPage": 542,
    "nameAr": "المجادلة",
    "nameEn": "Al-Mujadilah"
  },
  {
    "id": 29,
    "surahId": 67,
    "ayah": 1,
    "startPage": 562,
    "nameAr": "الملك",
    "nameEn": "Al-Mulk"
  },
  {
    "id": 30,
    "surahId": 78,
    "ayah": 1,
    "startPage": 582,
    "nameAr": "النبأ",
    "nameEn": "An-Naba'"
  }
];

export function getSurahById(id: number): SurahMeta {
  return SURAHS[id - 1] ?? SURAHS[0];
}

export function getSurahsOnPage(page: number): SurahMeta[] {
  return SURAHS.filter((s) => page >= s.startPage && page <= s.endPage);
}

export function getPrimarySurahForPage(page: number): SurahMeta {
  const list = getSurahsOnPage(page);
  return list[list.length - 1] ?? SURAHS[0];
}

export function getJuzForPage(page: number): JuzMeta {
  let current = JUZS[0];
  for (const j of JUZS) {
    if (j.startPage <= page) current = j;
    else break;
  }
  return current;
}

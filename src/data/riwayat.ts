import type { RiwayaConfig, RiwayaId } from '../types/mushaf';

export const RIWAYAT: RiwayaConfig[] = [
  {
    id: 'warsh-azraq',
    shortLabel: 'Warsh · Azraq',
    labelEn: "Warsh 'an Nafi' (Tariq al-Azraq)",
    labelAr: 'ورش عن نافع من طريق الأزرق',
    editionFolder: 'warsh-kfqc',
    countingNote: 'Madani verse count (6,214 ayahs)',
    reciters: [
      {
        id: 120,
        nameEn: 'Mahmoud Khalil Al-Hussary',
        nameAr: 'محمود خليل الحصري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r3/',
      },
      {
        id: 80,
        nameEn: 'Omar Al-Qazabri',
        nameAr: 'عمر القزابري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/',
      },
      {
        id: 16,
        nameEn: 'Aloyoon Al-Koshi',
        nameAr: 'العيون الكوشي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/',
      },
      {
        id: 14,
        nameEn: 'Al-Qaria Yassen',
        nameAr: 'القارئ ياسين الجزائري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/yassen-jazairi/r1/',
      },
      {
        id: 178,
        nameEn: 'Ibrahim Al-Dosari',
        nameAr: 'إبراهيم الدوسري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/ibrahim-dosari/r1/',
      },
      {
        id: 301,
        nameEn: 'Ahmad Deban',
        nameAr: 'أحمد ديبان',
        style: 'Azraq · Murattal',
        server: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r7/',
      },
      {
        id: 52,
        nameEn: 'Abdulbasit Abdulsamad',
        nameAr: 'عبدالباسط عبدالصمد',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r2/',
      },
      {
        id: 27,
        nameEn: 'Rachid Belalya',
        nameAr: 'رشيد بلعالية',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/rachid-belalia/r1/',
      },
    ],
  },
  {
    id: 'warsh-asbahani',
    shortLabel: 'Warsh · Asbahani',
    labelEn: "Warsh 'an Nafi' (Tariq al-Asbahani)",
    labelAr: 'ورش عن نافع من طريق الأصبهاني',
    editionFolder: 'warsh-kfqc',
    countingNote: 'Madani verse count',
    layoutNote: 'Displayed on the Medina Warsh page layout with authentic Asbahani recitation audio.',
    reciters: [
      {
        id: 210,
        nameEn: 'Muhammad Abdulkareem',
        nameAr: 'محمد عبدالكريم',
        style: 'Asbahani · Murattal',
        server: 'https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r2/',
      },
    ],
  },
  {
    id: 'qaloon',
    shortLabel: 'Qaloon',
    labelEn: "Qaloon 'an Nafi'",
    labelAr: 'قالون عن نافع',
    editionFolder: 'qalon-kfqc',
    countingNote: 'Madani verse count (6,214 ayahs)',
    reciters: [
      {
        id: 270,
        nameEn: 'Mahmoud Khalil Al-Hussary',
        nameAr: 'محمود خليل الحصري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r5/',
      },
      {
        id: 75,
        nameEn: 'Ali Al-Hudhaify',
        nameAr: 'علي بن عبدالرحمن الحذيفي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r2/',
      },
      {
        id: 199,
        nameEn: 'Ahmad Al-Trabulsi',
        nameAr: 'أحمد الطرابلسي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r1/',
      },
      {
        id: 208,
        nameEn: 'Addokali Mohammad Alalim',
        nameAr: 'الدوكالي محمد العالم',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/dokali-alim/r1/',
      },
      {
        id: 212,
        nameEn: 'Tareq Abdulgani Daawob',
        nameAr: 'طارق عبدالغني دعوب',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/tareq-daawob/r1/',
      },
    ],
  },
  {
    id: 'hafs',
    shortLabel: 'Hafs',
    labelEn: "Hafs 'an 'Asim",
    labelAr: 'حفص عن عاصم',
    editionFolder: 'hafs-kfqc',
    countingNote: 'Kufi verse count (6,236 ayahs)',
    reciters: [
      {
        id: 123,
        nameEn: 'Mishary Rashid Alafasy',
        nameAr: 'مشاري راشد العفاسي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',
      },
      {
        id: 118,
        nameEn: 'Mahmoud Khalil Al-Hussary',
        nameAr: 'محمود خليل الحصري',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
      },
      {
        id: 112,
        nameEn: 'Muhammad Siddiq Al-Minshawi',
        nameAr: 'محمد صديق المنشاوي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/',
      },
      {
        id: 53,
        nameEn: 'Abdulbasit Abdulsamad',
        nameAr: 'عبدالباسط عبدالصمد',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',
      },
      {
        id: 51,
        nameEn: 'Abdulbasit Abdulsamad',
        nameAr: 'عبدالباسط عبدالصمد',
        style: 'Mujawwad',
        server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/',
      },
      {
        id: 102,
        nameEn: 'Maher Al-Muaiqly',
        nameAr: 'ماهر المعيقلي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
      },
      {
        id: 30,
        nameEn: 'Saad Al-Ghamdi',
        nameAr: 'سعد الغامدي',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/',
      },
      {
        id: 31,
        nameEn: 'Saud Al-Shuraim',
        nameAr: 'سعود الشريم',
        style: 'Murattal',
        server: 'https://cdn.mp3quran.net/audio/saud-shuraim/r1/',
      },
    ],
  },
];

export const DEFAULT_RECITERS_BY_RIWAYA: Record<RiwayaId, number> = {
  'warsh-azraq': 120,
  'warsh-asbahani': 210,
  qaloon: 270,
  hafs: 123,
};

export function getRiwayaConfig(id: RiwayaId): RiwayaConfig {
  return RIWAYAT.find((r) => r.id === id) ?? RIWAYAT[0];
}

export function isValidRiwayaId(value: string | null | undefined): value is RiwayaId {
  return RIWAYAT.some((r) => r.id === value);
}

export function buildSurahAudioUrl(server: string, surahId: number): string {
  const padded = String(surahId).padStart(3, '0');
  const cleanServer = server.endsWith('/') ? server : `${server}/`;
  return `${cleanServer}${padded}.mp3`;
}

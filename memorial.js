var currentPerson = null;
var audioPlayers = {};
var surahCache = {};
var currentActiveTab = 'deceased';

// Complete List of 114 Surahs with Metadata
const SURAHS = [
  { id: 1, name: "الفاتحة", english: "Al-Fatiha", type: "Meccan", ayahs: 7 },
  { id: 2, name: "البقرة", english: "Al-Baqarah", type: "Medinan", ayahs: 286 },
  { id: 3, name: "آل عمران", english: "Ali 'Imran", type: "Medinan", ayahs: 200 },
  { id: 4, name: "النساء", english: "An-Nisa'", type: "Medinan", ayahs: 176 },
  { id: 5, name: "المائدة", english: "Al-Ma'idah", type: "Medinan", ayahs: 120 },
  { id: 6, name: "الأنعام", english: "Al-An'am", type: "Meccan", ayahs: 165 },
  { id: 7, name: "الأعراف", english: "Al-A'raf", type: "Meccan", ayahs: 206 },
  { id: 8, name: "الأنفال", english: "Al-Anfal", type: "Medinan", ayahs: 75 },
  { id: 9, name: "التوبة", english: "At-Tawbah", type: "Medinan", ayahs: 129 },
  { id: 10, name: "يونس", english: "Yunus", type: "Meccan", ayahs: 109 },
  { id: 11, name: "هود", english: "Hud", type: "Meccan", ayahs: 123 },
  { id: 12, name: "يوسف", english: "Yusuf", type: "Meccan", ayahs: 111 },
  { id: 13, name: "الرعد", english: "Ar-Ra'd", type: "Medinan", ayahs: 43 },
  { id: 14, name: "إبراهيم", english: "Ibrahim", type: "Meccan", ayahs: 52 },
  { id: 15, name: "الحجر", english: "Al-Hijr", type: "Meccan", ayahs: 99 },
  { id: 16, name: "النحل", english: "An-Nahl", type: "Meccan", ayahs: 128 },
  { id: 17, name: "الإسراء", english: "Al-Isra'", type: "Meccan", ayahs: 111 },
  { id: 18, name: "الكهف", english: "Al-Kahf", type: "Meccan", ayahs: 110 },
  { id: 19, name: "مريم", english: "Maryam", type: "Meccan", ayahs: 98 },
  { id: 20, name: "طه", english: "Taha", type: "Meccan", ayahs: 135 },
  { id: 21, name: "الأنبياء", english: "Al-Anbiya'", type: "Meccan", ayahs: 112 },
  { id: 22, name: "الحج", english: "Al-Hajj", type: "Medinan", ayahs: 78 },
  { id: 23, name: "المؤمنون", english: "Al-Mu'minun", type: "Meccan", ayahs: 118 },
  { id: 24, name: "النور", english: "An-Nur", type: "Medinan", ayahs: 64 },
  { id: 25, name: "الفرقان", english: "Al-Furqan", type: "Meccan", ayahs: 77 },
  { id: 26, name: "الشعراء", english: "Ash-Shu'ara'", type: "Meccan", ayahs: 227 },
  { id: 27, name: "النمل", english: "An-Naml", type: "Meccan", ayahs: 93 },
  { id: 28, name: "القصص", english: "Al-Qasas", type: "Meccan", ayahs: 88 },
  { id: 29, name: "العنكبوت", english: "Al-'Ankabut", type: "Meccan", ayahs: 69 },
  { id: 30, name: "الروم", english: "Ar-Rum", type: "Meccan", ayahs: 60 },
  { id: 31, name: "لقمان", english: "Luqman", type: "Meccan", ayahs: 34 },
  { id: 32, name: "السجدة", english: "As-Sajdah", type: "Meccan", ayahs: 30 },
  { id: 33, name: "الأحزاب", english: "Al-Ahzab", type: "Medinan", ayahs: 73 },
  { id: 34, name: "سبأ", english: "Saba'", type: "Meccan", ayahs: 54 },
  { id: 35, name: "فاطر", english: "Fatir", type: "Meccan", ayahs: 45 },
  { id: 36, name: "يس", english: "Ya-Sin", type: "Meccan", ayahs: 83 },
  { id: 37, name: "الصافات", english: "As-Saffat", type: "Meccan", ayahs: 182 },
  { id: 38, name: "ص", english: "Sad", type: "Meccan", ayahs: 88 },
  { id: 39, name: "الزمر", english: "Az-Zumar", type: "Meccan", ayahs: 75 },
  { id: 40, name: "غافر", english: "Ghafir", type: "Meccan", ayahs: 85 },
  { id: 41, name: "فصلت", english: "Fussilat", type: "Meccan", ayahs: 54 },
  { id: 42, name: "الشورى", english: "Ash-Shura", type: "Meccan", ayahs: 53 },
  { id: 43, name: "الزخرف", english: "Az-Zukhruf", type: "Meccan", ayahs: 89 },
  { id: 44, name: "الدخان", english: "Ad-Dukhan", type: "Meccan", ayahs: 59 },
  { id: 45, name: "الجاثية", english: "Al-Jathiyah", type: "Meccan", ayahs: 37 },
  { id: 46, name: "الأحقاف", english: "Al-Ahqaf", type: "Meccan", ayahs: 35 },
  { id: 47, name: "محمد", english: "Muhammad", type: "Medinan", ayahs: 38 },
  { id: 48, name: "الفتح", english: "Al-Fath", type: "Medinan", ayahs: 29 },
  { id: 49, name: "الحجرات", english: "Al-Hujurat", type: "Medinan", ayahs: 18 },
  { id: 50, name: "ق", english: "Qaf", type: "Meccan", ayahs: 45 },
  { id: 51, name: "الذاريات", english: "Adh-Dhariyat", type: "Meccan", ayahs: 60 },
  { id: 52, name: "الطور", english: "At-Tur", type: "Meccan", ayahs: 49 },
  { id: 53, name: "النجم", english: "An-Najm", type: "Meccan", ayahs: 62 },
  { id: 54, name: "القمر", english: "Al-Qamar", type: "Meccan", ayahs: 55 },
  { id: 55, name: "الرحمن", english: "Ar-Rahman", type: "Medinan", ayahs: 78 },
  { id: 56, name: "الواقعة", english: "Al-Waqi'ah", type: "Meccan", ayahs: 96 },
  { id: 57, name: "الحديد", english: "Al-Hadid", type: "Medinan", ayahs: 29 },
  { id: 58, name: "المجادلة", english: "Al-Mujadilah", type: "Medinan", ayahs: 22 },
  { id: 59, name: "الحشر", english: "Al-Hashr", type: "Medinan", ayahs: 24 },
  { id: 60, name: "الممتحنة", english: "Al-Mumtahanah", type: "Medinan", ayahs: 13 },
  { id: 61, name: "الصف", english: "As-Saff", type: "Medinan", ayahs: 14 },
  { id: 62, name: "الجمعة", english: "Al-Jumah", type: "Medinan", ayahs: 11 },
  { id: 63, name: "المنافقون", english: "Al-Munafiqun", type: "Medinan", ayahs: 11 },
  { id: 64, name: "التغابن", english: "At-Taghabun", type: "Medinan", ayahs: 18 },
  { id: 65, name: "الطلاق", english: "At-Talaq", type: "Medinan", ayahs: 12 },
  { id: 66, name: "التحريم", english: "At-Tahrim", type: "Medinan", ayahs: 12 },
  { id: 67, name: "الملك", english: "Al-Mulk", type: "Meccan", ayahs: 30 },
  { id: 68, name: "القلم", english: "Al-Qalam", type: "Meccan", ayahs: 52 },
  { id: 69, name: "الحاقة", english: "Al-Haqqah", type: "Meccan", ayahs: 52 },
  { id: 70, name: "المعارج", english: "Al-Ma'arij", type: "Meccan", ayahs: 44 },
  { id: 71, name: "نوح", english: "Nuh", type: "Meccan", ayahs: 28 },
  { id: 72, name: "الجن", english: "Al-Jinn", type: "Meccan", ayahs: 28 },
  { id: 73, name: "المزمل", english: "Al-Muzzammil", type: "Meccan", ayahs: 20 },
  { id: 74, name: "المدثر", english: "Al-Muddaththir", type: "Meccan", ayahs: 56 },
  { id: 75, name: "القيامة", english: "Al-Qiyamah", type: "Meccan", ayahs: 40 },
  { id: 76, name: "الإنسان", english: "Al-Insan", type: "Medinan", ayahs: 31 },
  { id: 77, name: "المرسلات", english: "Al-Mursalat", type: "Meccan", ayahs: 50 },
  { id: 78, name: "النبأ", english: "An-Naba'", type: "Meccan", ayahs: 40 },
  { id: 79, name: "النازعات", english: "An-Nazi'at", type: "Meccan", ayahs: 46 },
  { id: 80, name: "عبس", english: "Abasa", type: "Meccan", ayahs: 42 },
  { id: 81, name: "التكوير", english: "At-Takwir", type: "Meccan", ayahs: 29 },
  { id: 82, name: "الانفطار", english: "Al-Infitar", type: "Meccan", ayahs: 19 },
  { id: 83, name: "المطففين", english: "Al-Mutaffifin", type: "Meccan", ayahs: 36 },
  { id: 84, name: "الانشقاق", english: "Al-Inshiqaq", type: "Meccan", ayahs: 25 },
  { id: 85, name: "البروج", english: "Al-Buruj", type: "Meccan", ayahs: 22 },
  { id: 86, name: "الطارق", english: "At-Tariq", type: "Meccan", ayahs: 17 },
  { id: 87, name: "الأعلى", english: "Al-A'la", type: "Meccan", ayahs: 19 },
  { id: 88, name: "الغاشية", english: "Al-Ghashiyah", type: "Meccan", ayahs: 26 },
  { id: 89, name: "الفجر", english: "Al-Fajr", type: "Meccan", ayahs: 30 },
  { id: 90, name: "البلد", english: "Al-Balad", type: "Meccan", ayahs: 20 },
  { id: 91, name: "الشمس", english: "Ash-Shams", type: "Meccan", ayahs: 15 },
  { id: 92, name: "الليل", english: "Al-Layl", type: "Meccan", ayahs: 21 },
  { id: 93, name: "الضحى", english: "Ad-Duha", type: "Meccan", ayahs: 11 },
  { id: 94, name: "الشرح", english: "Ash-Sharh", type: "Meccan", ayahs: 8 },
  { id: 95, name: "التين", english: "At-Tin", type: "Meccan", ayahs: 8 },
  { id: 96, name: "العلق", english: "Al-'Alaq", type: "Meccan", ayahs: 19 },
  { id: 97, name: "القدر", english: "Al-Qadr", type: "Meccan", ayahs: 5 },
  { id: 98, name: "البينة", english: "Al-Bayyinah", type: "Medinan", ayahs: 8 },
  { id: 99, name: "الزلزلة", english: "Az-Zalzalah", type: "Medinan", ayahs: 8 },
  { id: 100, name: "العاديات", english: "Al-'Adiyat", type: "Meccan", ayahs: 11 },
  { id: 101, name: "القارعة", english: "Al-Qari'ah", type: "Meccan", ayahs: 11 },
  { id: 102, name: "التكاثر", english: "At-Takathur", type: "Meccan", ayahs: 8 },
  { id: 103, name: "العصر", english: "Al-'Asr", type: "Meccan", ayahs: 3 },
  { id: 104, name: "الهمزة", english: "Al-Humazah", type: "Meccan", ayahs: 9 },
  { id: 105, name: "الفيل", english: "Al-Fil", type: "Meccan", ayahs: 5 },
  { id: 106, name: "قريش", english: "Quraysh", type: "Meccan", ayahs: 4 },
  { id: 107, name: "الماعون", english: "Al-Ma'un", type: "Meccan", ayahs: 7 },
  { id: 108, name: "الكوثر", english: "Al-Kawthar", type: "Meccan", ayahs: 3 },
  { id: 109, name: "الكافرون", english: "Al-Kafirun", type: "Meccan", ayahs: 6 },
  { id: 110, name: "النصر", english: "An-Nasr", type: "Medinan", ayahs: 3 },
  { id: 111, name: "المسد", english: "Al-Masad", type: "Meccan", ayahs: 5 },
  { id: 112, name: "الإخلاص", english: "Al-Ikhlas", type: "Meccan", ayahs: 4 },
  { id: 113, name: "الفلق", english: "Al-Faq", type: "Meccan", ayahs: 5 },
  { id: 114, name: "الناس", english: "An-Nas", type: "Meccan", ayahs: 6 }
];

// Complete Azkar Database Structured
const AZKAR_DATA = {
  deceased: [
    { text: "اللهم اغفر لِ{name} وارحمه، وعافه واعف عنه، وأكرم نزله، ووسع مدخله، واغسله بالماء والثلج والبرد.", count: 3, desc: "دعاء بالرحمة والمغفرة" },
    { text: "اللهم اجعل قبره روضة من رياض الجنة، ولا تجعله حفرة من حفر النيران.", count: 3, desc: "دعاء بنور القبر وفسحته" },
    { text: "اللهم انقل {name} من مواطن الدود، وضيق اللحود، إلى جنات الخلود.", count: 3, desc: "دعاء بنعيم الجنة" },
    { text: "اللهم شفع فيه نبينا ومصطفاك، واحشره تحت لوائه، واسقه من يده الشريفة شربة هنيئة لا يظمأ بعدها أبداً.", count: 1, desc: "شفاعة النبي ﷺ" },
    { text: "الفاتحة على روح المتوفى {name}.. اقرأ وأهدِ ثوابها له.", count: 1, desc: "سورة الفاتحة" }
  ],
  morning: [
    { text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.", count: 1, desc: "آية الكرسي - تحفظك حتى تمسي" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", count: 3, desc: "سورة الإخلاص - تكفيك من كل شيء" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ. مِن شَرِّ مَا خَلَقَ. وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ. وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ. وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", count: 3, desc: "سورة الفلق - تكفيك من كل شيء" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ أَعُوذُ بِرَبِّ النَّاسِ. مَلِكِ النَّاسِ. إِلَهِ النَّاسِ. مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ. الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ. مِنَ الْجِنَّةِ وَالنَّاسِ.", count: 3, desc: "سورة الناس - تكفيك من كل شيء" },
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, desc: "حمد الله على تجدد الحياة" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, desc: "حماية تامة من فجأة البلاء وضرر المخلوقات" },
    { text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيَّاً.", count: 3, desc: "من قالها وجبت له الجنة ورضي الله عنه" },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1, desc: "صلاح الشأن كله" }
  ],
  evening: [
    { text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.", count: 1, desc: "آية الكرسي - تحفظك حتى تصبح" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", count: 3, desc: "سورة الإخلاص" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ. مِن شَرِّ مَا خَلَقَ. وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ. وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ. وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", count: 3, desc: "سورة الفلق" },
    { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ أَعُوذُ بِرَبِّ النَّاسِ. مَلِكِ النَّاسِ. إِلَهِ النَّاسِ. مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ. الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ. مِنَ الْجِنَّةِ وَالنَّاسِ.", count: 3, desc: "سورة الناس" },
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, desc: "حمد الله على انقضاء اليوم" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, desc: "حماية تامة" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, desc: "وقاية من السم واللدغات وهوام الأرض" },
    { text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيَّاً.", count: 3, desc: "رضا تام من المولى عز وجل" }
  ],
  tasbih: [
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", count: 100, desc: "تمحو الذنوب ولو كانت مثل زبد البحر، وتغرس لك نخلة في الجنة" },
    { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", count: 100, desc: "تفتح المغاليق، وتجلب الرزق، وتدفع الكروب" },
    { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 100, desc: "حرز حريز من الشيطان، وتعدل عتق عشر رقاب" },
    { text: "سُبْحَانَ اللَّهِ", count: 33, desc: "تسبيح أدبار الصلوات" },
    { text: "الْحَمْدُ لِلَّهِ", count: 33, desc: "تحميد أدبار الصلوات" },
    { text: "اللَّهُ أَكْبَرُ", count: 33, desc: "تكبير أدبار الصلوات" },
    { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", count: 10, desc: "من صلى عليّ صلاة صلى الله عليه بها عشراً" }
  ]
};

function initPage() {
  initFirebase();
  
  // 1. Check for Static Mode Embed
  if (window.STATIC_PERSON_DATA && window.STATIC_PERSON_DATA.name) {
    console.log("Static Mode active");
    currentPerson = window.STATIC_PERSON_DATA;
    renderMemorial(currentPerson);
    return;
  }
  
  // 2. Dynamic Fetch Mode (Firestore/LocalStorage)
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  if (!id) {
    document.getElementById('errorMsg').style.display = 'block';
    document.getElementById('memorialContent').style.display = 'none';
    return;
  }
  getMemorialOnce(id, function(person) {
    if (!person) {
      document.getElementById('errorMsg').style.display = 'block';
      document.getElementById('memorialContent').style.display = 'none';
      return;
    }
    currentPerson = person;
    renderMemorial(person);
  });
}

function renderMemorial(person) {
  document.getElementById('memorialContent').style.display = 'block';
  var lang = currentLang();
  document.title = t('memorialFor') + ' - ' + person.name;
  document.getElementById('pageTitle').textContent = t('memorialFor') + ' - ' + person.name;

  if (person.photoUrl) {
    document.getElementById('personPhoto').src = person.photoUrl;
    document.getElementById('personPhoto').style.display = 'block';
  } else {
    document.getElementById('personPhotoWrap').style.display = 'none';
  }

  document.getElementById('personName').textContent = person.name;
  var dates = '';
  if (person.birthDate || person.deathDate) {
    dates = (person.birthDate || '?') + ' - ' + (person.deathDate || '?');
  }
  document.getElementById('personDates').textContent = dates;
  document.getElementById('personBio').textContent = person.bio || '';

  var msgEl = document.getElementById('customMessage');
  if (person.customMessage) {
    msgEl.textContent = person.customMessage;
    msgEl.style.display = 'block';
  } else {
    msgEl.style.display = 'none';
  }

  // Configure Share Buttons
  var shareLink = window.location.href;
  document.getElementById('shareLink').href = 'https://wa.me/?text=' + encodeURIComponent(t('shareTitle', {name: person.name}) + '\n' + shareLink);

  // Translate Labels
  document.getElementById('quranSubtitle').textContent = t('quranSubtitle') || "اقرأ واستمع للقرآن الكريم كاملاً وتصفح التفسير الميسر للآيات";
  document.getElementById('quranSearch').placeholder = t('quranSearch') || "🔍 ابحث عن سورة بالاسم...";
  document.getElementById('selectSurahPrompt').textContent = t('selectSurah') || "اختر سورة من المصحف الشريف للبدء في القراءة والاستماع";
  document.getElementById('resetCountersBtn').textContent = t('resetCounters') || "🔄 إعادة ضبط جميع العدادات";

  // Build Quran Selector list
  buildSurahList();
  
  // Render Tabbed Azkar
  switchAzkarTab('deceased');

  updateLangUI();
}

/* ==========================================================================
   INTERACTIVE QURAN COMPONENT (WHOLE QURAN)
   ========================================================================== */

function buildSurahList() {
  const dropdown = document.getElementById('surahDropdown');
  let html = '';
  for (let i = 0; i < SURAHS.length; i++) {
    const s = SURAHS[i];
    const surahNameDisplay = currentLang() === 'en' ? s.english : s.name;
    const typeTranslated = currentLang() === 'en' ? s.type : (s.type === 'Meccan' ? 'مكية' : 'مدنية');
    
    html += `<div class="surah-option" onclick="selectSurah(${s.id})">
      <span class="surah-num">${s.id}</span>
      <span class="surah-ar">${s.name}</span>
      <span style="font-size:0.8rem;color:var(--text-muted);">${surahNameDisplay} (${s.ayahs} ${t('ayah')}) - ${typeTranslated}</span>
    </div>`;
  }
  dropdown.innerHTML = html;
}

function showSurahDropdown() {
  document.getElementById('surahDropdown').classList.add('show');
}

function hideSurahDropdown() {
  setTimeout(function() {
    document.getElementById('surahDropdown').classList.remove('show');
  }, 250);
}

function filterSurahs() {
  const q = document.getElementById('quranSearch').value.trim().toLowerCase();
  const dropdown = document.getElementById('surahDropdown');
  const options = dropdown.getElementsByClassName('surah-option');
  
  dropdown.classList.add('show');
  
  for (let i = 0; i < options.length; i++) {
    const s = SURAHS[i];
    const match = s.name.indexOf(q) !== -1 || 
                  s.english.toLowerCase().indexOf(q) !== -1 ||
                  s.id.toString() === q;
                  
    options[i].style.display = match ? 'flex' : 'none';
  }
}

// Close surah dropdown list if clicked outside
document.addEventListener('click', function(e) {
  const wrap = document.querySelector('.quran-selector-wrap');
  if (wrap && !wrap.contains(e.target)) {
    document.getElementById('surahDropdown').classList.remove('show');
  }
});

function selectSurah(id) {
  document.getElementById('surahDropdown').classList.remove('show');
  const surah = SURAHS.find(s => s.id === id);
  if (!surah) return;
  
  // Set search field text to Surah Name
  document.getElementById('quranSearch').value = surah.name;
  
  // Check surahCache
  if (surahCache[id]) {
    renderSurahData(surahCache[id]);
  } else {
    // Show beautiful loading state
    document.getElementById('quranActiveView').innerHTML = `
      <div class="empty-state">
        <div class="icon">⏳</div>
        <p style="font-weight:bold;color:var(--primary);">${t('loadingSurah')}</p>
      </div>`;
      
    // Fetch Quran clean text and Tafsir al-Muyassar in a single API call!
    const apiUrl = `https://api.alquran.cloud/v1/surah/${id}/editions/quran-simple-clean,ar.muyassar`;
    
    fetch(apiUrl)
      .then(res => res.json())
      .then(json => {
        if (json.code === 200 && json.data && json.data.length >= 2) {
          const cleanTextEdition = json.data[0];
          const muyassarEdition = json.data[1];
          
          const surahObj = {
            id: id,
            name: surah.name,
            english: surah.english,
            ayahs: cleanTextEdition.ayahs, // Array of ayah clean text
            tafsir: muyassarEdition.ayahs, // Array of Tafsir
            type: surah.type
          };
          
          surahCache[id] = surahObj;
          renderSurahData(surahObj);
        } else {
          showQuranError();
        }
      })
      .catch(err => {
        console.error("API error", err);
        showQuranError();
      });
  }
}

function showQuranError() {
  document.getElementById('quranActiveView').innerHTML = `
    <div class="empty-state">
      <div class="icon">😔</div>
      <p style="color:#dc3545;font-weight:bold;">حدث خطأ في تحميل السورة. يرجى التأكد من اتصالك بالإنترنت والمحاولة مجدداً.</p>
    </div>`;
}

function renderSurahData(surahObj) {
  const container = document.getElementById('quranActiveView');
  const padId = surahObj.id.toString().padStart(3, '0');
  
  // High quality audio link (Mishary Alafasy)
  const fullAudioUrl = `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasy/${padId}.mp3`;
  
  let html = `
    <div class="quran-reader-header">
      <div class="quran-reader-title">${surahObj.name}</div>
      <div class="quran-reader-meta">
        <span>${t('surah')} ${surahObj.id}</span>
        <span>•</span>
        <span>${surahObj.ayahs.length} ${t('ayah')}</span>
        <span>•</span>
        <span>${currentLang() === 'en' ? surahObj.type : (surahObj.type === 'Meccan' ? 'مكية' : 'مدنية')}</span>
      </div>
      <div class="quran-reader-controls">
        <button class="audio-btn" id="fullSurahAudioBtn" onclick="toggleFullSurahAudio(${surahObj.id}, '${fullAudioUrl}')">
          ▶️ ${t('playFullSurah')}
        </button>
      </div>
    </div>`;
    
  // Render Bismillah (if not Surah 9 (Tawbah) and Surah 1 (Fatiha has Bismillah as verse 1))
  if (surahObj.id !== 9 && surahObj.id !== 1) {
    html += `<div class="deco-line" style="font-size:2rem;margin-bottom:20px;">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>`;
  }
  
  html += `<div class="quran-text-container" id="quranTextWrap">`;
  
  for (let i = 0; i < surahObj.ayahs.length; i++) {
    let cleanText = surahObj.ayahs[i].text;
    
    // Remove the Bismillah from start of surah if present (since we rendered it separately)
    // AlQuran Cloud sometimes prepends Bismillah in first ayah of Surahs
    if (i === 0 && surahObj.id !== 1 && surahObj.id !== 9) {
      const bismillahPart = "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ";
      const cleanBismillahPart = "بِسمِ اللَّهِ الرَّحمٰنِ الرَّحيمِ";
      if (cleanText.startsWith(bismillahPart)) {
        cleanText = cleanText.substring(bismillahPart.length).trim();
      } else if (cleanText.startsWith(cleanBismillahPart)) {
        cleanText = cleanText.substring(cleanBismillahPart.length).trim();
      } else if (cleanText.startsWith("بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ")) {
        cleanText = cleanText.substring(35).trim();
      }
    }
    
    const absoluteNumber = surahObj.ayahs[i].number;
    
    html += `<span class="quran-ayah-span" id="ayah_${surahObj.id}_${i}" onclick="highlightAndShowTafsir(${surahObj.id}, ${i}, ${absoluteNumber})">
      ${cleanText} <span class="ayah-number-badge">${i+1}</span>
    </span>`;
  }
  
  html += `</div>`;
  container.innerHTML = html;
}

/* ==========================================================================
   QURAN AUDIO CONTROLS
   ========================================================================== */

function toggleFullSurahAudio(surahId, audioUrl) {
  const btn = document.getElementById('fullSurahAudioBtn');
  const cacheKey = 'full_' + surahId;
  
  // If already playing
  if (audioPlayers[cacheKey]) {
    audioPlayers[cacheKey].pause();
    audioPlayers[cacheKey] = null;
    btn.innerHTML = `▶️ ${t('playFullSurah')}`;
    return;
  }
  
  // Pause any other playing audios
  pauseAllActiveAudios();
  
  // Build and play
  const audio = new Audio(audioUrl);
  audioPlayers[cacheKey] = audio;
  btn.innerHTML = `⏳ ...`;
  
  audio.play()
    .then(() => {
      btn.innerHTML = `⏸️ ${t('pauseAudio')}`;
    })
    .catch(err => {
      console.error(err);
      btn.innerHTML = `▶️ ${t('playFullSurah')}`;
      audioPlayers[cacheKey] = null;
    });
    
  audio.onended = function() {
    btn.innerHTML = `▶️ ${t('playFullSurah')}`;
    audioPlayers[cacheKey] = null;
  };
}

function pauseAllActiveAudios() {
  for (let key in audioPlayers) {
    if (audioPlayers[key]) {
      audioPlayers[key].pause();
      audioPlayers[key] = null;
    }
  }
  
  // Reset Full Surah button if exists
  const fullBtn = document.getElementById('fullSurahAudioBtn');
  if (fullBtn) {
    fullBtn.innerHTML = `▶️ ${t('playFullSurah')}`;
  }
}

/* ==========================================================================
   TAFSIR AND INTERACTIVE AYAH DRAWER
   ========================================================================== */

function highlightAndShowTafsir(surahId, index, absoluteNum) {
  // 1. Manage highlights
  const container = document.getElementById('quranTextWrap');
  const spans = container.getElementsByClassName('quran-ayah-span');
  for (let s of spans) {
    s.classList.remove('active');
  }
  
  const activeSpan = document.getElementById(`ayah_${surahId}_${index}`);
  if (activeSpan) {
    activeSpan.classList.add('active');
  }
  
  // 2. Play Ayah Audio
  playAyahAudio(absoluteNum);
  
  // 3. Show Tafsir in Drawer
  const surahObj = surahCache[surahId];
  if (!surahObj) return;
  
  const ayahText = surahObj.ayahs[index].text;
  const tafsirText = surahObj.tafsir[index].text;
  
  document.getElementById('tafsirHeaderTitle').textContent = `${t('tafsirTitle')} - ${surahObj.name} (${t('ayah')} ${index+1})`;
  document.getElementById('tafsirAyahText').textContent = ayahText;
  document.getElementById('tafsirTextContent').textContent = tafsirText;
  
  // Open drawer
  document.getElementById('tafsirOverlay').classList.add('open');
  document.getElementById('tafsirDrawer').classList.add('open');
}

function playAyahAudio(absoluteNum) {
  // Pause others
  pauseAllActiveAudios();
  
  const audioUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${absoluteNum}.mp3`;
  const cacheKey = 'ayah_' + absoluteNum;
  
  const audio = new Audio(audioUrl);
  audioPlayers[cacheKey] = audio;
  audio.play().catch(e => console.log("Audio failed to play", e));
}

function closeTafsirDrawer() {
  document.getElementById('tafsirOverlay').classList.remove('open');
  document.getElementById('tafsirDrawer').classList.remove('open');
  
  // Optionally stop the ayah audio if playing
  pauseAllActiveAudios();
  
  // Remove highlighted ayah active state
  const container = document.getElementById('quranTextWrap');
  if (container) {
    const spans = container.getElementsByClassName('quran-ayah-span');
    for (let s of spans) {
      s.classList.remove('active');
    }
  }
}

/* ==========================================================================
   INTERACTIVE TABBED AZKAR SECTION
   ========================================================================== */

function switchAzkarTab(tab) {
  currentActiveTab = tab;
  
  // Update Active Tab UI Buttons
  const btns = document.querySelectorAll('.azkar-tab-btn');
  btns.forEach(b => b.classList.remove('active'));
  
  const activeBtn = document.getElementById(`tab_${tab}`);
  if (activeBtn) activeBtn.classList.add('active');
  
  // Render Azkar Cards for this tab
  renderAzkarList();
}

function renderAzkarList() {
  const container = document.getElementById('azkarContainer');
  const items = AZKAR_DATA[currentActiveTab] || [];
  
  if (items.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:var(--text-muted);">لا توجد أذكار في هذا القسم بعد.</p>';
    return;
  }
  
  const pId = currentPerson ? currentPerson.id : 'unknown';
  const deceasedName = currentPerson ? currentPerson.name : 'المتوفى';
  
  let html = '';
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    
    // Inject deceased name if under deceased tab
    let zikrText = item.text;
    if (currentActiveTab === 'deceased') {
      zikrText = zikrText.replace(/\{name\}/g, deceasedName);
    }
    
    // Get count from localStorage
    const storageKey = `dhikr_${pId}_${currentActiveTab}_${i}`;
    const savedCount = parseInt(localStorage.getItem(storageKey)) || 0;
    const isCompleted = savedCount >= item.count;
    
    html += `
      <div class="azkar-card ${isCompleted ? 'completed-card' : ''}" id="dhikrCard_${i}">
        <span class="azkar-card-status-badge">✓ ${t('done')}</span>
        <div class="azkar-card-text">${zikrText}</div>
        <div class="azkar-card-description">${item.desc}</div>
        
        <div class="azkar-counter-btn ${isCompleted ? 'completed' : ''}" 
             id="dhikrBtn_${i}" 
             onclick="incrementDhikr(${i}, ${item.count})">
          <span id="dhikrCountText_${i}">${savedCount}</span>
          <span class="target-label">/ ${item.count}</span>
        </div>
      </div>`;
  }
  
  container.innerHTML = html;
}

function incrementDhikr(index, targetLimit) {
  const pId = currentPerson ? currentPerson.id : 'unknown';
  const storageKey = `dhikr_${pId}_${currentActiveTab}_${index}`;
  
  let count = parseInt(localStorage.getItem(storageKey)) || 0;
  if (count >= targetLimit) return; // already completed
  
  count++;
  localStorage.setItem(storageKey, count);
  
  // Update UI Elements
  const countEl = document.getElementById(`dhikrCountText_${index}`);
  if (countEl) countEl.textContent = count;
  
  // Play subtle feedback click sound using Web Audio API (so no external files needed!)
  playSystemBeepClick();
  
  if (count >= targetLimit) {
    const btn = document.getElementById(`dhikrBtn_${index}`);
    const card = document.getElementById(`dhikrCard_${index}`);
    
    if (btn) btn.classList.add('completed');
    if (card) card.classList.add('completed-card');
    
    // Play slightly higher success pitch beep
    playSystemBeepSuccess();
  }
}

function resetAllAzkarCounters() {
  const items = AZKAR_DATA[currentActiveTab] || [];
  const pId = currentPerson ? currentPerson.id : 'unknown';
  
  for (let i = 0; i < items.length; i++) {
    const storageKey = `dhikr_${pId}_${currentActiveTab}_${i}`;
    localStorage.removeItem(storageKey);
  }
  
  renderAzkarList();
}

// Bleep sounds using pure Web Audio API for highly premium click feedbacks!
var audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSystemBeepClick() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime); // Mid range click pitch
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  } catch(e) {
    console.log("AudioContext beep blocked or failed", e);
  }
}

function playSystemBeepSuccess() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(650, ctx.currentTime); // High pitch success
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.35);
  } catch(e) {
    console.log("AudioContext beep failed", e);
  }
}

/* ==========================================================================
   LANGUAGE UTILITIES
   ========================================================================== */

function updateLangUI() {
  const current = currentLang();
  document.getElementById('langToggle').textContent = current === 'ar' ? 'English' : 'العربية';
  
  // Set text alignments and direction
  if (current === 'en') {
    document.body.setAttribute('dir', 'ltr');
    document.body.style.fontFamily = "Outfit, sans-serif";
  } else {
    document.body.setAttribute('dir', 'rtl');
    document.body.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  }
}

function switchLang() {
  setLang(currentLang() === 'ar' ? 'en' : 'ar');
}

document.addEventListener('DOMContentLoaded', initPage);

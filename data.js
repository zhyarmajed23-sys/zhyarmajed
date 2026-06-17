// ═══════════════════════════════════════════════════════════════
//  نووری دڵ — data.js
//  Kurdish Islamic Spiritual Content Database
// ═══════════════════════════════════════════════════════════════

// ── 99 Names of Allah ─────────────────────────────────────────
const namesOfAllah = [
    { num: 1, arabic: "اللَّهُ", kurdish: "خودا", transliteration: "Allah" },
    { num: 2, arabic: "الرَّحْمَنُ", kurdish: "بەخشندەی گەورە", transliteration: "Ar-Rahman" },
    { num: 3, arabic: "الرَّحِيمُ", kurdish: "بەخشندەی جار جار", transliteration: "Ar-Raheem" },
    { num: 4, arabic: "الْمَلِكُ", kurdish: "پاشا", transliteration: "Al-Malik" },
    { num: 5, arabic: "الْقُدُّوسُ", kurdish: "پیرۆز", transliteration: "Al-Quddus" },
    { num: 6, arabic: "السَّلَامُ", kurdish: "ئاشتی", transliteration: "As-Salam" },
    { num: 7, arabic: "الْمُؤْمِنُ", kurdish: "بەئەمن‌کەر", transliteration: "Al-Mu'min" },
    { num: 8, arabic: "الْمُهَيْمِنُ", kurdish: "پاراستوو", transliteration: "Al-Muhaymin" },
    { num: 9, arabic: "الْعَزِيزُ", kurdish: "بەهێز", transliteration: "Al-Aziz" },
    { num: 10, arabic: "الْجَبَّارُ", kurdish: "بەزۆری سەرکەوتوو", transliteration: "Al-Jabbar" },
    { num: 11, arabic: "الْمُتَكَبِّرُ", kurdish: "گەورەبوون هەیەتی", transliteration: "Al-Mutakabbir" },
    { num: 12, arabic: "الْخَالِقُ", kurdish: "دروستکەر", transliteration: "Al-Khaliq" },
    { num: 13, arabic: "الْبَارِئُ", kurdish: "سازکەر", transliteration: "Al-Bari" },
    { num: 14, arabic: "الْمُصَوِّرُ", kurdish: "شێوەدەر", transliteration: "Al-Musawwir" },
    { num: 15, arabic: "الْغَفَّارُ", kurdish: "زۆر خۆبووێنەر", transliteration: "Al-Ghaffar" },
    { num: 16, arabic: "الْقَهَّارُ", kurdish: "سەرکەوتوو", transliteration: "Al-Qahhar" },
    { num: 17, arabic: "الْوَهَّابُ", kurdish: "زۆر بەخشاو", transliteration: "Al-Wahhab" },
    { num: 18, arabic: "الرَّزَّاقُ", kurdish: "ڕزقی پێدەر", transliteration: "Ar-Razzaq" },
    { num: 19, arabic: "الْفَتَّاحُ", kurdish: "کردەوەی کردن", transliteration: "Al-Fattah" },
    { num: 20, arabic: "الْعَلِيمُ", kurdish: "زانا", transliteration: "Al-Alim" },
    { num: 21, arabic: "الْقَابِضُ", kurdish: "دەگریتەوە", transliteration: "Al-Qabidh" },
    { num: 22, arabic: "الْبَاسِطُ", kurdish: "فراوان دەکاتەوە", transliteration: "Al-Basit" },
    { num: 23, arabic: "الْخَافِضُ", kurdish: "دابەزێنەر", transliteration: "Al-Khafidh" },
    { num: 24, arabic: "الرَّافِعُ", kurdish: "بەرزکەر", transliteration: "Ar-Rafi" },
    { num: 25, arabic: "الْمُعِزُّ", kurdish: "بەسەربەرزکەر", transliteration: "Al-Muizz" },
    { num: 26, arabic: "الْمُذِلُّ", kurdish: "دابەزێنەری خواری", transliteration: "Al-Mudhill" },
    { num: 27, arabic: "السَّمِيعُ", kurdish: "گوێگر", transliteration: "As-Sami" },
    { num: 28, arabic: "الْبَصِيرُ", kurdish: "بینەر", transliteration: "Al-Basir" },
    { num: 29, arabic: "الْحَكَمُ", kurdish: "دادوەر", transliteration: "Al-Hakam" },
    { num: 30, arabic: "الْعَدْلُ", kurdish: "دادگەر", transliteration: "Al-Adl" },
    { num: 31, arabic: "اللَّطِيفُ", kurdish: "نەرم و لەتیف", transliteration: "Al-Latif" },
    { num: 32, arabic: "الْخَبِيرُ", kurdish: "ئاگادار", transliteration: "Al-Khabir" },
    { num: 33, arabic: "الْحَلِيمُ", kurdish: "بردباری", transliteration: "Al-Halim" },
    { num: 34, arabic: "الْعَظِيمُ", kurdish: "گەورە", transliteration: "Al-Azim" },
    { num: 35, arabic: "الْغَفُورُ", kurdish: "خۆبووێنەر", transliteration: "Al-Ghafur" },
    { num: 36, arabic: "الشَّكُورُ", kurdish: "سوپاسگوزار", transliteration: "Ash-Shakur" },
    { num: 37, arabic: "الْعَلِيُّ", kurdish: "بەرز", transliteration: "Al-Ali" },
    { num: 38, arabic: "الْكَبِيرُ", kurdish: "گەورە", transliteration: "Al-Kabir" },
    { num: 39, arabic: "الْحَفِيظُ", kurdish: "پارێزەر", transliteration: "Al-Hafiz" },
    { num: 40, arabic: "الْمُقِيتُ", kurdish: "خواردن و ئەرزق پێدەر", transliteration: "Al-Muqit" },
    { num: 41, arabic: "الْحَسِيبُ", kurdish: "ژمارکەر", transliteration: "Al-Hasib" },
    { num: 42, arabic: "الْجَلِيلُ", kurdish: "شکۆمەند", transliteration: "Al-Jalil" },
    { num: 43, arabic: "الْكَرِيمُ", kurdish: "بەخشاو", transliteration: "Al-Karim" },
    { num: 44, arabic: "الرَّقِيبُ", kurdish: "ئاڵۆزبین", transliteration: "Ar-Raqib" },
    { num: 45, arabic: "الْمُجِيبُ", kurdish: "وەڵامدەرەوە", transliteration: "Al-Mujib" },
    { num: 46, arabic: "الْوَاسِعُ", kurdish: "فراوان", transliteration: "Al-Wasi" },
    { num: 47, arabic: "الْحَكِيمُ", kurdish: "دانا", transliteration: "Al-Hakim" },
    { num: 48, arabic: "الْوَدُودُ", kurdish: "خۆشەویست", transliteration: "Al-Wadud" },
    { num: 49, arabic: "الْمَجِيدُ", kurdish: "شکۆمەند", transliteration: "Al-Majid" },
    { num: 50, arabic: "الْبَاعِثُ", kurdish: "هەستێنەر", transliteration: "Al-Ba'ith" },
    { num: 51, arabic: "الشَّهِيدُ", kurdish: "شاید", transliteration: "Ash-Shahid" },
    { num: 52, arabic: "الْحَقُّ", kurdish: "ڕاستی", transliteration: "Al-Haqq" },
    { num: 53, arabic: "الْوَكِيلُ", kurdish: "پارێزەر و وەکیل", transliteration: "Al-Wakil" },
    { num: 54, arabic: "الْقَوِيُّ", kurdish: "بەهێز", transliteration: "Al-Qawi" },
    { num: 55, arabic: "الْمَتِينُ", kurdish: "بەهێز و بەقووات", transliteration: "Al-Matin" },
    { num: 56, arabic: "الْوَلِيُّ", kurdish: "دۆست و یار", transliteration: "Al-Wali" },
    { num: 57, arabic: "الْحَمِيدُ", kurdish: "ستایش دراو", transliteration: "Al-Hamid" },
    { num: 58, arabic: "الْمُحْصِي", kurdish: "ژمارەکەر", transliteration: "Al-Muhsi" },
    { num: 59, arabic: "الْمُبْدِئُ", kurdish: "دەستپێکەر", transliteration: "Al-Mubdi" },
    { num: 60, arabic: "الْمُعِيدُ", kurdish: "دەگەڕێنێتەوە", transliteration: "Al-Muid" },
    { num: 61, arabic: "الْمُحْيِي", kurdish: "ژیانی دەبەخشێت", transliteration: "Al-Muhyi" },
    { num: 62, arabic: "الْمُمِيتُ", kurdish: "مردن دەخوازێت", transliteration: "Al-Mumit" },
    { num: 63, arabic: "الْحَيُّ", kurdish: "ژیا", transliteration: "Al-Hayy" },
    { num: 64, arabic: "الْقَيُّومُ", kurdish: "بەخۆی بوونی هەیە", transliteration: "Al-Qayyum" },
    { num: 65, arabic: "الْوَاجِدُ", kurdish: "دەیدۆزێتەوە", transliteration: "Al-Wajid" },
    { num: 66, arabic: "الْمَاجِدُ", kurdish: "شکۆمەند", transliteration: "Al-Majid" },
    { num: 67, arabic: "الْوَاحِدُ", kurdish: "یەک", transliteration: "Al-Wahid" },
    { num: 68, arabic: "الْأَحَدُ", kurdish: "یەکتا", transliteration: "Al-Ahad" },
    { num: 69, arabic: "الصَّمَدُ", kurdish: "هەموو پێویستیان پێیەتی", transliteration: "As-Samad" },
    { num: 70, arabic: "الْقَادِرُ", kurdish: "توانا", transliteration: "Al-Qadir" },
    { num: 71, arabic: "الْمُقْتَدِرُ", kurdish: "بەتواناتر", transliteration: "Al-Muqtadir" },
    { num: 72, arabic: "الْمُقَدِّمُ", kurdish: "پێشخستن", transliteration: "Al-Muqaddim" },
    { num: 73, arabic: "الْمُؤَخِّرُ", kurdish: "دواخستن", transliteration: "Al-Muakhkhir" },
    { num: 74, arabic: "الْأَوَّلُ", kurdish: "یەکەمین", transliteration: "Al-Awwal" },
    { num: 75, arabic: "الْآخِرُ", kurdish: "دوایین", transliteration: "Al-Akhir" },
    { num: 76, arabic: "الظَّاهِرُ", kurdish: "ئاشکرا", transliteration: "Az-Zahir" },
    { num: 77, arabic: "الْبَاطِنُ", kurdish: "نهێنی", transliteration: "Al-Batin" },
    { num: 78, arabic: "الْوَالِي", kurdish: "بەڕێوەبەر", transliteration: "Al-Wali" },
    { num: 79, arabic: "الْمُتَعَالِي", kurdish: "بەرزترین", transliteration: "Al-Mutaali" },
    { num: 80, arabic: "الْبَرُّ", kurdish: "چاکەکار", transliteration: "Al-Barr" },
    { num: 81, arabic: "التَّوَّابُ", kurdish: "توبەی دەپەسەندێت", transliteration: "At-Tawwab" },
    { num: 82, arabic: "الْمُنْتَقِمُ", kurdish: "تۆڵەهەڵستان", transliteration: "Al-Muntaqim" },
    { num: 83, arabic: "الْعَفُوُّ", kurdish: "خۆبووێنەر", transliteration: "Al-Afuww" },
    { num: 84, arabic: "الرَّؤُوفُ", kurdish: "مهربان", transliteration: "Ar-Ra'uf" },
    { num: 85, arabic: "مَالِكُ الْمُلْكِ", kurdish: "خاوەنی مولک", transliteration: "Malik-al-Mulk" },
    { num: 86, arabic: "ذُو الْجَلَالِ", kurdish: "خاوەن شکۆ و کەرەم", transliteration: "Dhul-Jalali" },
    { num: 87, arabic: "الْمُقْسِطُ", kurdish: "دادگەر", transliteration: "Al-Muqsit" },
    { num: 88, arabic: "الْجَامِعُ", kurdish: "کۆکەرەوە", transliteration: "Al-Jami" },
    { num: 89, arabic: "الْغَنِيُّ", kurdish: "دەوڵەمەند", transliteration: "Al-Ghani" },
    { num: 90, arabic: "الْمُغْنِي", kurdish: "دەوڵەمەندکەر", transliteration: "Al-Mughni" },
    { num: 91, arabic: "الْمَانِعُ", kurdish: "ڕێگیرگر", transliteration: "Al-Mani" },
    { num: 92, arabic: "الضَّارُّ", kurdish: "زیان دەگەیەنێت", transliteration: "Ad-Darr" },
    { num: 93, arabic: "النَّافِعُ", kurdish: "سوودمەند", transliteration: "An-Nafi" },
    { num: 94, arabic: "النُّورُ", kurdish: "رووناکی", transliteration: "An-Nur" },
    { num: 95, arabic: "الْهَادِي", kurdish: "ئەرشەددەر", transliteration: "Al-Hadi" },
    { num: 96, arabic: "الْبَدِيعُ", kurdish: "دروستکەری بێ نموونە", transliteration: "Al-Badi" },
    { num: 97, arabic: "الْبَاقِي", kurdish: "هەمیشەیی", transliteration: "Al-Baqi" },
    { num: 98, arabic: "الْوَارِثُ", kurdish: "وارسی", transliteration: "Al-Warith" },
    { num: 99, arabic: "الرَّشِيدُ", kurdish: "ڕووناک و ئەرشەد", transliteration: "Ar-Rashid" }
];

// ── Morning & Evening Azkar ────────────────────────────────────
const azkarMorning = [
    {
        title: "زیکری بامداد ١ — آیة الكرسي",
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
        kurdish: "خودا هیچ خوداییەک نییە تەنها ئەو، ژیاست و بە خۆی بووە. نەخەوتن و نەخەوە ناگرێتەوە. هەرچی ئەسمانەکان و زەوییەکانی هەیە لەی دایە.",
        count: 1,
        source: "سورەتی البقرة: ٢٥٥",
        time: "morning"
    },
    {
        title: "زیکری بامداد ٢ — سورەی ئیخلاس",
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        kurdish: "بڵێ: ئەو خودا یەکتایە. خودا پێویستی هەموو کەسانە. نەیبوێت و نەبوویتەوە. هیچ کەس وەکی ئەو نییە.",
        count: 3,
        source: "سورەتی الإخلاص",
        time: "morning"
    },
    {
        title: "زیکری بامداد ٣ — سوبحان الله",
        arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ",
        kurdish: "پیرۆزی خودا و ستایشی ئەو.",
        count: 100,
        source: "بخاری و مسلم",
        time: "morning"
    },
    {
        title: "زیکری بامداد ٤ — دوعای ئەمان",
        arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
        kurdish: "خوداوەندا، بە ناوی تۆ بامداد کردین و بە ناوی تۆ ئێواران کردین، بە ناوی تۆ دەژین و بە ناوی تۆ دەمرین، و گەڕانەوەمان بۆ تۆیە.",
        count: 1,
        source: "ترمذی",
        time: "morning"
    },
    {
        title: "زیکری بامداد ٥ — سەیدی ئیستیغفار",
        arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        kurdish: "خوداوەندا، تۆ خوداوەندی منی، هیچ خوداییەک نییە تەنها تۆ. تۆ منت دروست کرد و منیش بەندەی تۆم. لە پەیمانەکەتدام بەهێز ئەستەماتم. پەناهت دەگرم لە خراپەکەی ئەوەی کردمی. لە نیعمەتت بۆم مستەمان دەکەم، و لە تاوانەکەمیش مستەمان دەکەم، خۆت ببووێنە منم، چونکە تاوان نابووێنرێتەوە تەنها تۆ.",
        count: 1,
        source: "بخاری",
        time: "morning"
    }
];

const azkarEvening = [
    {
        title: "زیکری ئێواران ١ — ئاییەتی کورسی",
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
        kurdish: "خودا هیچ خوداییەک نییە تەنها ئەو، ژیاست و بە خۆی بووە.",
        count: 1,
        source: "سورەتی البقرة: ٢٥٥",
        time: "evening"
    },
    {
        title: "زیکری ئێواران ٢ — دوعای شەو",
        arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
        kurdish: "خوداوەندا، بە ناوی تۆ ئێواران کردین و بە ناوی تۆ بامداد دەکەین، بە ناوی تۆ دەژین و بە ناوی تۆ دەمرین، و سەرئەنجام بۆ تۆیە.",
        count: 1,
        source: "ترمذی",
        time: "evening"
    },
    {
        title: "زیکری ئێواران ٣ — ئیستیغفار",
        arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        kurdish: "لە خودای گەورە داوای لێخۆشبوون دەکەم کە هیچ خوداییەک نییە تەنها ئەو، ژیاست و بە خۆی بووە، و توبەم دەبێتەوە بۆ لای ئەو.",
        count: 3,
        source: "ترمذی و ئابو داود",
        time: "evening"
    }
];

// ── Prophets' Prayers (Duas) ───────────────────────────────────
const prophetDuas = [
    {
        title: "دوعای نوح علیه السلام — چالاکی دژە گومان",
        arabic: "رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
        kurdish: "خوداوەندم، منم و دایک و باوکم و ئەوانەی کە بە باوەڕ چووونەتە ماڵەکەمەوە و باوەڕدارە پیاوان و ژنانیش خۆبووێنە.",
        prophet: "نوح علیه السلام",
        source: "سورەتی نوح: ٢٨"
    },
    {
        title: "دوعای ئیبراهیم علیه السلام — بۆ شار و دایک و باوک",
        arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
        kurdish: "خوداوەندمان، منم و دایک و باوکم و هەموو باوەڕداران خۆبووێنە لەو ڕۆژەی ژمارەکردن.",
        prophet: "ئیبراهیم علیه السلام",
        source: "سورەتی ئیبراهیم: ٤١"
    },
    {
        title: "دوعای یونس علیه السلام — دوعای گەورە",
        arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
        kurdish: "هیچ خوداییەک نییە تەنها تۆ، پیرۆزی تۆ، من لە ستەمکاران بووم.",
        prophet: "یونس علیه السلام",
        source: "سورەتی الأنبياء: ٨٧"
    },
    {
        title: "دوعای محمد ﷺ — دوعای گەورەتەرین",
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
        kurdish: "خوداوەندا، لەتۆ داوای ئەرشەد و پارێزگاری و پاکی و دەوڵەمەندی دەکەم.",
        prophet: "محمد ﷺ",
        source: "مسلم"
    },
    {
        title: "دوعای موسی علیه السلام — بۆ ئارامی دڵ",
        arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
        kurdish: "خوداوەندم، سینەم فراوان بکەرەوە و کارەکەم ئاسانم بکەرەوە و گرێیەکم لە زمانەکەمدا بکردوەوە تا قسەکەم تێ بگەن.",
        prophet: "موسی علیه السلام",
        source: "سورەتی طه: ٢٥-٢٨"
    }
];

// ── Prophet Stories ────────────────────────────────────────────
const prophetStories = [
    {
        name: "چیرۆکی ئیبراهیم علیه السلام",
        icon: "🔥",
        story: `ئیبراهیم علیه السلام خوداپەرست بووی لە نەتەوەیەکی بتپەرست. کاتێک تەمەنی کچ بوو، بۆ ئاسمان مەڵی کرد و ستێرەکان بینی، وتی: «ئایا ئەمانە خودای من؟» کاتێک بتییەکانی خەڵکی شار شکاند، بووە هاناری کردنی و گفتوگۆی زۆر. خەڵکەکان داویانی ئاگری گەورە داخراپێکرا. بەڵام خودا بەرپاری گوتی: «ئاگر ئارام و سەلامەتی بە ئیبراهیم بە». ئاگرەکە بووە باخی سەوز و خۆش. ئیبراهیم پاشان چوو مەکەو کعبەی بنیات نا.`,
        ref: "سورەتی الأنبياء و سورەتی البقرة"
    },
    {
        name: "چیرۆکی یوسف علیه السلام",
        icon: "⭐",
        story: `یوسف علیه السلام کوڕی یاعقوب بوو. خەوتێکی بینی کە یازە ستێرە و ماوەی ئاوا و خور سووجداکراون بۆی. براکانی حەسادەتیان بۆ کرد و خستیانی بیری. پاشان فروختراوی گیرا و برا بۆ مصر. تاکوو خودا ئەو بەرزی کرد و وەزیری مصر بوو. ئەوانەی ئازاری پێ گەیاندبوو، ئەو لێیان خۆبووێنی و گوتی: «لەو ئەمڕۆ قینی نییە لەتان».`,
        ref: "سورەتی یوسف"
    },
    {
        name: "چیرۆکی موسی علیه السلام",
        icon: "🌊",
        story: `موسی علیه السلام لە مصر لەدایکبوو لەکاتی فیرعەون. دایکی لە بیم کردیی خستی لاو. لاوەکە گیرا بۆ ماڵی فیرعەون و گەشە کرد تەوەری. تا یەکێک کوشت و هەڵفیرا بۆ مەدیەن. پاشان کوێی تور خودا باسی کرد و پێی گوت رۆیشتێ بۆ مصر و خەڵکی لە فیرعەون ئازاد بکە. موسی چووی و زۆر نیشانەی بینی کردن و ئاخرەکەشدا فیرعەون لە دەریا هەڵاک بووی.`,
        ref: "سورەتی القصص و سورەتی الأعراف"
    },
    {
        name: "چیرۆکی عیسی علیه السلام",
        icon: "✨",
        story: `عیسی علیه السلام لە مریەم بوو بەبێ باوک. بووە نیشانەیەکی بەرزی خودا. لە گوالە پیاو قسەی کرد و گوتی: «من بەندەی خوداوندم، کتابم دایە و پێغەمبەرمی کرد». خودای پێی دا هێزی مردوو هەستێنەوە. ڕووناکی لە باوەڕداران بووی و زانیاری پێ دابوو. خودا ئەو پارێزیی لە دوژمنانی.`,
        ref: "سورەتی مریم و سورەتی آل عمران"
    },
    {
        name: "چیرۆکی محمد ﷺ",
        icon: "🌙",
        story: `محمد ﷺ لە مەکە لەدایکبوو لە خێزانی هاشم. کاتێک چل ساڵی بووی، لە شکاری حرا وەحی دهاتەبەرش. جبرائیل ئامد و گوتی: «بخوێنە!». بووی دەستپێکی ئیسلام. تاکوو هەمووی مەکە فتح کرد و لە کۆتاییدا نووری ئیسلام لە ئافاقدا بڵاو بوو. ﷺ کاتێک کوژرانی زۆر بووی، دەگوت: «خوداوەندم، ئەم نەتەوەیە ببووێنە، چونکە نازانن».`,
        ref: "سیرەتی نەبەوی"
    }
];

// ── Quran Surahs (First 20) ────────────────────────────────────
const quranSurahs = [
    { num: 1, name: "الفاتحة", kurdish: "فاتیحە", verses: 7, type: "مەکی" },
    { num: 2, name: "البقرة", kurdish: "مانگا", verses: 286, type: "مەدەنی" },
    { num: 3, name: "آل عمران", kurdish: "ئالی عیمران", verses: 200, type: "مەدەنی" },
    { num: 4, name: "النساء", kurdish: "ژنان", verses: 176, type: "مەدەنی" },
    { num: 5, name: "المائدة", kurdish: "سفرە", verses: 120, type: "مەدەنی" },
    { num: 6, name: "الأنعام", kurdish: "مەرووی سواری", verses: 165, type: "مەکی" },
    { num: 7, name: "الأعراف", kurdish: "بەرزاوان", verses: 206, type: "مەکی" },
    { num: 8, name: "الأنفال", kurdish: "دەست دانی", verses: 75, type: "مەدەنی" },
    { num: 9, name: "التوبة", kurdish: "توبە", verses: 129, type: "مەدەنی" },
    { num: 10, name: "يونس", kurdish: "یونس", verses: 109, type: "مەکی" },
    { num: 11, name: "هود", kurdish: "هوود", verses: 123, type: "مەکی" },
    { num: 12, name: "يوسف", kurdish: "یوسف", verses: 111, type: "مەکی" },
    { num: 13, name: "الرعد", kurdish: "هەور", verses: 43, type: "مەدەنی" },
    { num: 14, name: "إبراهيم", kurdish: "ئیبراهیم", verses: 52, type: "مەکی" },
    { num: 15, name: "الحجر", kurdish: "بەرد", verses: 99, type: "مەکی" },
    { num: 16, name: "النحل", kurdish: "هەنگوین", verses: 128, type: "مەکی" },
    { num: 17, name: "الإسراء", kurdish: "شەوانە", verses: 111, type: "مەکی" },
    { num: 18, name: "الكهف", kurdish: "شکێو", verses: 110, type: "مەکی" },
    { num: 19, name: "مريم", kurdish: "مریەم", verses: 98, type: "مەکی" },
    { num: 20, name: "طه", kurdish: "تاها", verses: 135, type: "مەکی" },
    { num: 36, name: "يس", kurdish: "یاسین", verses: 83, type: "مەکی" },
    { num: 55, name: "الرحمن", kurdish: "ڕەحمان", verses: 78, type: "مەدەنی" },
    { num: 56, name: "الواقعة", kurdish: "ڕووداو", verses: 96, type: "مەکی" },
    { num: 67, name: "الملك", kurdish: "پاشایەتی", verses: 30, type: "مەکی" },
    { num: 78, name: "النبأ", kurdish: "هەواڵی گەورە", verses: 40, type: "مەکی" },
    { num: 112, name: "الإخلاص", kurdish: "پاکی", verses: 4, type: "مەکی" },
    { num: 113, name: "الفلق", kurdish: "بەیانی", verses: 5, type: "مەکی" },
    { num: 114, name: "الناس", kurdish: "خەڵک", verses: 6, type: "مەکی" }
];

// ── Sample Quran Ayahs with Kurdish translation ────────────────
const sampleAyahs = {
    1: [
        { num: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", kurdish: "بە ناوی خودای بەخشندە و مهربان", tafseer: "بیسمیللاه دەستپێکی هەموو چاکەکانە. پێغەمبەر ﷺ فەرموو: هەر کاری گرنگ کە بە بیسمیللاه دەستنەپێکرێت، بی بەرەکەتە." },
        { num: 2, arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", kurdish: "ستایش بۆ خودا، خوداوەندی جیهانیان", tafseer: "ستایشی تەواو تەنها بۆ خودا سزاوارە، چونکە ئەو دروستکەر و ڕزقی دەری خوداوەندی هەمووی دنیایە." },
        { num: 3, arabic: "الرَّحْمَٰنِ الرَّحِيمِ", kurdish: "بەخشندەی گەورە، مهربانی جار جار", tafseer: "ڕەحمان بەخشندەیی گەورەی بۆ هەموو دنیای ناشاندەوە. ڕەحیم بەخشندەیی تایبەت بۆ باوەڕداران لە ئاخرەتدا." },
        { num: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", kurdish: "خاوەنی ڕۆژی دادگایی", tafseer: "خودا خاوەنی ئەو ڕۆژەیە کە هەموو کەس ژمارەی لێدەکرێت. ئەو ڕۆژ پاشایەتی هەر کەسێک نابێت تەنها خودا." },
        { num: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", kurdish: "تەنها تۆ دەپەرستین و تەنها لەتۆ یارمەتی دەخوازین", tafseer: "ئەمە ئامۆزگاری یەکپارچەیی بۆ خودا و قبوڵکردنی هەموو یارمەتی لە لای ئەو." },
        { num: 6, arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", kurdish: "بمانخەرەشێنە ڕێگای ڕاست", tafseer: "دوعای گرینگترین داواکاری کە مسلمان دەتوانێت بیکات: ئەرشەد لە ڕێگای ڕاستدا." },
        { num: 7, arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", kurdish: "ڕێگای ئەوانەی نیعمەتت لەسەریانە، نەی ئەوانەی توڕەیانی بووی و نەی ئەوانەی شاشە چوونن", tafseer: "ڕێگای پێغەمبەران و ڕاستکارانە، نەی ئەوانەی پشتیان لە وردی داستندا و نەی ئەوانەی گومراوون." }
    ]
};

// ── Reciters Info ──────────────────────────────────────────────
const reciters = [
    {
        name: "پیشاوەر قادر",
        nameAr: "بيشاور قادر",
        origin: "کوردستان — ئێراق",
        style: "تلاوەتی گرم و دڵگیر",
        icon: "🎙",
        links: {
            youtube: "https://www.youtube.com/@PeshawrQadir",
            website: "https://islamicaudio.net"
        }
    },
    {
        name: "ڕاد ئەڵکوردی",
        nameAr: "راد الكردي",
        origin: "کوردستان",
        style: "دەنگی نەرم و ئارامبەخش",
        icon: "🎵",
        links: {
            youtube: "https://www.youtube.com",
            website: "https://quran.com"
        }
    },
    {
        name: "ناسر قاتمی",
        nameAr: "ناصر القطامي",
        origin: "کویت",
        style: "دەنگی بەرز و شکۆمەند",
        icon: "🌙",
        links: {
            youtube: "https://www.youtube.com",
            website: "https://mp3quran.net"
        }
    },
    {
        name: "مینشاوی",
        nameAr: "محمد صديق المنشاوي",
        origin: "مصر",
        style: "تلاوەتی کلاسیکی پیرۆز",
        icon: "⭐",
        links: {
            youtube: "https://www.youtube.com",
            website: "https://mp3quran.net"
        }
    }
];

// ── Search Index ───────────────────────────────────────────────
const searchIndex = [
    { type: 'section', icon: '📖', title: 'قورئانی پیرۆز', desc: 'سورەت و ئایەتەکان', action: 'quran' },
    { type: 'section', icon: '📿', title: 'زیکری بامداد', desc: 'زیکری بامداد و ئێواران', action: 'zikr' },
    { type: 'section', icon: '🤲', title: 'دوعاکان', desc: 'دوعای پێغەمبەران', action: 'dua' },
    { type: 'section', icon: '🕌', title: 'چیرۆکی پێغەمبەران', desc: 'چیرۆکی پیرۆز', action: 'stories' },
    { type: 'section', icon: '✨', title: '٩٩ ناوی خودا', desc: 'هەموو ناوە جوانەکان', action: 'names' },
    { type: 'section', icon: '🎙', title: 'دەنگی قاریان', desc: 'پیشاوەر قادر و تر', action: 'reciters' },
    { type: 'section', icon: '💫', title: 'دوعای پێغەمبەر ﷺ', desc: 'دوعای مستەحەب', action: 'prayers' },
    ...namesOfAllah.slice(0, 10).map(n => ({
        type: 'name', icon: '✨', title: n.arabic, desc: n.kurdish, action: 'names'
    })),
    ...quranSurahs.slice(0, 10).map(s => ({
        type: 'surah', icon: '📖', title: s.name, desc: `سورەتی ${s.kurdish}`, action: 'quran'
    }))
];
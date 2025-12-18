
import { Course, QuizQuestion } from './types';

export const REFERENCES_LIST: string[] = [
  "Pazilov A. Malakologiya – T.: Lesson press 2020. – 232 bet.",
  "Иззатуллаев З.И. Моллюски воднўх екосистем Средней Азии. – Ташкент, 2018. – 229 с.",
  "Лихарев И.М., Виктор А.Й. Слизни (Гастропода Террестриа Нуда) Моллюски. – Л.:Наука, 1980. – Т.3.Вўп.5. № 122. – 437 с.",
  "Пазилов А., Азимов Д.А. Наземнўе моллюски (Гастропода, Пулмоната) Узбекистана и сопределнўх территорий. – Ташкент: Фан, 2003. -– 315 с.",
  "Пазилов А., Ғойибназарова Ф., Каримқулов А. Мирзачўл қориноёқli моллюскалари. – Ташкент: Фан, 2016. – 152 б.",
  "Пазилов А., Кучбаев А. “Ўзбекистонда уй va yovvoyi hayvonlar gelmintlarining oraliq xo'jayini - quruqlik mollyuskalar (Aniqlagich-Atlas)”. – Toshkent, 2017. – 79 b.",
  "Шилейко А.А. Наземнўе моллюски надсемейства Ҳеллиcоидеа Моллюски. - Л.: Наука Ленинградское отделение, 1978 а. Т.3. Вўп.6 . – 384 с.",
  "Шилейко А.А. Наземнўе моллюски подотряda Рупиллина (Гастропода, Пулмоноta, Геопҳила). Моллюски. - Л.: Наука Ленинградское отделение, 1984. Т.З. Вўп .3. № 130. – 399 с.",
  "Шилейко А.А., Рўмжанов Т.С. Фауна наземнўх моллюсков Казахстана и сопределнўх территорий. – Москва- Алма-Ата: Товариҳество научнўх издание КМК, 2013. – 389с.",
  "Пазилов А., Махмуджонов З. Биологическое разнообразие наземных моллюсков рода Leucozonela lindholim в Узбекистане и сопредельных территорий // Вестник ГулГУ. – Гулистан, 2015. – №1. – С. 24-27.",
  "Пазилов А., Махмуджонов З. Эколого-географическая изменчивость морфологическых признаков наземного моллюска Leukozonella mesoleuka // Теория и практика актуальных исследований: Сбор. Науч. труд. – Красноdar, 2015. – С. 190-194.",
  "Пазилов А., Махмуджонов З., Каримова Х. Харакter izmenchivosti Leucozonella hypophaea s Alayskogo i Chatkalskogo khrebtov //O'zbekiston bioxilma-xilligini o'rganish va uni saqlashning biologik hamda struktura-v-funksional asoslari Respublika ilmiy-amaliy konferensiya materiallari. – Tashkent, 2015. – 259-261 b.",
  "Махмуджонов З., С.Абдурашитов, Б.Чутанов. Distribution and lifestyle of Leucozonella mesoleuca. EPRA International Journal of Research and Development (IJRD). SJIF Impact Factor 2022: 8.197| ISI I.F. Value:1.241|",
  "З.Махмуджонов, Х.Хакимов, Н.Мехмонова, Ш.Насриддинова, Б.Чутанов. Leucozonella mesoleuca ning ichki tuzilishi va hayot sikli. NamDU Ilmiy axborotnomasi. – 2022/5. 262-268b",
  "Zafar M. Makhmudjonov Khayrullo B. Khakimov Nilufar A. Mekhmonova Shakhzoda R. Nasriddinova Seytveli S. Abdurashitov. Biological peculiarities of Leucozonella retteri. Baghdad Science Journal. February, 2023 P-ISSN: 2078-8665 2023 E-ISSN: 2411-7986",
  "Abdulazizova Sh.K., Jo‘rayeva S.X. The complexes of terrestrial mollusks related to the various biotopes of ranges Kugitangtau and Babatag. ACADEMICIA: An International Multidisciplinary Research Journal. Vol. 10, Issue 7, July 2020. С 699-704",
  "J.Kudratov, A.Pazilov, Z.Maxammadiyev, R.Urazova, B.Otakulov, B.Bazarov, K.Keldiyarov, Z.Soatova, X.Urinova. Diversity and ecology of molluscs (Gastropods) in mountain streams, Nurota mountain range, Uzbekistan. BIODIVERSITAS Volume 24, Number 4, April 2023. Pages: 2402-2408. DOI: 10.13057/biodiv/d240455",
  "Makhmudjonov Z. Suyunova Y. (2022) Ecological characteristics of Hygromiidae family representatives. International conference on innovations in the field of education.",
  "Makhmudjonov Z. Haqberdiyeva H. Suyunova Y. Ghaniyev B. (2022) Bioecological characteristics of Leucozonella corona. Research and education ISSN: 2181-3191 volume1| issue8|. https://zenodo.org/doi/10.5281/zenodo.7358635",
  "Makhmudjonov Z, Khudoyberdiyeva S, Rahmonova Z, Haidarov I, Chutanov B, Khudoyberdiyev F. Conservation of some endemic species of the genera leucozonella and archaica and measures for their protection. Texas Journal of Agriculture and Biological Sciences. Date of Publication: 22-02-2024. ISSN NO: 2771-8840",
  "Makhmudjonov Z., Karshibayev J. The ecological characteristics and Lconservation measures of the endemic mollusk species leucozonella corona. scientific bulletin of NamSU. -2024/4. 189-191 P.",
  "Макҳмуджонов З, Махамадиев З, Чутанов Б, Худойбердийева С, Исломқулова Р, Исматов С, Худойбердийев Ф, Рахмонова З, Ҳайдаров И, Исроилов Ш. Паедҳоплита авлоди авлоди вакилларининг екологик хусусиятлари. Илм фан муаммолари магистрлар талқиниda номли республика ilmiy amaliy konferensiyasi. Қўқон 2024. 61-64б.",
  "Makhmudjonov Z., Abdurashitov S., Chutanov B. Distribution and lifestyle of Leucozonella mesoleuca. (2022) EPRA International Journal of Research and Development (IJRD). SJIF Impact Factor 2022: 8.197| ISI I.F. Value:1.241| https://doi.org/10.36713/epra2016",
  "Pazilov A, Kudratov J, Makhmudzhonov Z. New type of terrestrial mollusc of Archaica (Gastropoda, Pulmonata, Hygromiidae) from Central Asia. Int J Geogr Geol Environ 2019; 1(1):01-02. DOI: 10.22271/27067483.2019.v1.i1a.1",
  "Пазилов А., Aбдулазизова Ш., Махмуджонов З. Распространение и динамика зараженности наземных моллюсков личинками гельминтов в горных зонах Узбекистана. КарГУ вестник. – Карши, 2017. – №3. – С. 59-63.",
  "Пазилов A. Махмуджонов З. Умаров Ф. Первая находка Helix Buchi в Сентралной Азии. НамДУ Илмий ахборотномаси. 2020/2. 193-197б.",
  "Пазилов А.П., Махмуджонов З.М. Биологическое разнообразие наземных моллюсков рода Leucozonella в Узбекистане и сопредельных территорий. ГулГУ Вестник 2015/1. 24-27с.",
  "Пазилов А.П., Махмуджонов З.М. Экологические особенности наземных моллюсков видов рода Leucozonela Узбекистана и сопредельных территорий. Итоги и перспективы научных исследований. Красноdar 2015. 168-172.",
  "Пазилов A. Махмуджонов З., Гаибназарова Ф. Эколого географическая изменчивость морфологических признаков наземного моллюска Leucozonela mesoleuсa. Теория и практика актуальных исследований. Красноdar 2015. 190-196.",
  "З.Махмуджонов, Х.Хакимов, Н.Мехмонова, Ш.Насриддинова, Б.Чутанов. Leucozonella mesoleuca ning ichki tuzilishi va hayot sikli. NamDU Ilmiy axborotnomasi. -2022/5. 262-268б",
  "Увалиева К.К Наземные моллюски Казахстана и сопредельных территорий. – Алма-Ата: Наука Каз. ССР, 1990. – 224с."
];

export const STATIC_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "XX asrning buyuk malakologi kim?",
    options: ["Natalii", "Dogel", "Shileyko"],
    correctAnswerIndex: 2,
    explanation: "A.A. Shileyko XX asrning mashhur malakologlaridan biri hisoblanadi."
  },
  {
    question: "Qozog‘iston va unga yondosh hududlarning malakofaunasi kim tomonidan o‘rganilgan?",
    options: ["Martens", "Lixarev", "Uvaliyeva"],
    correctAnswerIndex: 2,
    explanation: "K.K. Uvaliyeva Qozog'iston va O'rta Osiyo mollyuskalarini chuqur o'rgangan."
  },
  {
    question: "Bradybaenidae oilasining taksonomik tarkibi va hayot tarzi kim tomonidan o‘rganilgan?",
    options: ["Pazilov", "Ro‘mjanov", "Uvaliyeva"],
    correctAnswerIndex: 2,
    explanation: "Bradybaenidae oilasi bo'yicha fundamental tadqiqotlarni K.K. Uvaliyeva olib borgan."
  },
  {
    question: "Bosh oyoqli mollyuskalarning nafas olish organi nima?",
    options: ["Teri bilan jabra", "O‘pka", "Jabra"],
    correctAnswerIndex: 2,
    explanation: "Bosh oyoqlilar (Cephalopoda) suvda yashaydi va jabra orqali nafas oladi."
  },
  {
    question: "Mollyuskalarning harakat organi qaysi?",
    options: ["Parapodii", "Kipriklar", "Oyoq"],
    correctAnswerIndex: 2,
    explanation: "Mollyuskalarning asosiy harakatlanish organi bu oyoqdir."
  },
  {
    question: "Mollyuskalarning ichki qopi qanday tuzilishga ega?",
    options: ["Churrak simon", "To‘g‘ri", "Cho‘ntaksimon"],
    correctAnswerIndex: 0,
    explanation: "Ichki qop (visseral xalta) gavda qismida joylashgan bo'lib, churra (qop) shaklini eslatadi."
  },
  {
    question: "Oziq-ovqat mahsulotlarini maydalashda eng asosiy organ qaysi?",
    options: ["Tishlar", "Tomoq", "Radula"],
    correctAnswerIndex: 2,
    explanation: "Radula (qirg'ich til) oziqani qirish va maydalash uchun xizmat qiladi."
  },
  {
    question: "Mollyuskalarni qon aylanish sistemasi qanday?",
    options: ["Yopiq", "Ochiq", "Yarim yopiq"],
    correctAnswerIndex: 1,
    explanation: "Ko'pchilik mollyuskalarda (bosh oyoqlilardan tashqari) qon aylanish sistemasi ochiq."
  },
  {
    question: "Yurak qayerda joylashgan?",
    options: ["Jabra oldida", "Perikarda", "Chiqarish sistemasi yaqinida"],
    correctAnswerIndex: 1,
    explanation: "Yurak perikard (yurak oldi xaltasi) ichida joylashgan."
  },
  {
    question: "Mollyuskalarning ovqat hazm qilish sistemasi nechta bo‘limdan tashkil topgan?",
    options: ["3 ta", "5 ta", "8 ta"],
    correctAnswerIndex: 0,
    explanation: "Ovqat hazm qilish sistemasi oldingi, o'rta va orqa ichakdan (3 bo'lim) iborat."
  },
  {
    question: "Mollyuskalarning lichinkalik bosqichida ajratish qanday amalga oshadi?",
    options: ["Protonefridiyada", "Metanefridiyada", "Koksal bezda"],
    correctAnswerIndex: 0,
    explanation: "Lichinkalarda (troxofora) ajratish organi protonefridiya hisoblanadi."
  },
  {
    question: "Polyplacophora (Xitonlar) larda estetlar qanday organ hisoblanadi?",
    options: ["Ko‘rish", "Nafas olish", "Sezish"],
    correctAnswerIndex: 2,
    explanation: "Estetlar - xiton chig'anoqlarida joylashgan maxsus sezgi organlaridir."
  },
  {
    question: "Statotsistlarni qaysi gangliya nerv bilan ta'minlaydi?",
    options: ["Pedal gangliya", "Tserebral gangliya", "Subradulyar gangliya"],
    correctAnswerIndex: 1,
    explanation: "Statotsistlar (muvozanat organi) bosh (tserebral) gangliyalari bilan bog'langan."
  },
  {
    question: "Xitonlar asosan qayerda yashaydi?",
    options: ["Sayoz suvlarning toshloq va qoyalar mavjud yumshoq yerli tuproqlarda", "Botqoqlikda", "Sayoz suvlardagi toshloq va qoyali qattiq tuproqda"],
    correctAnswerIndex: 2,
    explanation: "Xitonlar asosan dengizlarning qirg'oqqa yaqin toshloq joylarida yashaydi."
  },
  {
    question: "Hozirgi davrda dunyo faunasida xitonlarning qancha turi mavjud?",
    options: ["350 tur", "900 tur", "1520 tur"],
    correctAnswerIndex: 1,
    explanation: "Hozirgi kunda xitonlarning taxminan 900-1000 ga yaqin turi ma'lum."
  },
  {
    question: "Xiton tanasining orqa tomoni nechta plastinkasimon chig‘anoq bilan qoplangan?",
    options: ["8 ta", "5 ta", "1 ta"],
    correctAnswerIndex: 0,
    explanation: "Xitonlarning o'ziga xos belgisi - 8 ta harakatchan plastinkadan iborat chig'anog'idir."
  },
  {
    question: "Jabralar soni nimaga bog‘liq?",
    options: ["Yoshiga", "Shakliga", "Hajmiga (kattaligiga)"],
    correctAnswerIndex: 2,
    explanation: "Xitonlarda jabralar soni hayvonning o'lchami (hajmi) va yoshiga qarab ortib boradi."
  },
  {
    question: "Chig‘anoq plastinkasi nimalardan tashkil topgan?",
    options: ["Tegmentum, artikulamentum, gipostrakum", "Artikulamentum, gipostrakum", "Tegmentum"],
    correctAnswerIndex: 0,
    explanation: "Chig'anoq asosan tegmentum (ustki), artikulamentum (o'rta) va gipostrakum (pastki) qavatlardan iborat."
  },
  {
    question: "Estetlar bu .....",
    options: ["Sezuv organi", "Ajratish organi", "Nafas olish organi"],
    correctAnswerIndex: 0,
    explanation: "Estetlar - xitonlarning chig'anoq naychalarida joylashgan fotoreseptor va mexanoreseptor (sezuv) organlar."
  },
  {
    question: "Radulaning bazal qismida uzunasiga necha qator tishlar joylashgan?",
    options: ["17 qator", "2 qator", "12 qator"],
    correctAnswerIndex: 0,
    explanation: "Xitonlar radulasida ko'ndalangiga 17 tadan tish joylashgan."
  },
  {
    question: "O‘rta va orqa ichakning tuzilishi qanday?",
    options: ["Uzun va halqasimon", "Kalta va halqasiz", "Zigzak shaklda"],
    correctAnswerIndex: 0,
    explanation: "Xitonlarda ichak uzun bo'lib, ko'plab halqalar hosil qiladi."
  },
  {
    question: "Gemolimfa yumshoq tananing necha foizini tashkil etadi?",
    options: ["40%", "15%", "60%"],
    correctAnswerIndex: 0,
    explanation: "Ochiq qon aylanish sistemasiga ega mollyuskalarda gemolimfa tana hajmining katta qismini (taxminan 40-60%) tashkil etadi."
  },
  {
    question: "Gemolimfada erigan holatda nima uchraydi?",
    options: ["Gemotsianin", "Guanin", "Amyobotsit"],
    correctAnswerIndex: 0,
    explanation: "Mollyuskalar qonida nafas oluvchi pigment - mis tutuvchi gemotsianin oqsili mavjud."
  }
];

export const COURSES: Course[] = [
  {
    id: 'intro',
    title: 'So‘z boshi',
    description: 'O‘quv qo‘llanma haqida umumiy ma’lumot.',
    icon: 'BookOpen',
    lessons: [
      {
        id: 'soz-boshi',
        title: 'So‘z boshi',
        imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1600',
        content: "Quyida o'quv qo'llanmaning elektron nusxasi taqdim etilgan. Ushbu qo'llanma malakologiya fanini o'rganayotgan talabalar uchun amaliy qo'llanma bo'lib xizmat qiladi.",
        pdfUrl: 'https://drive.google.com/file/d/10FXxs3WCd_PRkroeNuvKf7T0n2CAke9j/preview'
      }
    ]
  },
  {
    id: 'm1',
    title: '1-MASHG‘ULOT. MOLLYUSKALAR TUR TARKIBINI ANIQLASH VA ANIQLAGICH BILAN ISHLASH HAMDA CHIG‘ANOQ VA REPRODUKTIV ORGANI TUZILISHINI O‘RGANISH METODLARI',
    description: 'Mollyuskalar sistematikasi, aniqlagich jadvallar bilan ishlash, konxologik va anatomik tahlil usullari.',
    icon: 'Shell',
    lessons: [
      {
        id: 'm1-l1',
        title: 'Tur tarkibini aniqlash va aniqlagich bilan ishlash',
        content: `
# 1-Mashg‘ulot. Mollyuskalar tur tarkibini aniqlash

**Mashg'ulotning maqsadi:** Talabalarga mollyuskalarni yig'ish, saqlash va ularning turini aniqlash usullarini o'rgatish.

## Aniqlagich bilan ishlash
Mollyuska turlarini aniqlashda asosan ularning **chig'anog'i (konxologik)** va **jinsiy sistemasi (anatomik)** belgilariga asoslaniladi.

### Asosiy bosqichlar:
1.  **Namuna yig'ish:** Har xil biotoplardan (suv, quruqlik) namunalar yig'iladi.
2.  **Etiketkalash:** Yig'ilgan joyi, vaqti va yig'uvchi haqida ma'lumot yoziladi.
3.  **Aniqlagich jadvallardan foydalanish:** Dichotomik (ikki yo'lli) jadvallar yordamida turlar ajratiladi.

**Kerakli jihozlar:** Pinset, lupa, mikroskop, aniqlagich kitoblar, petrie idishlari.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1cRsZLDDkRO9KnO8Y9-NaR200KcImF4PI/preview'
      },
      {
        id: 'm1-l2',
        title: 'Chig‘anoq va reproduktiv organ tuzilishi',
        content: `
# Chig‘anoq va reproduktiv organ tuzilishini o‘rganish

## Chig'anoq tuzilishi
Chig'anoq o'lchami, shakli (spiral, yassi), rangi va haykaltaroshligi (skulpturasi) muhim sistematik belgi hisoblanadi.

*   **Apeks:** Chig'anoq uchi.
*   **Apertura:** Chig'anoq og'zi.
*   **Kindik:** Chig'anoq asosi markazidagi teshik (ochiq yoki yopiq bo'lishi mumkin).

## Reproduktiv organlar
Ko'pchilik quruqlik mollyuskalari germafrodit (qo'sh jinsli) bo'lib, ularning jinsiy sistemasi murakkab tuzilgan. Turlarni aniqlashda ayniqsa **penis**, **epifallus** va **flagellum** tuzilishi muhim ahamiyatga ega.

**Vazifa:** Mikroskop ostida tayyorlangan preparatlarni ko'rish va rasmini chizish.
        `
      }
    ]
  },
  {
    id: 'm2',
    title: '2-MASHG‘ULOT. SUV MOLLYUSKALARINING TASHQI VA ICHKI TUZILISHINI O‘RGANISH IKKI PALLALILAR – ANADONTA MISOLIDA',
    description: 'Suv mollyuskalarining tashqi va ichki tuzilishi (Anodonta misolida).',
    icon: 'Waves',
    lessons: [
      {
        id: 'm2-l1',
        title: 'Tashqi va ichki tuzilish (Anodonta)',
        content: `
# 2-Mashg‘ulot. Suv mollyuskalari (Anodonta)

**Mavzu:** Suv mollyuskalarining tashqi va ichki tuzilishini o‘rganish ikki pallalilar – *Anodonta* (Tishsiz chig'anoq) misolida.

## Tashqi tuzilishi
*   **Chig'anoq:** Ikkita simmetrik palladan iborat. Pallalar orqa tomondan elastik boylam (ligament) bilan birikkan.
*   **Mantiya:** Tanani o'rab turuvchi teri burmasi.
*   **Sifonlar:** Kirish (pastki) va chiqish (yuqori) sifonlari orqali suv almashinadi.

## Ichki tuzilishi
Disseksiya (yorish) usuli orqali ichki organlar o'rganiladi:
1.  **Muskullar:** Ikkita (old va orqa) yopuvchi muskul (adduktor).
2.  **Oyoq:** Boltasimon shaklda, harakatlanish uchun xizmat qiladi.
3.  **Jabralar:** Mantiya bo'shlig'ida joyshangan, nafas olish va oziqlanishda ishtirok etadi.
4.  **Yurak:** Orqa tomonda, perikardial bo'shliqda joylashgan.

**Topshiriq:** *Anodonta* chig'anog'ini ochish va ichki organlari topografiyasini o'rganib, rasm chizish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1XXS-inC20RtB0e2ewbN-iwFG3IOwsk6q/preview'
      }
    ]
  },
  {
    id: 'm3',
    title: '3-MASHG‘ULOT. QURUQLIK MOLLYUSKALARINING (GASTROPODA, PULMONATA, GEOPHILA) CHIG‘ANOQ TIPLARI. XELIKOID (HYGROMIIDAE, BRADYBAENIDAE) VA PUPILLOID (PUPILLIDAE, ORCULIDAE) TIPDAGI CHIG‘ANOQ TUZILISHI',
    description: 'Gastropoda, Pulmonata, Geophila chig‘anoq tiplari. Xelikoid va Pupilloid tipdagi chig‘anoq tuzilishi.',
    icon: 'Snail',
    lessons: [
      {
        id: 'm3-l1',
        title: 'Xelikoid va Pupilloid chig‘anoq tiplari',
        content: `
# 3-Mashg‘ulot. Chig‘anoq tiplari

**Mavzu:** Quruqlik mollyuskalarining (Gastropoda, Pulmonata, Geophila) chig‘anoq tiplari. Xelikoid (Hygromiidae, Bradybaenidae) va Pupilloid (Pupillidae, Orculidae) tipdagi chig‘anoq tuzilishi.

## Xelikoid (Helicoid) tip
Bu tipdagi chig'anoqlar asosan yassilangan yoki gumbazsimon shaklda bo'ladi.
*   **Hygromiidae va Bradybaenidae** oilalari vakillari bunga misol bo'ladi.
*   Chig'anoq og'zi (apertura) keng, lablari ko'pincha qayrilgan.

## Pupilloid (Pupilloid) tip
Bu tipdagi chig'anoqlar silindrsimon, cho'ziq shaklda bo'ladi.
*   **Pupillidae va Orculidae** oilalari vakillari.
*   Chig'anoq og'zida ko'pincha murakkab tishchalar tizimi mavjud bo'lib, ular yirtqichlardan himoyalanishga xizmat qiladi.

**Laboratoriya ishi:** Har xil tipdagi chig'anoqlarni lupa ostida ko'rib chiqish va ularning o'ziga xos belgilarini (balandligi, kengligi, o'ramlar soni) daftarga qayd etish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1H4_t7Inwms3rIeHCQs0FMexUM_JvpzLE/preview'
      }
    ]
  },
  {
    id: 'm4',
    title: '4-MASHG‘ULOT. QURUQLIK MOLLYUSKALARINING TASHQI VA ICHKI TUZILISHI HELIX POMATIA MISOLIDA',
    description: 'Helix pomatia (Tok shilliqurti) misolida quruqlik mollyuskalarining anatomiyasini o‘rganish.',
    icon: 'Snail',
    lessons: [
      {
        id: 'm4-l1',
        title: 'Helix pomatia anatomiyasi',
        content: `
# 4-Mashg‘ulot. Helix pomatia (Tok shilliqurti)

**Mavzu:** Quruqlik mollyuskalarining tashqi va ichki tuzilishi *Helix pomatia* misolida.

*Helix pomatia* - o'pka bilan nafas oluvchi (Pulmonata) yirik quruqlik mollyuskasi.

## Tashqi tuzilishi
*   **Bosh:** Ikkita juft paypaslagichga ega (yuqoridagi uzunlarida ko'zlar joylashgan).
*   **Oyoq:** Yirik va mushakdor, sirpanib harakatlanishga moslashgan.
*   **Chig'anoq:** Spiral shaklida o'ralgan, tanani himoya qiladi.

## Ichki tuzilishi
Yorish (disseksiya) orqali quyidagi organlar o'rganiladi:
1.  **Ovqat hazm qilish:** Radula (qirg'ich til), qizilo'ngach, jig'ildon, oshqozon va gepatopankreas (jigar).
2.  **Nafas olish:** Mantiya bo'shlig'i o'pka vazifasini bajaradi. Pnevmostom (nafas teshigi) orqali havo kiradi.
3.  **Jinsiy sistema:** Murakkab germafrodit sistema. Oqsil bezlari, spermateka va sevgi o'qi xaltachasi mavjud.

**Vazifa:** *Helix pomatia* ni jonli holda kuzatish va anatomik preparat tayyorlash.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1liTed8OAf0f18ptJbx0aBAdiwVkbrxwV/preview'
      }
    ]
  },
  {
    id: 'm5',
    title: '5-MASHG‘ULOT. COCHIICOPA NITENS, SPHYRADIUM DOLIOLUM, PUPILLA MUSCORUM TURLARINING CHIG‘ANOQ TUZILISHI',
    description: 'Kichik o‘lchamli quruqlik mollyuskalari (Cochlicopa, Sphyradium, Pupilla) chig‘anoqlarining qiyosiy tahlili.',
    icon: 'Shell',
    lessons: [
      {
        id: 'm5-l1',
        title: 'Mikromollyuskalar chig‘anoq tuzilishi',
        content: `
# 5-Mashg‘ulot. Kichik quruqlik mollyuskalari

Ushbu mashg'ulotda O'zbekistonda keng tarqalgan kichik o'lchamli turlarning chig'anoq tuzilishi o'rganiladi.

## 1. Cochlicopa nitens
*   Chig'anog'i silliq, yaltiroq, shaffof-shoxsimon.
*   Shakli cho'ziq-ovalsimon, chig'anoq og'zi tishsiz.

## 2. Sphyradium doliolum
*   Chig'anog'i silindrsimon, "bochka" shaklida.
*   O'ramlari qavariq, choklari chuqur.
*   Chig'anoq yuzasi nozik qovurg'ali.

## 3. Pupilla muscorum
*   Kichik (3-4 mm), silindrsimon chig'anoq.
*   Rangi qizg'ish-jigarrang.
*   Og'zida odatda oq rangli tishchalar (tishlar) bo'ladi.

**Topshiriq:** Mikroskop ostida uchala tur chig'anog'ini solishtirish va rasmlarini chizish. Ularning o'lchamlarini o'lchash (balandlik va kenglik).
        `,
        pdfUrl: 'https://drive.google.com/file/d/1z3wH0bmDcuCjy_--nwGhyxbGcCBNdzd0/preview'
      }
    ]
  },
  {
    id: 'm6',
    title: '6-MASHG‘ULOT. PSEUDONAPAEUS ALBIPLICATUS TURINING KONXOLOGIK BELGILARINING POPULYATSIYALARDA O‘ZGARUVCHANLIGI',
    description: 'Pseudonapaeus albiplicatus turida konxologik (chig‘anoq) belgilarning o‘zgaruvchanligini o‘rganish.',
    icon: 'Brain',
    lessons: [
      {
        id: 'm6-l1',
        title: 'Populyatsiyada konxologik o‘zgaruvchanlik',
        content: `
# 6-Mashg‘ulot. Konxologik o‘zgaruvchanlik (*P. albiplicatus*)

**Mavzu:** *Pseudonapaeus albiplicatus* turining turli populyatsiyalarida chig'anoq belgilarining variatsiyasi.

Mollyuskalar tashqi muhit (namlik, harorat, tuproq tarkibi) ta'sirida o'zgaruvchanlik namoyon qiladi.

## O'rganiladigan belgilar:
1.  **Chig'anoq balandligi (H):** Apeksdan asosigacha bo'lgan masofa.
2.  **Chig'anoq kengligi (D):** Eng keng qismi.
3.  **O'ramlar soni:** O'sish davomida hosil bo'lgan to'liq aylanalar.
4.  **Og'iz (Apertura) shakli va tishlari:** Tishlarning soni va joylashuvi.

**Amaliy ish:**
*   Turli joylardan yig'ilgan *P. albiplicatus* namunalarini o'lchash.
*   Variatsion qator tuzish va o'rtacha qiymatni hisoblash.
*   Morfometrik jadvallar tuzish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1Qj6PZjl7o51IJzxayKZbCm0MKHg2sfeN/preview'
      }
    ]
  },
  {
    id: 'm7',
    title: '7-MASHG‘ULOT. PSEUDONAPAEUS RETRODENS TURINING CHIG‘ANOQ VA REPRODUKTIV ORGANI TUZILISHI',
    description: 'Pseudonapaeus retrodens turining anatomik va morfologik xususiyatlari.',
    icon: 'BookOpen',
    lessons: [
      {
        id: 'm7-l1',
        title: 'Pseudonapaeus retrodens anatomiyasi',
        content: `
# 7-Mashg‘ulot. *Pseudonapaeus retrodens*

**Mavzu:** *Pseudonapaeus retrodens* turining chig‘anoq va reproduktiv organi tuzilishi.

## Chig'anoq tuzilishi
*   Chig'anog'i mustahkam, devorlari qalin.
*   Og'iz qismida kuchli rivojlangan tishlar majmuasi mavjud.
*   "Retrodens" nomi uning og'iz qismidagi o'ziga xos tish joylashuviga ishora qiladi.

## Reproduktiv organ tuzilishi (Anatomiya)
Turlarni aniqlashda reproduktiv organlarning ichki tuzilishi hal qiluvchi ahamiyatga ega.
*   **Penis:** Ichki tuzilishi va papilla shakli o'rganiladi.
*   **Epifallus va Flagellum:** Uzunligi va nisbati o'lchanadi.
*   **Spermateka kanali:** Uzunligi va divertikulning mavjudligi.

**Vazifa:** *P. retrodens* ni yorish, jinsiy sistemasini ajratib olish va mikroskop ostida o'rganib, uning sxemasini chizish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1BTnvmzng6gJaJmBhrpRVRmUrieOMLgkX/preview'
      }
    ]
  },
  {
    id: 'm8',
    title: '8-MASHG‘ULOT. XEROPICTA CANDACHARICA TURINING KONXOLOGIK BELGILARINING O‘ZGARUVCHANLIGI VA REPRODUKTIV ORGANI TUZILISHI',
    description: 'Xeropicta candaharica turining chig‘anoq polimorfizmi va anatomiyasi.',
    icon: 'Shell',
    lessons: [
      {
        id: 'm8-l1',
        title: 'Xeropicta candaharica tadqiqoti',
        content: `
# 8-Mashg‘ulot. *Xeropicta candaharica*

**Mavzu:** *Xeropicta candaharica* turining konxologik belgilarining o‘zgaruvchanligi va reproduktiv organi tuzilishi.

Bu tur O'rta Osiyoda juda keng tarqalgan kserofil (quruqlikni sevuvchi) mollyuska hisoblanadi.

## Konxologik o'zgaruvchanlik (Polimorfizm)
*X. candaharica* chig'anoqlari rangi va tasmasi bo'yicha kuchli o'zgaruvchanlikka ega.
*   Chig'anoq yassilangan, kindigi keng ochiq.
*   Rangi oqish yoki sarg'ish, ko'pincha to'q rangli tasmalar bilan qoplangan.

## Reproduktiv organ tuzilishi
*   Jinsiy apparatida **sevgi o'qlari xaltasi** (stylophore) va **shilliq bezlari** (glandulae mucosae) mavjudligi bilan ajralib turadi.
*   Ushbu organlar soni va tuzilishi sistematik ahamiyatga ega.

**Vazifa:** Har xil rangdagi chig'anoqlarni guruhlarga ajratish va chastotasini hisoblash.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1eAEwDYW_v9R06dtM414WnGC1E_sxQLyN/preview'
      }
    ]
  },
  {
    id: 'm9',
    title: '9-MASHG‘ULOT. LEUCOZONELLA RUFISPIRA TURINING KONXOLOGIK BELGILARINING GEOGRAFIK O‘ZGARUVCHANLIGI',
    description: 'Tog‘li hududlarda tarqalgan Leucozonella rufispira turining geografik variatsiyasi.',
    icon: 'Shell',
    lessons: [
      {
        id: 'm9-l1',
        title: 'Leucozonella rufispira geografik o‘zgaruvchanligi',
        content: `
# 9-Mashg‘ulot. *Leucozonella rufispira*

**Mavzu:** *Leucozonella rufispira* turining konxologik belgilarining geografik o‘zgaruvchanligi.

Bu tur asosan tog'li hududlarda uchraydi.

## Geografik o'zgaruvchanlik (Klinal variatsiya)
Dengiz sathidan balandlik o'zgargan sari mollyuska chig'anog'ida quyidagi o'zgarishlar kuzatiladi:
1.  **O'lcham:** Balandlik oshgani sayin chig'anoq o'lchami kichrayishi yoki kattalashishi mumkin.
2.  **Rang:** Yuqori tog' mintaqalarida ultrabinafsha nurlardan himoyalanish uchun pigmentatsiya to'qroq bo'lishi mumkin.
3.  **Devor qalinligi:** Iqlim sharoitiga qarab o'zgaradi.

**Amaliy ish:** Turli balandliklardan (masalan, 1000m, 1500m, 2000m) yig'ilgan namunalar solishtiriladi.
        `,
        pdfUrl: 'https://drive.google.com/file/d/12wuZGXnSfGTVVHjSiYKpMCROjFKoZ9Z5/preview'
      }
    ]
  },
  {
    id: 'm10',
    title: '10-MASHG‘ULOT. FRUTICICOLA AVLODI VAKILLARINING KONXOLOGIK VA REPRODUKTIV ORGANI TUZILISHI',
    description: 'Fruticicola perlucens va F. almaatini turlarining qiyosiy anatomiyasi.',
    icon: 'Snail',
    lessons: [
      {
        id: 'm10-l1',
        title: 'Fruticicola avlodi tahlili',
        content: `
# 10-Mashg‘ulot. *Fruticicola* avlodi

**Mavzu:** *Fruticicola avlodi* vakillarining konxologik va reproduktiv organi tuzilishi *Fruticicola perlucens* va *F. almaatini* misolida.

## Turlarni farqlash
Ushbu ikki tur tashqi ko'rinishidan o'xshash bo'lsa-da, anatomik jihatdan farq qiladi.

### *Fruticicola perlucens*
*   Chig'anog'i shaffofroq, sarg'ish-shoxsimon.
*   Anatomiya: Flagellum nisbatan qisqa.

### *Fruticicola almaatini*
*   Chig'anog'i biroz kattaroq va to'qroq bo'lishi mumkin.
*   Anatomiya: Flagellum va epifallus uzunligi bilan farq qiladi.

**Vazifa:** Ikki turning reproduktiv organlarini (ayniqsa penis va flagellum qismlarini) mikroskopda solishtirish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1UNUIQctO-XfpQx7V29FH5MBuxNfBhhgN/preview'
      }
    ]
  },
  {
    id: 'm11',
    title: '11-MASHG‘ULOT. SHILLIQQURTLARNING TASHQI VA ICHKI TUZILISHI DEROCERAS RETICULATUM MISOLIDA',
    description: 'Deroceras reticulatum (To‘rsimon shilliqqurt) anatomiyasi.',
    icon: 'Snail',
    lessons: [
      {
        id: 'm11-l1',
        title: 'Deroceras reticulatum tuzilishi',
        content: `
# 11-Mashg‘ulot. Shilliqqurtlar (*Deroceras reticulatum*)

**Mavzu:** Shilliqqurtlarning tashqi va ichki tuzilishi *Deroceras reticulatum* misolida.

Shilliqqurtlar (Slugs) – chig'anog'i reduksiyaga uchragan (yo'qolib ketgan yoki kichik plastinka shaklida qolgan) mollyuskalar.

## Tashqi tuzilishi
*   **Mantiya:** Orqa tomonning old qismida joylashgan qalqonsimon teri.
*   **Pnevmostom:** Mantiya o'ng tomonida joylashgan nafas teshigi.
*   **Kil:** Dum qismidagi o'tkir qirra.

## Ichki tuzilishi
*   **Rudimentar chig'anoq:** Mantiya ostida ohak plastinka shaklida saqlanib qolgan.
*   **Hazm qilish sistemasi:** Ichaklar halqa hosil qilib joylashgan.
*   **Jinsiy sistema:** Penis tuzilishi turni aniqlashda muhim (masalan, *D. reticulatum* da penisda qo'shimcha o'simtalar bo'ladi).

**Vazifa:** Namuna ustida disseksiya o'tkazish va rudimentar chig'anoqni topish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1nJJrkp9b4C8_ux8bS726R7UKqCfNVceq/preview'
      }
    ]
  },
  {
    id: 'm12',
    title: '12-MASHG‘ULOT. CANDAHARIA LEVANDERIA TURININING TASHQI VA ICHKI TUZILISH HAMDA MORFOLOGIK BELGILARINING BIOTOP VA POPULYATSIYALARDA O‘ZGARUVCHANLIGI',
    description: 'Candaharia levanderia shilliqqurtining ekologik moslashuvi va morfologiyasi.',
    icon: 'Snail',
    lessons: [
      {
        id: 'm12-l1',
        title: 'Candaharia levanderia variatsiyasi',
        content: `
# 12-Mashg‘ulot. *Candaharia levanderia*

**Mavzu:** *Candaharia levanderia* turinining tashqi va ichki tuzilish hamda morfologik belgilarining biotop va populyatsiyalarda o‘zgaruvchanligi.

Bu yirik shilliqqurt turi bo'lib, turli yashash muhitlarida (biotoplarda) o'zgaruvchanlik namoyon qiladi.

## O'zgaruvchanlik belgilari
1.  **Tana rangi:** Nam va soyali joylarda to'qroq, quruqroq joylarda ochroq bo'lishi mumkin.
2.  **Tana o'lchami:** Oziqa bazasi yaxshi joylarda yirikroq bo'ladi.
3.  **Mantiya rasmi:** Dog'lar va chiziqlar shakli o'zgarishi mumkin.

**Tadqiqot usuli:** Turli biotoplardan yig'ilgan shilliqqurtlarning tana uzunligi va mantiya o'lchamlarini o'lchash.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1ohN_I3fleUhzX3J40V10b_gDjSPaL8v2/preview'
      }
    ]
  },
  {
    id: 'm13',
    title: '13-MASHG‘ULOT. CANDAHARIA RUTELLUM, LEHMANNIA VALENTIANA TURLARINING BIOLOGIYASI VA HAYOT SIKLI',
    description: 'Shilliqqurtlarning ko‘payishi, rivojlanishi va hayot davomiyligi.',
    icon: 'BookOpen',
    lessons: [
      {
        id: 'm13-l1',
        title: 'Shilliqqurtlar biologiyasi va hayot sikli',
        content: `
# 13-Mashg‘ulot. Biologiya va Hayot sikli

**Mavzu:** *Candaharia rutellum* va *Lehmannia valentiana* turlarining biologiyasi va hayot sikli.

## Hayot sikli bosqichlari
1.  **Tuxum qo'yish:** Shilliqqurtlar nam tuproq ostiga to'da-to'da qilib shaffof tuxum qo'yadi.
2.  **Yuveil (Yosh) davr:** Tuxumdan chiqqan yosh mollyuskalar tez o'sadi.
3.  **Voyaga yetish:** Jinsiy yetilish davri.
4.  **Ko'payish va o'lim:** Ko'p turlar tuxum qo'ygandan so'ng nobud bo'ladi (monotsiklik), ba'zilari bir necha yil yashaydi.

## Fenologiya
*   *C. rutellum:* Bahor va kuzda faol.
*   *L. valentiana:* Issiqxonalarda yil boyi faol bo'lishi mumkin (sinantrop tur).

**Vazifa:** Laboratoriya sharoitida shilliqqurtlarning tuxum qo'yishini kuzatish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/19vv87JR6ajx0jVhZ8wSIUAvazIQg3afB/preview'
      }
    ]
  },
  {
    id: 'm14',
    title: '14-MASHG‘ULOT. SHILLIQURTLARNING XO‘JALIK AHAMIYATI',
    description: 'Shilliqqurtlarning qishloq xo‘jaligiga zarari va ularga qarshi kurash choralari.',
    icon: 'Brain',
    lessons: [
      {
        id: 'm14-l1',
        title: 'Shilliqqurtlarning xo‘jalik ahamiyati',
        content: `
# 14-Mashg‘ulot. Xo‘jalik ahamiyati

**Mavzu:** Shilliqqurtlarning xo‘jalik ahamiyati va zararkunandalarga qarshi kurash.

## Zarari
Shilliqqurtlar qishloq xo'jaligi ekinlariga jiddiy zarar yetkazadi:
*   **Kuzgi bug'doy:** Murg'ak nishlarini yeb qo'yadi.
*   **Sabzavotlar:** Karam, salat bargi, qulupnay mevasini zararlaydi.
*   **Kasallik tashuvchi:** O'simlik kasalliklari va gelmintlarni (parazit chuvalchanglar) tarqatadi.

## Foydasi
*   Tabiatda "sanitar" vazifasini bajaradi (chiriyotgan organik qoldiqlar bilan oziqlanadi).
*   Tuproq hosil bo'lishida ihtirok etadi.

## Qarshi kurash choralari
1.  **Agrotexnik:** Yovvoyi o'tlarni yo'qotish, yerni haydash.
2.  **Kimyoviy:** Metalldegid asosli preparatlar.
3.  **Biologik:** Tabiiy kushandalar (qurbaqa, tipratikan, qushlar) dan foydalanish.
        `,
        pdfUrl: 'https://drive.google.com/file/d/16LBGRESh2_kOvQVyee_XSCc4vOMVC9Qf/preview'
      }
    ]
  },
  {
    id: 'm15',
    title: '15-MASHG‘ULOT. MOLLYUSKALARINI YIG‘ISH VA ULAR KOLLEKSIYASINI TAYYORLASH',
    description: 'Dala tadqiqotlari, yig‘ish metodikasi va kolleksiya fondini tashkil etish.',
    icon: 'Shell',
    lessons: [
      {
        id: 'm15-l1',
        title: 'Kolleksiya tayyorlash metodikasi',
        content: `
# 15-Mashg‘ulot. Kolleksiya tayyorlash

**Mavzu:** Mollyuskalarni yig‘ish va ular kolleksiyasini tayyorlash.

## Yig'ish usullari
1.  **Qo'lda terish:** Yirik turlar (Helix, Candaharia) uchun.
2.  **Elaklash:** Tuproq va xazonlarni elakdan o'tkazib, mayda turlar yig'iladi.
3.  **Kosilka (Entomologik to'r):** O'tlar orasidagi turlarni yig'ish uchun.

## Fiksatsiya (Konservatsiya)
*   **Quruq kolleksiya:** Chig'anoqlar ichki organlardan tozalanib, quritiladi.
*   **Hõl kolleksiya:** Shilliqqurtlar va anatomik tadqiqotlar uchun namunalar 70-75% li spirtda saqlanadi.

## Etiketkalash
Har bir namuna uchun pasport (etiketka) yozilishi shart:
*   Yig'ilgan joyi (Viloyat, tuman, koordinatalar).
*   Biotop (Tog', adir, daryo bo'yi).
*   Sana.
*   Yig'uvchi ismi-sharifi.

**Vazifa:** O'z qo'lingiz bilan kichik kolleksiya tayyorlang va uni to'g'ri rasmiylashtiring.
        `,
        pdfUrl: 'https://drive.google.com/file/d/1oIEPPqdCIaibbVWkvX_VDjrXT79hm-fa/preview'
      }
    ]
  }
];

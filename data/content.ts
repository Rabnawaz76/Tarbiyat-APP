import { ContentItem, Category, Section, UiText, Language } from '../types';

// Helper to create optimized SVG Data URIs - Keeping for backward compatibility if needed, but unused for main items now.
const svg = (content: string) => `data:image/svg+xml;utf8,${encodeURIComponent(content)}`;

// Emojis and URLs
const IMAGES = {
  // Alphabets A-Z Emojis
  apple: '🍎',
  ball: '⚽',
  cat: '🐱',
  dog: '🐶',
  elephant: '🐘',
  fish: '🐟',
  goat: '🐐',
  hen: '🐔',
  icecream: '🍦',
  jug: '🥛',
  kite: '🪁',
  lion: '🦁',
  monkey: '🐒',
  nest: '🪺',
  orange: '🍊',
  parrot: '🦜',
  queen: '👸',
  rabbit: '🐇',
  sun: '☀️',
  tiger: '🐅',
  umbrella: '☂️',
  van: '🚐',
  watch: '⌚',
  xylophone: '🎹', // Visual proxy as Xylophone emoji not standard everywhere, or use 🎼
  yak: '🐂',
  zebra: '🦓',

  // Numbers/Shapes
  one: '1️⃣',
  two: '2️⃣',
  red: '🔴',
  circle: '🔵',
  star: '⭐',

  // Islamic
  kalima: '☝️',
  dua: '🤲',
  hands: '👐',
  mosque: '🕌',

  // Section Thumbnails (Keep as Images)
  sec_basic: 'https://i.pinimg.com/736x/73/c4/64/73c46474a875a0332d0f331490418dcd.jpg',
  sec_islam: 'https://i.pinimg.com/736x/cf/b2/e2/cfb2e2e66c60fabba8aa89f47cea3a59.jpg', 
  sec_manners: 'https://i.pinimg.com/736x/75/01/64/750164e228e01ad74fb98c50eef9159a.jpg',
  sec_fun: 'https://i.pinimg.com/736x/37/e9/50/37e9509ae76ce2c973ceb049acb124a6.jpg',
  sec_social: 'https://i.pinimg.com/736x/2f/88/0f/2f880f282022b8074404958d82e04f2f.jpg',
  sec_world: 'https://i.pinimg.com/736x/d6/3a/c1/d63ac198352b39e30dd3209ba7695f74.jpg',
};

export const UI_TEXT: Record<Language, UiText> = {
  en: {
    home: "Home", learn: "Learn", play: "Play", listen: "Listen", favorites: "Favorites", settings: "Settings",
    next: "Next", prev: "Prev", back: "Back", practice: "Practice", parent_mode: "Parent Mode",
    welcome: "HELLO", section1: "Basic Education", section2: "Islamic Education",
    section3: "Manners & Habits", section4: "Fun & Creative", section5: "Emotional & Social", section6: "World Around Us",
    loading: "Loading...", play_game: "Let's Play!", correct: "Correct!", try_again: "Try Again", match_obj: "Tap the",
    voice_speed: "Voice Speed", reset_progress: "Reset Progress", search: "Search", select_type: "Select Education Type",
    kids_mode: "Kids Mode", mins: "Mins"
  },
  hi: {
    home: "होम", learn: "सीखें", play: "खेलें", listen: " सुनें", favorites: "पसंदीदा", settings: "सेटिंग्स",
    next: "अगला", prev: "पीछे", back: "वापस", practice: "अभ्यास", parent_mode: "माता-पिता मोड",
    welcome: "नमस्ते", section1: "बुनियादी शिक्षा", section2: "इस्लामिक शिक्षा",
    section3: "शिष्टाचार और आदतें", section4: "मज़ा और रचनात्मक", section5: "भावनात्मक और सामाजिक", section6: "हमारे चारों ओर की दुनिया",
    loading: "लोड हो रहा है...", play_game: "चलो खेलें!", correct: "सही!", try_again: "पुनः प्रयास करें", match_obj: "इसे चुनें",
    voice_speed: "आवाज़ की गति", reset_progress: "प्रगति रीसेट करें", search: "खोज", select_type: "शिक्षा प्रकार चुनें",
    kids_mode: "किड्स मोड", mins: "मिनट"
  },
  ur: {
    home: "گھر", learn: "سیکھیں", play: "کھیلیں", listen: "سنیں", favorites: "پسندیدہ", settings: "ترتیبات",
    next: "اگلا", prev: "پچھلا", back: "واپس", practice: "مشق", parent_mode: "والدین موڈ",
    welcome: "خوش آمدید", section1: "بنیادی تعلیم", section2: "اسلامی تعلیم",
    section3: "آداب اور عادات", section4: "تفریح اور تخلیقی", section5: "جذباتی اور سماجی", section6: "ہمارے ارد گرد کی دنیا",
    loading: "لوڈ ہو رہا ہے...", play_game: "آؤ کھیلیں!", correct: "درست!", try_again: "دوبارہ کوشش کریں", match_obj: "منتخب کریں",
    voice_speed: "آواز کی رفتار", reset_progress: "پروگریس ری سیٹ", search: "تلاش", select_type: "تعلیم کی قسم منتخب کریں",
    kids_mode: "کڈز موڈ", mins: "منٹ"
  }
};

export const SECTIONS: Section[] = [
  { id: 'section1', title: { en: 'Basic Education', hi: 'बुनियादी शिक्षा', ur: 'بنیادی تعلیم' }, subtitle: 'Section 1', image: IMAGES.sec_basic },
  { id: 'section2', title: { en: 'Islamic Education', hi: 'इस्लामिक शिक्षा', ur: 'اسلامی تعلیم' }, subtitle: 'Section 2', image: IMAGES.sec_islam },
  { id: 'section3', title: { en: 'Manners & Habits', hi: 'शिष्टाचार', ur: 'آداب' }, subtitle: 'Section 3', image: IMAGES.sec_manners },
  { id: 'section4', title: { en: 'Fun &\nCreative', hi: 'मज़ा', ur: 'تفریح' }, subtitle: 'Section 4', image: IMAGES.sec_fun },
  { id: 'section5', title: { en: 'Emotional & Social', hi: 'भावनात्मक', ur: 'جذباتی' }, subtitle: 'Section 5', image: IMAGES.sec_social },
  { id: 'section6', title: { en: 'World Around Us', hi: 'दुनिया', ur: 'دنیا' }, subtitle: 'Section 6', image: IMAGES.sec_world },
];

export const CATEGORIES: Category[] = [
  // Section 1 - Basic Education
  { id: 'alphabets', sectionId: 'section1', title: { en: 'English Alphabets', hi: 'अंग्रेजी वर्णमाला', ur: 'انگریزی حروف' }, icon: '🅰️', bgGradient: 'from-blue-200 to-blue-100' },
  { id: 'varnmala', sectionId: 'section1', title: { en: 'Hindi Varnmala', hi: 'हिंदी वर्णमाला', ur: 'ہندی حروف' }, icon: 'अ', bgGradient: 'from-orange-200 to-orange-100' },
  { id: 'numbers', sectionId: 'section1', title: { en: 'Counting', hi: 'गिनती', ur: 'گنتی' }, icon: '1️⃣', bgGradient: 'from-green-200 to-green-100' },
  { id: 'colors', sectionId: 'section1', title: { en: 'Colors', hi: 'रंग', ur: 'رنگ' }, icon: '🎨', bgGradient: 'from-pink-200 to-pink-100' },
  { id: 'shapes', sectionId: 'section1', title: { en: 'Shapes', hi: 'आकृतियां', ur: 'شکلیں' }, icon: '🔶', bgGradient: 'from-yellow-200 to-yellow-100' },
  { id: 'animals', sectionId: 'section1', title: { en: 'Animals', hi: 'जानवर', ur: 'جانور' }, icon: '🦁', bgGradient: 'from-orange-200 to-orange-100' },
  { id: 'birds', sectionId: 'section1', title: { en: 'Birds', hi: 'पक्षी', ur: 'پرندے' }, icon: '🦜', bgGradient: 'from-teal-200 to-teal-100' },
  { id: 'fruits', sectionId: 'section1', title: { en: 'Fruits', hi: 'फल', ur: 'پھل' }, icon: '🍎', bgGradient: 'from-red-200 to-red-100' },
  { id: 'vegetables', sectionId: 'section1', title: { en: 'Vegetables', hi: 'सब्जियां', ur: 'سبزیاں' }, icon: '🥕', bgGradient: 'from-green-200 to-emerald-100' },
  { id: 'body', sectionId: 'section1', title: { en: 'Body Parts', hi: 'शरीर के अंग', ur: 'جسم के اعضاء' }, icon: '👂', bgGradient: 'from-amber-200 to-amber-100' },
  { id: 'family', sectionId: 'section1', title: { en: 'Family Members', hi: 'परिवार', ur: 'خاندان' }, icon: '👨‍👩‍👧', bgGradient: 'from-purple-200 to-purple-100' },
  { id: 'home_obj', sectionId: 'section1', title: { en: 'Home Objects', hi: 'घर की वस्तुएं', ur: 'گھریلو اشیاء' }, icon: '🛋️', bgGradient: 'from-blue-200 to-indigo-100' },
  { id: 'vehicles', sectionId: 'section1', title: { en: 'Vehicles', hi: 'वाहन', ur: 'گاڑیاں' }, icon: '🚗', bgGradient: 'from-red-200 to-orange-100' },
  { id: 'days', sectionId: 'section1', title: { en: 'Days', hi: 'दिन', ur: 'دن' }, icon: '📅', bgGradient: 'from-cyan-200 to-cyan-100' },
  { id: 'months', sectionId: 'section1', title: { en: 'Months', hi: 'महीने', ur: 'مہینے' }, icon: '📆', bgGradient: 'from-sky-200 to-sky-100' },
  { id: 'seasons', sectionId: 'section1', title: { en: 'Seasons', hi: 'मौसम', ur: 'موسم' }, icon: '🍂', bgGradient: 'from-orange-200 to-yellow-100' },
  { id: 'weather', sectionId: 'section1', title: { en: 'Weather', hi: 'जलवायु', ur: 'موسم' }, icon: '☁️', bgGradient: 'from-gray-200 to-gray-100' },
  { id: 'actions', sectionId: 'section1', title: { en: 'Basic Actions', hi: 'क्रिया', ur: 'افعال' }, icon: '🏃', bgGradient: 'from-lime-200 to-lime-100' },
  { id: 'opposites', sectionId: 'section1', title: { en: 'Basic Opposites', hi: 'विलोम', ur: 'متضاد' }, icon: '↔️', bgGradient: 'from-violet-200 to-violet-100' },
  { id: 'technology', sectionId: 'section1', title: { en: 'Technology', hi: 'तकनीक', ur: 'ٹیکنالوجی' }, icon: '💻', bgGradient: 'from-slate-200 to-slate-100' },
  { id: 'places', sectionId: 'section1', title: { en: 'Place around us', hi: 'आसपास की जगहें', ur: 'ہمارے ارد گرد جگہیں' }, icon: '🏫', bgGradient: 'from-rose-200 to-rose-100' },
  { id: 'nature', sectionId: 'section1', title: { en: 'Nature', hi: 'प्रकृति', ur: 'قدرت' }, icon: '🌳', bgGradient: 'from-emerald-200 to-green-100' },

  // Section 2 - Islamic Education
  { id: 'beliefs', sectionId: 'section2', title: { en: 'Beliefs', hi: 'विश्वास', ur: 'عقائد' }, icon: '🕌', bgGradient: 'from-emerald-200 to-emerald-100' },
  { id: 'duas', sectionId: 'section2', title: { en: 'Daily Duas', hi: 'दैनिक दुआ', ur: 'روزمرہ دعائیں' }, icon: '🤲', bgGradient: 'from-teal-200 to-teal-100' },
  { id: 'prophet_stories', sectionId: 'section2', title: { en: 'Stories', hi: 'कहानियां', ur: 'قصے' }, icon: '📖', bgGradient: 'from-indigo-200 to-indigo-100' },
];

export const CONTENT_DATA: ContentItem[] = [
  // SECTION 1: English Alphabets (Complete A-Z)
  {"id":"alph_a","category":"alphabets","index":1,"image":IMAGES.apple,"en":{"word":"Apple","sentence":"A for Apple","tts":"A for Apple","alternatives":["Ant", "Arm", "Artificial Intelligence"]},"hi":{"word":"सेब","tts":"सेब","transliteration":"seb"},"ur":{"word":"سیب","tts":"سیب","transliteration":"saib"}},
  {"id":"alph_b","category":"alphabets","index":2,"image":IMAGES.ball,"en":{"word":"Ball","sentence":"B for Ball","tts":"B for Ball","alternatives":["Butterfly", "Battery"]},"hi":{"word":"गेंद","tts":"गेंद","transliteration":"gend"},"ur":{"word":"گیند","tts":"گیند","transliteration":"gaind"}},
  {"id":"alph_c","category":"alphabets","index":3,"image":IMAGES.cat,"en":{"word":"Cat","sentence":"C for Cat","tts":"C for Cat","alternatives":["Car", "Code"]},"hi":{"word":"बिल्ली","tts":"बिल्ली","transliteration":"billi"},"ur":{"word":"بلی","tts":"بلی","transliteration":"billi"}},
  {"id":"alph_d","category":"alphabets","index":4,"image":IMAGES.dog,"en":{"word":"Dog","sentence":"D for Dog","tts":"D for Dog","alternatives":["Doll", "Drone"]},"hi":{"word":"कुत्ता","tts":"कुत्ता","transliteration":"kutta"},"ur":{"word":"کتا","tts":"کتا","transliteration":"kutta"}},
  {"id":"alph_e","category":"alphabets","index":5,"image":IMAGES.elephant,"en":{"word":"Elephant","sentence":"E for Elephant","tts":"E for Elephant","alternatives":["Egg", "Email"]},"hi":{"word":"हाथी","tts":"हाथी","transliteration":"haathi"},"ur":{"word":"ہاتھی","tts":"ہاتھی","transliteration":"haathi"}},
  {"id":"alph_f","category":"alphabets","index":6,"image":IMAGES.fish,"en":{"word":"Fish","sentence":"F for Fish","tts":"F for Fish","alternatives":["Fan", "Fireworks"]},"hi":{"word":"मछली","tts":"मछली","transliteration":"machli"},"ur":{"word":"مچھلی","tts":"مچھلی","transliteration":"machli"}},
  {"id":"alph_g","category":"alphabets","index":7,"image":IMAGES.goat,"en":{"word":"Goat","sentence":"G for Goat","tts":"G for Goat","alternatives":["Grapes", "Galaxy"]},"hi":{"word":"बकरी","tts":"बकरी","transliteration":"bakri"},"ur":{"word":"بکری","tts":"بکری","transliteration":"bakri"}},
  {"id":"alph_h","category":"alphabets","index":8,"image":IMAGES.hen,"en":{"word":"Hen","sentence":"H for Hen","tts":"H for Hen","alternatives":["House", "Helicopter"]},"hi":{"word":"मुर्गी","tts":"मुर्गी","transliteration":"murgi"},"ur":{"word":"مرغی","tts":"مرغی","transliteration":"murgi"}},
  {"id":"alph_i","category":"alphabets","index":9,"image":IMAGES.icecream,"en":{"word":"Ice-cream","sentence":"I for Ice-cream","tts":"I for Ice-cream","alternatives":["Insect", "Internet"]},"hi":{"word":"आइसक्रीम","tts":"आइसक्रीम","transliteration":"ice-cream"},"ur":{"word":"آئس کریم","tts":"آئس کریم","transliteration":"ice-cream"}},
  {"id":"alph_j","category":"alphabets","index":10,"image":IMAGES.jug,"en":{"word":"Jug","sentence":"J for Jug","tts":"J for Jug","alternatives":["Juice", "Jet"]},"hi":{"word":"जग","tts":"जग","transliteration":"jug"},"ur":{"word":"جگ","tts":"جگ","transliteration":"jug"}},
  {"id":"alph_k","category":"alphabets","index":11,"image":IMAGES.kite,"en":{"word":"Kite","sentence":"K for Kite","tts":"K for Kite","alternatives":["Key", "Keyboard"]},"hi":{"word":"पतंग","tts":"पतंग","transliteration":"patang"},"ur":{"word":"پتنگ","tts":"پتنگ","transliteration":"patang"}},
  {"id":"alph_l","category":"alphabets","index":12,"image":IMAGES.lion,"en":{"word":"Lion","sentence":"L for Lion","tts":"L for Lion","alternatives":["Leaf", "Laptop"]},"hi":{"word":"शेर","tts":"शेर","transliteration":"sher"},"ur":{"word":"شیر","tts":"شیر","transliteration":"sher"}},
  {"id":"alph_m","category":"alphabets","index":13,"image":IMAGES.monkey,"en":{"word":"Monkey","sentence":"M for Monkey","tts":"M for Monkey","alternatives":["Mango", "Mobile"]},"hi":{"word":"बंदर","tts":"बंदर","transliteration":"bandar"},"ur":{"word":"بندر","tts":"بندر","transliteration":"bandar"}},
  {"id":"alph_n","category":"alphabets","index":14,"image":IMAGES.nest,"en":{"word":"Nest","sentence":"N for Nest","tts":"N for Nest","alternatives":["Nose", "Network"]},"hi":{"word":"घोंसला","tts":"घोंसला","transliteration":"ghosla"},"ur":{"word":"گھونسلا","tts":"گھونسلا","transliteration":"ghonsla"}},
  {"id":"alph_o","category":"alphabets","index":15,"image":IMAGES.orange,"en":{"word":"Orange","sentence":"O for Orange","tts":"O for Orange","alternatives":["Owl", "Online"]},"hi":{"word":"संतरा","tts":"संतरा","transliteration":"santra"},"ur":{"word":"مالٹا","tts":"مالٹا","transliteration":"malta"}},
  {"id":"alph_p","category":"alphabets","index":16,"image":IMAGES.parrot,"en":{"word":"Parrot","sentence":"P for Parrot","tts":"P for Parrot","alternatives":["Pen", "Phone"]},"hi":{"word":"तोता","tts":"तोता","transliteration":"tota"},"ur":{"word":"طوطا","tts":"طوطا","transliteration":"tota"}},
  {"id":"alph_q","category":"alphabets","index":17,"image":IMAGES.queen,"en":{"word":"Queen","sentence":"Q for Queen","tts":"Q for Queen","alternatives":["Quail", "QR Code"]},"hi":{"word":"रानी","tts":"रानी","transliteration":"rani"},"ur":{"word":"ملکہ","tts":"ملکہ","transliteration":"malika"}},
  {"id":"alph_r","category":"alphabets","index":18,"image":IMAGES.rabbit,"en":{"word":"Rabbit","sentence":"R for Rabbit","tts":"R for Rabbit","alternatives":["Rose", "Robot"]},"hi":{"word":"खरगोश","tts":"खरगोश","transliteration":"khargosh"},"ur":{"word":"خرگوش","tts":"خرگوش","transliteration":"khargosh"}},
  {"id":"alph_s","category":"alphabets","index":19,"image":IMAGES.sun,"en":{"word":"Sun","sentence":"S for Sun","tts":"S for Sun","alternatives":["Star", "Satellite"]},"hi":{"word":"सूरज","tts":"सूरज","transliteration":"suraj"},"ur":{"word":"سورج","tts":"سورج","transliteration":"suraj"}},
  {"id":"alph_t","category":"alphabets","index":20,"image":IMAGES.tiger,"en":{"word":"Tiger","sentence":"T for Tiger","tts":"T for Tiger","alternatives":["Tree", "Tablet"]},"hi":{"word":"बाघ","tts":"बाघ","transliteration":"bagh"},"ur":{"word":"چیتا","tts":"چیتا","transliteration":"cheeta"}},
  {"id":"alph_u","category":"alphabets","index":21,"image":IMAGES.umbrella,"en":{"word":"Umbrella","sentence":"U for Umbrella","tts":"U for Umbrella","alternatives":["Uniform", "USB"]},"hi":{"word":"छाता","tts":"छाता","transliteration":"chaata"},"ur":{"word":"چھتری","tts":"چھتری","transliteration":"chatri"}},
  {"id":"alph_v","category":"alphabets","index":22,"image":IMAGES.van,"en":{"word":"Van","sentence":"V for Van","tts":"V for Van","alternatives":["Violin", "Video"]},"hi":{"word":"वैन","tts":"वैन","transliteration":"van"},"ur":{"word":"وین","tts":"وین","transliteration":"van"}},
  {"id":"alph_w","category":"alphabets","index":23,"image":IMAGES.watch,"en":{"word":"Watch","sentence":"W for Watch","tts":"W for Watch","alternatives":["Water", "Wi-Fi"]},"hi":{"word":"घड़ी","tts":"घड़ी","transliteration":"ghadi"},"ur":{"word":"گھڑی","tts":"گھڑی","transliteration":"ghari"}},
  {"id":"alph_x","category":"alphabets","index":24,"image":IMAGES.xylophone,"en":{"word":"Xylophone","sentence":"X for Xylophone","tts":"X for Xylophone","alternatives":["X-ray", "XML"]},"hi":{"word":"ज़ाइलोफ़ोन","tts":"ज़ाइलोफ़ोन","transliteration":"xylophone"},"ur":{"word":"زائلو فون","tts":"زائلو فون","transliteration":"xylophone"}},
  {"id":"alph_y","category":"alphabets","index":25,"image":IMAGES.yak,"en":{"word":"Yak","sentence":"Y for Yak","tts":"Y for Yak","alternatives":["Yo-yo", "YouTube"]},"hi":{"word":"याक","tts":"याक","transliteration":"yak"},"ur":{"word":"یاک","tts":"یاک","transliteration":"yak"}},
  {"id":"alph_z","category":"alphabets","index":26,"image":IMAGES.zebra,"en":{"word":"Zebra","sentence":"Z for Zebra","tts":"Z for Zebra","alternatives":["Zip", "Zoom"]},"hi":{"word":"ज़ेबरा","tts":"ज़ेबरा","transliteration":"zebra"},"ur":{"word":"زیبرا","tts":"زیبرا","transliteration":"zebra"}},

  // New Category Placeholders (Remaining categories)
  {"id":"varn_1","category":"varnmala","index":1,"image":"🕉️","en":{"word":"Om","tts":"Om"},"hi":{"word":"ॐ","tts":"ओम","transliteration":"Om"},"ur":{"word":"اوم","tts":"اوم","transliteration":"Om"}},
  {"id":"bird_1","category":"birds","index":1,"image":"🦜","en":{"word":"Parrot","tts":"Parrot"},"hi":{"word":"तोता","tts":"तोता","transliteration":"Tota"},"ur":{"word":"طوطا","tts":"طوطا","transliteration":"Tota"}},
  {"id":"fruit_1","category":"fruits","index":1,"image":"🥭","en":{"word":"Mango","tts":"Mango"},"hi":{"word":"आम","tts":"आम","transliteration":"Aam"},"ur":{"word":"آم","tts":"آم","transliteration":"Aam"}},
  {"id":"veg_1","category":"vegetables","index":1,"image":"🥕","en":{"word":"Carrot","tts":"Carrot"},"hi":{"word":"गाजर","tts":"गाजर","transliteration":"Gajar"},"ur":{"word":"گاجر","tts":"گاجر","transliteration":"Gajar"}},
  {"id":"body_1","category":"body","index":1,"image":"👂","en":{"word":"Ear","tts":"Ear"},"hi":{"word":"कान","tts":"कान","transliteration":"Kaan"},"ur":{"word":"कान","tts":"कान","transliteration":"Kaan"}},
  {"id":"fam_1","category":"family","index":1,"image":"👨","en":{"word":"Father","tts":"Father"},"hi":{"word":"पिता","tts":"पिता","transliteration":"Pita"},"ur":{"word":"والد","tts":"والد","transliteration":"Walid"}},
  {"id":"home_1","category":"home_obj","index":1,"image":"🪑","en":{"word":"Chair","tts":"Chair"},"hi":{"word":"कुर्सी","tts":"कुर्सी","transliteration":"Kursi"},"ur":{"word":"کرسی","tts":"کرسی","transliteration":"Kursi"}},
  {"id":"veh_1","category":"vehicles","index":1,"image":"🚗","en":{"word":"Car","tts":"Car"},"hi":{"word":"कार","tts":"कार","transliteration":"Car"},"ur":{"word":"گاڑی","tts":"گاڑی","transliteration":"Gaari"}},
  {"id":"day_1","category":"days","index":1,"image":"🌞","en":{"word":"Sunday","tts":"Sunday"},"hi":{"word":"रविवार","tts":"रविवार","transliteration":"Ravivaar"},"ur":{"word":"اتوار","tts":"اتوار","transliteration":"Itwaar"}},
  {"id":"mon_1","category":"months","index":1,"image":"❄️","en":{"word":"January","tts":"January"},"hi":{"word":"जनवरी","tts":"जनवरी","transliteration":"Janvari"},"ur":{"word":"جنوری","tts":"جنوری","transliteration":"Janvari"}},
  {"id":"sea_1","category":"seasons","index":1,"image":"❄️","en":{"word":"Winter","tts":"Winter"},"hi":{"word":"सर्दी","tts":"सर्दी","transliteration":"Sardi"},"ur":{"word":"موسم سرما","tts":"موسم سرما","transliteration":"Mausam Sarma"}},
  {"id":"wea_1","category":"weather","index":1,"image":"☀️","en":{"word":"Sunny","tts":"Sunny"},"hi":{"word":"धूप","tts":"धूप","transliteration":"Dhoop"},"ur":{"word":"دھوپ","tts":"دھوپ","transliteration":"Dhoop"}},
  {"id":"act_1","category":"actions","index":1,"image":"🏃","en":{"word":"Run","tts":"Run"},"hi":{"word":"दौड़ना","tts":"दौड़ना","transliteration":"Daudna"},"ur":{"word":"بھاگنا","tts":"بھاگنا","transliteration":"Bhagna"}},
  {"id":"opp_1","category":"opposites","index":1,"image":"⬆️","en":{"word":"Up","tts":"Up"},"hi":{"word":"ऊपर","tts":"ऊपर","transliteration":"Upar"},"ur":{"word":"اوپر","tts":"اوپر","transliteration":"Upar"}},
  {"id":"tech_1","category":"technology","index":1,"image":"💻","en":{"word":"Laptop","tts":"Laptop"},"hi":{"word":"लैपटॉप","tts":"लैपटॉप","transliteration":"Laptop"},"ur":{"word":"لیپ ٹاپ","tts":"لیپ ٹاپ","transliteration":"Laptop"}},
  {"id":"pla_1","category":"places","index":1,"image":"🏫","en":{"word":"School","tts":"School"},"hi":{"word":"विद्यालय","tts":"विद्यालय","transliteration":"Vidyalaya"},"ur":{"word":"اسکول","tts":"اسکول","transliteration":"School"}},
  {"id":"nat_1","category":"nature","index":1,"image":"🌳","en":{"word":"Tree","tts":"Tree"},"hi":{"word":"पेड़","tts":"पेड़","transliteration":"Ped"},"ur":{"word":"درخت","tts":"درخت","transliteration":"Darakht"}},

  // Existing Number/Colors/Shapes items
  {"id":"num_1","category":"numbers","index":1,"image":IMAGES.one,"en":{"word":"One","sentence":"One","tts":"One"},"hi":{"word":"एक","tts":"एक","transliteration":"ek"},"ur":{"word":"ایک","tts":"ایک","transliteration":"ek"}},
  {"id":"num_2","category":"numbers","index":2,"image":IMAGES.two,"en":{"word":"Two","tts":"Two"},"hi":{"word":"दो","tts":"दो","transliteration":"do"},"ur":{"word":"دو","tts":"دو","transliteration":"do"}},
  {"id":"color_red","category":"colors","index":1,"image":IMAGES.red,"en":{"word":"Red","tts":"Red"},"hi":{"word":"लाल","tts":"लाल","transliteration":"laal"},"ur":{"word":"سرخ","tts":"سرخ","transliteration":"surkh"}},
  {"id":"shape_circle","category":"shapes","index":1,"image":IMAGES.circle,"en":{"word":"Circle","tts":"Circle"},"hi":{"word":"वृत्त","tts":"वृत्त","transliteration":"vritt"},"ur":{"word":"دایره","tts":"دایره","transliteration":"daaira"}},
  {"id":"anim_dog","category":"animals","index":1,"image":IMAGES.dog,"en":{"word":"Dog","tts":"Dog"},"hi":{"word":"कुत्ता","tts":"कुत्ता","transliteration":"kutta"},"ur":{"word":"کتا","tts":"کتا","transliteration":"kutta"}},

  // SECTION 2
  {"id":"is_allah_one","category":"beliefs","index":1,"image":IMAGES.star,"en":{"title":"Allah is One","tts":"Allah is One"},"hi":{"title":"अल्लाह एक है","tts":"अल्लाह एक है","transliteration":"Allah ek hai"},"ur":{"title":"اللہ ایک ہے","tts":"اللہ ایک ہے","transliteration":"Allah aik hai"}},
  {"id":"is_kalima","category":"beliefs","index":2,"image":IMAGES.kalima,"en":{"title":"Kalima","text":"La ilaha illallah","tts":"La ilaha illallah"},"hi":{"title":"कलिमा","text":"ला इमान इल्लाल्लाह","tts":"ला इमान इल्लाल्लाह","transliteration":"La ilaha illallah"},"ur":{"title":"کلمہ","text":"لا الہ الا اللہ","tts":"لا الہ الا اللہ","transliteration":"La ilaha illallah"}},
  {"id":"dua_before_eat","category":"duas","index":1,"image":IMAGES.dua,"en":{"title":"Dua before eating","text":"Bismillah","tts":"Bismillah"},"hi":{"title":"खाने से पहले दुआ","text":"बिस्मिल्लाह","tts":"बिस्मिल्लाह","transliteration":"Bismillah"},"ur":{"title":"کھانا से पहले دعا","text":"بسم اللہ","tts":"بسم اللہ","transliteration":"Bismillah"}},
  {"id":"wudu_step1","category":"duas","index":2,"image":IMAGES.hands,"en":{"title":"Wash Hands","tts":"Wash your hands"},"hi":{"title":"हाथ धोना","tts":"हाथ धोना","transliteration":"haath dhona"},"ur":{"title":"ہاتھ دھویں","tts":"ہاتھ دھویں","transliteration":"haath dhoyen"}},
  {"id":"prophet_adam","category":"prophet_stories","index":1,"image":IMAGES.mosque,"en":{"title":"Prophet Adam (A.S.)","text":"Allah made Adam. He taught us to be kind.","tts":"Prophet Adam was the first man. He taught kindness."},"hi":{"title":"हज़रत आदम (अ)","text":"अल्लाह ने आदम बनाये। उन्होंने दया सिखाई।","tts":"अदम पहले इंसान थे। उन्होंने दया सिखाई।","transliteration":"Adam pehle insaan the. Unhone daya sikhai."},"ur":{"title":"حضرت آدم (علیہ السلام)","text":"اللہ ने آدم بنایا۔ انہوں ने مہربانی سکھائی۔","tts":"آدم پہلے انسان تھے۔ انہوں نے مہربانی سکھائی۔","transliteration":"Adam pehlay insaan thay. Unhon nay mehrbani sikhai."}}
];
import type {
  LessonLanguageContent,
  QuizLanguageContent,
  SubjectId,
} from '../types/learning';

export const GONDI_SUBJECT_META: Record<
  SubjectId,
  { name: string; shortDesc: string }
> = {
  science: {
    name: 'Vigyan (Science)',
    shortDesc: 'Marak, yer chakkar, chokhot unana yer, aani nittana prakriti.',
  },
  math: {
    name: 'Ganit (Math)',
    shortDesc: 'Bhanga bhag, bazar na ginti, aani gaon na aakar.',
  },
  english: {
    name: 'Angrezi (English)',
    shortDesc: 'Nittana johar, navun na sabad, aani sada vakya.',
  },
  kannada: {
    name: 'Kannada',
    shortDesc: 'Swara-vyanjan, gaon na kahavat, aani sada katha vachna.',
  },
  social: {
    name: 'Samaj Vigyan',
    shortDesc: 'Gaon na Gram Panchayat, disha aani naksha, aani madadgar manva.',
  },
  evs: {
    name: 'Paryavaran (EVS)',
    shortDesc: 'Keda na jeev, kachra te khatar, aani yer-marak bachavna.',
  },
  gk: {
    name: 'Samanya Gyan (GK)',
    shortDesc: 'Karnataka na nadi, rani-pakshi chihn, aani suraj urja.',
  },
  computer: {
    name: 'Computer Siksha',
    shortDesc: 'Computer na bhag, keyboard-mouse chalavna, aani surakshit internet.',
  },
};

export const GONDI_QUIZ_UI = {
  title: 'Abhyas Quiz (Gondi)',
  subtitle:
    'Bata bi 8 visay ya path na quiz niivai bhasi Gondi te kheda aani niiva ank huda.',
  aiCardBadge: 'Nava AI Quiz Tayar Kima',
  aiCardDesc:
    'Niiva pasand na visay te Gondi bhasi te nava saval tayar kima aani turant abhyas kima.',
  subjectSelectAria: 'Quiz visay nivda',
  countSelectAria: 'Saval na sankhya',
  questionsCountLabel: (n: number) => `${n} Saval`,
  allSubjectsLabel: 'Sab Visay Milaasi Abhyas',
  generateBtn: 'Nava Quiz Tayar Kima',
  generatingBtn: 'Tayar Kintan...',
  offlineNotice:
    'Tume offline manta. Nava AI quiz tayar kiye internet lagta — nichi na 72 offline quiz abhi kheda.',
  offlineAiError:
    'Internet ille. Nava AI quiz kiye internet lagta — nichi na bachai quiz abhyas kima.',
  apiFailedError:
    'Nava AI saval abhi tayar kiye aavle ille. Nichi na offline quiz abhyas kima.',
  serverError:
    'Quiz server jode judle ille. Nichi na offline quiz abhyas kima.',
  savedAiTitle: 'Device Te Bachai AI Quiz (Offline Tayar)',
  savedCountSuffix: 'bachai',
  questionsWord: 'Saval',
  lessonsWord: 'Path',
  bestScore: 'Chokhot Ank',
  lessonQuizPrompt: 'Ya 3 saval na path quiz nivda:',
  lessonQuizShort: '3 Saval →',
  startQuiz: 'Quiz Suru Kima',
  mixedDesc: 'Sab 8 visay na saval ek sange Gondi te abhyas kima.',
  chooseAnother: 'Dusro Visay Nivda',
  questionWord: 'Saval',
  ofWord: 'te',
  correctFeedback: 'Sabbas! Sahi Javab',
  incorrectFeedback: 'Chokhot Kosis! Inke Hudaa',
  nextQuestion: 'Agla Saval',
  finishQuiz: 'Mava Ank Huda',
  resultsTitle: 'Quiz Puro Ata!',
  scoreLabel: 'Niiva Ank',
  encouragementHigh: 'Bahut chokhot! Tume ee visay bahut badhiya samjhla.',
  encouragementLow:
    'Chokhot kosis! Path ke phir te vachaa aani dubara quiz kheda.',
  generateAnotherAi: 'Nava AI Quiz Tayar Kima',
  tryAgain: 'Phir Te Kosis Kima',
  correctTag: 'Sahi',
  reviewTag: 'Sudhara',
  correctAnswerPrefix: 'Sahi javab:',
  ttsNote: 'Gondi bhasi te aavaj vachna sadyak ille — Gondi te vachaa aani javab diya.',
} as const;

export const GONDI_LEARN_UI = {
  title: 'Sada Path (Gondi)',
  subtitle: '8 visay te kon bi path nivda, Gondi te vachaa aani 3 saval na quiz diya.',
  allSubjects: 'Sab Visay',
  backToList: 'Sab Path',
  minutesRead: 'minit path',
  exampleTitle: 'Nittana Jivan Na Udaharan',
  keyPointsTitle: 'Yaad Rakhna Mukhya Baat',
  lessonQuizTitle: 'Path Pariksha — 3 Sada Saval',
  lessonQuizReset: 'Phir Te Kheda',
  markComplete: 'Path Puro Ata Nishan Laga',
  completedLabel: 'Path Puro Ata',
  practiceQuiz: 'Puro Visay Quiz',
  offlineSavedBtn: 'Offline Path Bachaa',
  offlineSavedDone: 'Offline Tayar',
  savingBtn: 'Bachat Aita...',
} as const;

export const GONDI_LESSON_TRANSLATIONS: Record<string, LessonLanguageContent> = {
  'sci-photosynthesis': {
    title: 'Marak Suraj Ujed Te Bhojan Bahun Tayar Kintan',
    summary: 'Hariyal aaki marak na rasoi leka suraj na ujed te bhojan bahun banayinta.',
    simpleExplanation:
      'Marak apna bhojan apni hariyal aaki te banayintan. Jar matti te yer kichinta, aaki hawa te carbon dioxide ghetan, aani aaki na hariyal rang suraj na ujed te bhojan banayinta. Inke prakash-sansleshan kintan.',
    dailyExample:
      'Hariyal aaki ke suraj ujed na rasoi samjha: suraj garmi dita, jar yer tanta, aani marak maku shuddha oxygen hawa dita.',
    keyTakeaways: [
      'Hariyal aaki marak kiye bhojan tayar kintan.',
      'Jar matti te yer aani poshan tatva ghetan.',
      'Marak hawa te shuddha oxygen chodtan.',
    ],
  },
  'sci-water-cycle': {
    title: 'Yer Chakkar Aani Barkha',
    summary: 'Nadi-talab na yer suraj garmi te bhaph aai badal banta aani pir aai parta.',
    simpleExplanation:
      'Suraj na garmi te nadi aani talab na yer bhaph aai aakas te chadhita. Upar thanda hawa te bhaph nana boond aai badal banta. Badal bhari aate pir aai matti te parta.',
    dailyExample:
      'Garmi te bhija kapda sukhta tab yer hawa te udta — bas inke hi talab na yer te badal banta.',
    keyTakeaways: [
      'Garmi te yer bhaph banta (Evaporation).',
      'Thanda hawa te bhaph badal banta (Condensation).',
      'Pir nadi, kua aani matti ke phir te bharta.',
    ],
  },
  'sci-clean-water': {
    title: 'Chokhot Unana Yer Aani Swasthya',
    summary: 'Nadi ya kua na yer ubalna aani dhakna te pet beemar te bachav aita.',
    simpleExplanation:
      'Saph dikhna yer te bhi nana keeda (germs) manta jo kan te disle ille. Kachcha yer undi pet dukhna aani tap varta. Saaf kapda te chhana aani thoda der yer ubalna te sab keeda martan.',
    dailyExample:
      'Ghare matka ke dhakna te dhakaa aani lamba dandi na chamach te yer kadhaa.',
    keyTakeaways: [
      'Unana yer na bhandi hamesha dhakaa.',
      'Ubalna te adrishya keeda marintan.',
      'Khana aage saban te kai dhoaa.',
    ],
  },
  'math-fractions': {
    title: 'Bantna Te Bhanga Bhag Samjhna',
    summary: 'Ek aam ya ragi roti barabar bantna te adha (1/2) aani chauthai (1/4) sikhaa.',
    simpleExplanation:
      'Bhanga bhag (fraction) matlab ek puro chiz na barabar hissa. Ek roti ke 2 barabar tukda kiye ek hissa adha (1/2) aita. 4 sangati 1 aam barabar bante har ek ke 1/4 milta.',
    dailyExample:
      'Ek tarbooj ke 4 barabar tukda kiye 3 tukda layka ke dile 3/4 hissa milta.',
    keyTakeaways: [
      '1/2 matlab 2 barabar hissa te 1 (Adha).',
      '1/4 matlab 4 barabar hissa te 1 (Chauthai).',
      'Sab tukda ek barabar maap na hona.',
    ],
  },
  'math-market-counting': {
    title: 'Bazar Te Jod Aani Ghataav',
    summary: 'Saman na kul daam joda aani bachla chillar paisa barabar gina.',
    simpleExplanation:
      'Jod matlab sab sankhya ke ek sange milavna. Ghataav matlab kul paisa te kharch nikalna. 25 rupaya kela aani 15 rupaya imli kinle kul 40 rupaya aita. 50 rupaya dile 10 rupaya wapas milta.',
    dailyExample:
      'Ek tokri te 12 anda aani dusro te 8 anda manta: 12 + 8 = kul 20 anda.',
    keyTakeaways: [
      'Pahile ekai phir dahai joda (25 + 15 = 40).',
      'Kul bill + wapas chillar jodke note barabar milaa.',
      '10, 20, 50 te ginti karle hisab jaldi aita.',
    ],
  },
  'math-shapes': {
    title: 'Gaon Aas-Paas Na Aakar',
    summary: 'Ghar, chakka aani khet te gol, tikona, chaukora aani aayat aakar dekha.',
    simpleExplanation:
      'Aakar har jagah manta! Gol (circle) te kon bi kona ille, jaise bailgadi na chakka. Tikona (triangle) ke 3 sidha bazu aani 3 kona manta. Chaukora (square) ke 4 barabar bazu manta, aani aayat (rectangle) ke aamne-samne bazu barabar manta.',
    dailyExample:
      'Dwar ya patti aayat (rectangle) aita, aani chudi ya thali gol (circle) aita.',
    keyTakeaways: [
      'Gol: 0 kona, pura gol aakar.',
      'Tikona: 3 bazu aani 3 kona.',
      'Chaukora: 4 barabar bazu; Aayat: samne-samne bazu barabar.',
    ],
  },
  'eng-greetings': {
    title: 'Angrezi Te Johar Aani Narm Sabad',
    summary: 'Guruji, bada manva aani sangati te Angrezi te prem te bhet vata.',
    simpleExplanation:
      'Savere 12 baje aage "Good morning", dopahar ke "Good afternoon", aani sanjh ke "Good evening" kintan. Madad milte "Thank you" aani kuch mangte "Please" bola.',
    dailyExample:
      'Savere sala te jate hanske bola: "Good morning, Teacher! How are you?"',
    keyTakeaways: [
      'Suraj ugte dopahar 12 tak "Good morning" bola.',
      'Mangte "Please" aani madad ke "Thank you" bola.',
      'Dhire aani saaf Angrezi roz abhyas kima.',
    ],
  },
  'eng-naming-words': {
    title: 'Navun Na Sabad (Nouns)',
    summary: 'Manva, janvar, gaon na jagah aani saman na Angrezi nav sikhaa.',
    simpleExplanation:
      'Angrezi te har manva (teacher, mother), jagah (school, river), janvar (cow, peacock), aani chiz (book, pot) na nav ke Noun kintan. Roz 5 nava Angrezi nav sikha.',
    dailyExample:
      'Gaon te chalte char noun dikhtan: Tree (mara), Bird (pitta), Bridge (pul), Basket (tokri).',
    keyTakeaways: [
      'Noun matlab kon bi manva, jagah, janvar ya chiz na nav.',
      'Ghar aani khet na saman na Angrezi nav bola.',
      'Roz 5 nava sabad apna copy te likha.',
    ],
  },
  'eng-action-sentences': {
    title: 'Kam Na Sabad (Verbs) Aani Sada Vakya',
    summary: 'Kam batavna sabad (fly, read, drink) joda aani chhota Angrezi vakya banaa.',
    simpleExplanation:
      'Jo sabad kam hona batayinta unke Verb (kriya) kintan, jaise "Birds fly". Puro Angrezi vakya bada akshar (Capital) te suru aita aani purna viram (.) te khatam aita.',
    dailyExample:
      '"We drink clean water." te We karta, drink kriya, aani clean water chiz manta.',
    keyTakeaways: [
      'Verb batayinta kaun so kam chaltan.',
      'Har vakya na sesh te full stop (.) lagaa.',
      'Karta + Kriya + Chiz kram te vakya banaa.',
    ],
  },
  'kan-swara-vyanjana': {
    title: 'Kannada Swara Aani Vyanjana',
    summary: 'Kannada varnamale na swara aani vyanjana akshar padhna sikhaa.',
    simpleExplanation:
      'Swara (ಅ–ಅಃ) bina dusro akshar ke madad te swantantra bolta. Vyanjana swara ke sange judke purna akshar banta, jaise ಕ + ಆ = ಕಾ (ಕಾಡು).',
    dailyExample:
      'Kannada varnamale sikhte shala board te likhla sabad padhna asan aita.',
    keyTakeaways: [
      'Swara swantantra uchaar aita.',
      'Vyanjana swara jode judke akshar banta.',
      'Sab akshar na samuh ke Varnamale kintan.',
    ],
  },
  'kan-proverbs': {
    title: 'Gaon Na Kahavat Te Gyan (Gaadegalu)',
    summary: 'Bada manva na chhota kahavat te mehnat aani sikh samjhaa.',
    simpleExplanation:
      '"Hani hani goodidare halla" matlab roz chhota mehnat te bada safalta milta. "Kai kesaradare bayi mosaru" kisan na mehnat na samman batayinta.',
    dailyExample:
      'Har din 10 minit padhte varsh bhar te bahut bada gyan banta.',
    keyTakeaways: [
      'Kahavat kam sabad te bada sikh dita.',
      'Roz thoda-thoda abhyas safalta tanta.',
      'Imandar mehnat hamesha chokhot phal dita.',
    ],
  },
  'kan-story-nature': {
    title: 'Prakriti Na Sabad Aani Katha Vachna',
    summary: 'Rang, hawa aani viram chihn samajhke saaf katha vachna sikhaa.',
    simpleExplanation:
      '"Hasiru mara" te Hasiru (hariyal) gunvachak sabad manta jo mara na rang batayinta. Katha vachte comma (,) aani full stop (.) jagah thoda rukna te sunane vala ke saaf samajhta.',
    dailyExample:
      '"Thampada gali" matlab thanda hawa — inke shant aavaj te vachaa.',
    keyTakeaways: [
      'Gunvachak sabad rang ya gun batayinta.',
      'Viram chihn jagah rukke saaf vachaa.',
      'Prakriti na sabad te katha mitha lagta.',
    ],
  },
  'soc-grama-panchayat': {
    title: 'Gaon Na Gram Panchayat Bahun Kam Kintad',
    summary: 'Chunla Panchayat aani Gram Sabha milke gaon na yer, rasta aani ujed sudhartan.',
    simpleExplanation:
      'Gram Panchayat gaon level na sthaniya sarkar manta. Gram Sabha te gaon na sab bada manva milke unana yer na nalli, rasta, gatar aani batti batti ke baare charcha kintan.',
    dailyExample:
      'Gaon te nava handpump ya pathshala rasta sudharna Gram Sabha te bolke aita.',
    keyTakeaways: [
      'Gram Panchayat gaon na sthaniya parishad manta.',
      'Gram Sabha te sab gaonvale apni baat rakhtan.',
      'Nalli yer, rasta aani batti Panchayat dekhta.',
    ],
  },
  'soc-directions-maps': {
    title: 'Disha Aani Gaon Na Naksha Padhna',
    summary: 'Suraj ugna Purab aani naksha te Uttar (N) samajhke rasta khoja.',
    simpleExplanation:
      'Suraj roz savere Purab (East) te ugta aani Paschim (West) te dubta. Purab kade muh karke khada rahe piche Paschim manta. Kagaz na naksha te upar "N" teer hamesha Uttar (North) batayinta.',
    dailyExample:
      'Savere suraj kade muh karke batavo ki niiva shala kon disha te manta.',
    keyTakeaways: [
      'Suraj Purab te ugta aani Paschim te dubta.',
      'Purab ke ulta Paschim aita.',
      'Naksha na upar "N" hamesha Uttar (North) batayinta.',
    ],
  },
  'soc-community-helpers': {
    title: 'Gaon Ke Madad Kiye Manva',
    summary: 'ASHA didi, van rakshak, kisan aani guruji sab milke gaon ke majboot kintan.',
    simpleExplanation:
      'ASHA karyakarta mai aani layka na swasthya dawai te madad kintan. Van rakshak (Forest Guard) keda na marak aani jeev ke aag aani katav te bachayintan. Har ek hunar gaon kiye jaruri manta.',
    dailyExample:
      'Kisan anna ugayinta, kumhar matka banayinta, aani guruji padhayintan — sab ek dusre na sahara.',
    keyTakeaways: [
      'ASHA didi parivar aani layka na swasthya dekhtan.',
      'Van rakshak keda aani jeev bachayintan.',
      'Sab kam na samman gaon ke aage badhayinta.',
    ],
  },
  'evs-ecosystems': {
    title: 'Marak, Madhumakhi Aani Matti Ek Dusre Te Judla',
    summary: 'Phool te makhi parag le jatan aani kenchua matti ke upjau banayinta.',
    simpleExplanation:
      'Madhumakhi aani titli ek phool te dusro phool parag (pollen) le jatan tabhi aam aani kumhda phal banta. Matti te kenchua (earthworm) sukhla aaki ke khatar banaake matti dhila kintan. Marak, pitta, keeda, yer aani matti sab milke Ecosystem banayintan.',
    dailyExample:
      'Bagicha te madhumakhi udte phool te phal jaldi lagtan.',
    keyTakeaways: [
      'Makhi aani titli phool te parag pahunchake phal ugate madad kintan.',
      'Kenchua matti dhila aani upjau banayinta.',
      'Jeev aani prakriti na joda Ecosystem kintan.',
    ],
  },
  'evs-composting-waste': {
    title: 'Bhija Kachra Te Khatar Aani Saaf Gaon',
    summary: 'Sabzi chhilka te khatar banaa aani plastic na dhuan te hava bachaa.',
    simpleExplanation:
      'Sabzi na chhilka aani sukhla aaki gaddha te dalke sadavle chokhot prakritik compost khatar banta. Plastic panni khulla te kabhi jalavna nay, uska jahrila dhuan fefda aani matti kharab kinta. Bazar te kapda ya joot na thaila le jaa.',
    dailyExample:
      'Ghar na kitchen chhilka bagicha ke gaddha te dalke marak kiye khatar banaa.',
    keyTakeaways: [
      'Bhija prakritik kachra te compost khatar banta.',
      'Plastic jalavna nay — alag rakhaa.',
      'Bazar kiye bar-bar chalna kapda thaila use kima.',
    ],
  },
  'evs-saving-water': {
    title: 'Barkha Yer Bachavna (Rainwater Harvesting)',
    summary: 'Chhat aani jamin na pir yer jama karke garmi kiye bhoomi yer badhaa.',
    simpleExplanation:
      'Barkha Yer Bachavna matlab pir na yer tank ya sokh-gaddha te jama karna. Matti ke niche jama yer ke bhoomi yer (groundwater) kintan jo kua aani borewell ke bharta. Kai dhoate turant nalli band karna te roz bahut yer bachta.',
    dailyExample:
      'Chhat na pipe te pir yer kua paas gaddha te utarve garmi te bhi yer milta.',
    keyTakeaways: [
      'Pir yer jama kiye bhoomi yer badhta.',
      'Matti niche jama yer ke Groundwater kintan.',
      'Har kam baad nalli kaske band kima.',
    ],
  },
  'gk-karnataka-rivers': {
    title: 'Karnataka Na Nadi Aani Keda',
    summary: 'Kaveri, Krishna aani Paschimi Ghat na keda khet aani gaon ke yer ditan.',
    simpleExplanation:
      'Kaveri nadi Kodagu jila na Talakaveri pahad te nikalti. Paschimi Ghat (Western Ghats) na ghana keda bhut barkha rokke nadi chalu rakhtan. Krishna aani Tungabhadra bhi Karnataka na mukhya nadi manta.',
    dailyExample:
      'Nadi kinare keda bachavle nadi te saaf yer sada bahta.',
    keyTakeaways: [
      'Kaveri Kodagu na Talakaveri te nikalti.',
      'Paschimi Ghat keda nadi ke yer ditan.',
      'Krishna aani Tungabhadra mukhya nadi manta.',
    ],
  },
  'gk-wildlife': {
    title: 'Rajya Chihn Aani Keda Na Jeev',
    summary: 'Karnataka na rajya pashu Hathi, rashtriya pitta Mor aani rajya mara Chandan jana.',
    simpleExplanation:
      'Asian Hathi Karnataka na rajya pashu manta jo Nagarhole aani Bandipur keda te manta. Mor (Peacock) Bharat na rashtriya pakshi manta, aani khushbudar Chandan mara (Sandalwood) Karnataka na rajya mara manta.',
    dailyExample:
      'Keda te janvar aani marak surakshit rakhte prakriti sundar rahta.',
    keyTakeaways: [
      'Asian Hathi Karnataka na rajya pashu manta.',
      'Mor Bharat na rashtriya pakshi manta.',
      'Chandan mara Karnataka na rajya mara manta.',
    ],
  },
  'gk-solar-energy': {
    title: 'Gaon Kiye Saaf Suraj Urja (Solar)',
    summary: 'Suraj panel din ke ujed te bijli banake battery te rat kiye bachayinta.',
    simpleExplanation:
      'Chhat upar lagla solar panel din ke suraj ujed te saaf bijli banayintan aani battery te jama kintan, jiste rat te padhai ke batti jalta. Suraj urja bina dhuan te roz milna saaf aani kabhi khatam na hona urja manta.',
    dailyExample:
      'Din bhar solar lamp dhup te rakhle rat te kamra roshan aita.',
    keyTakeaways: [
      'Solar panel din ke suraj te bijli banayinta.',
      'Battery din ki bijli rat kiye bachayinta.',
      'Suraj urja saaf aani kabhi khatam nay aita.',
    ],
  },
  'comp-parts': {
    title: 'Computer Na Mukhya Bhag',
    summary: 'CPU dimag, Monitor parda, aani Keyboard likhna kaam jana.',
    simpleExplanation:
      'CPU (Central Processing Unit) computer na dimag manta jo sab kam sochke kinta. Monitor TV parda leka chitra aani akshar batayinta. Keyboard te akshar aani ank type kiye button manta.',
    dailyExample:
      'Keyboard te akshar dabavle CPU samajhta aani Monitor upar dikhayinta.',
    keyTakeaways: [
      'CPU computer na dimag manta.',
      'Monitor parda chitra aani sabad batayinta.',
      'Keyboard akshar aani number type kinta.',
    ],
  },
  'comp-keyboard-mouse': {
    title: 'Mouse Aani Keyboard Chalavna',
    summary: 'Spacebar, Backspace aani Mouse double-click te asani te kam kima.',
    simpleExplanation:
      'Keyboard na lamba Spacebar do sabad bich khali jagah chhodta. Backspace rubber leka galti te likhla akshar mitayinta. Folder upar mouse na bayan button do bar jaldi dabavle (Double-click) folder khulta.',
    dailyExample:
      'Galti te akshar likha to Backspace dabake turant sudhara.',
    keyTakeaways: [
      'Spacebar sabad bich jagah deta.',
      'Backspace galti akshar mitayinta.',
      'Double-click te folder khulta.',
    ],
  },
  'comp-internet-safety': {
    title: 'Internet Padhai Aani Suraksha',
    summary: 'Path sikhaa, par anjan manva te OTP aani Password hamesha chhupake rakhaa.',
    simpleExplanation:
      'Internet te shala path padhna, sabad khojna aani mausam janna bahut upyogi manta. Par koi anjan phone karke OTP ya Password mange to kabhi mat batavo — turant maa-baap ya guruji ke batavo. Password apna khata na tala-chabi manta.',
    dailyExample:
      'Anjan prize link ya OTP call te hamesha savdhan raho.',
    keyTakeaways: [
      'OTP aani Password kon anjan ke kabhi mat diya.',
      'Padhai aani mausam janne internet chokhot manta.',
      'Password niiva digital khata na suraksha tala manta.',
    ],
  },
};

export const GONDI_QUIZ_TRANSLATIONS: Record<string, QuizLanguageContent> = {
  // SCIENCE - sci-photosynthesis
  'q-sci-p1': {
    question: 'Hariyal marak na kon bhag suraj ujed te bhojan banayina rasoi leka kam kinta?',
    options: ['Jar', 'Hariyal aaki', 'Mara chhal', 'Beej'],
    explanation:
      'Hariyal aaki te hariyal rang manta, jo suraj ujed pakadke yer aani hawa te marak bhojan banayinta.',
  },
  'q-sci-p2': {
    question: 'Marak na kon bhag matti te yer kichinta?',
    options: ['Phool', 'Phal', 'Jar', 'Kanta'],
    explanation:
      'Jar matti na nicha jake yer aani poshan tatva tana aani aaki tak pahunchayintan.',
  },
  'q-sci-p3': {
    question: 'Manva aani janvar ke sans lena kiye marak hawa te kon shuddha gas chodtan?',
    options: ['Oxygen', 'Dhuan', 'Dhool', 'Bhaph'],
    explanation:
      'Bhojan banate samay marak shuddha oxygen chodtan jo gaon ki hawa saaf rakhta.',
  },

  // SCIENCE - sci-water-cycle
  'q-sci-w1': {
    question: 'Suraj garmi te talab na yer bhaph aai upar udta, inke bata kintan?',
    options: ['Jamna', 'Bhashpikaran (Bhaph banna)', 'Khodna', 'Chhanna'],
    explanation:
      'Suraj na garmi te yer adrishya bhaph banake hawa te upar udne ke bhashpikaran kintan.',
  },
  'q-sci-w2': {
    question: 'Upar thanda aakas te yer bhaph thandi aai nana boond banta tab bata banta?',
    options: ['Pathar', 'Badal', 'Marak', 'Balu'],
    explanation:
      'Thandi yer bhaph nana boond aai ek sange judke badal banayinta.',
  },
  'q-sci-w3': {
    question: 'Barkha badal yer na boond te bahut bhari aate bata aita?',
    options: [
      'Yer pir aai matti te parta',
      'Yer sada ke liye gayab aita',
      'Badal lakdi banta',
      'Suraj chamakna band kinta',
    ],
    explanation:
      'Bhari badal te yer pir aai matti te parta aani nadi, nala aani kua bharta.',
  },

  // SCIENCE - sci-clean-water
  'q-sci-c1': {
    question: 'Nala ya kua na yer unana aage kan te na disna keeda marna sabse surakshit upay bata?',
    options: [
      'Matka khulla rakhna',
      'Yer ubalna aani thanda karna',
      'Lakdi te ghumavna',
      'Sukhla aaki dalna',
    ],
    explanation:
      'Yer ubalna te bahut nana keeda jo kan te disle ille sab marintan.',
  },
  'q-sci-c2': {
    question: 'Ghare unana yer na matka hamesha dhakke kahe rakhna?',
    options: [
      'Dhool, makhi aani keeda andar na jaay',
      'Yer bhari kiye',
      'Matka chhupane kiye',
      'Yer baraf banane kiye',
    ],
    explanation:
      'Saaf dhakna yer ke dhool, keeda aani maila kai te bachayinta.',
  },
  'q-sci-c3': {
    question: 'Matka te unana yer kadhna kiye hamesha bata use karna?',
    options: [
      'Khali kai andar dalna',
      'Lamba dandi na saaf chamach',
      'Maila gilas',
      'Mara ki dali',
    ],
    explanation:
      'Lamba dandi chamach use kiye ungli yer ke nay chhuti aani yer saaf rahta.',
  },

  // MATH - math-fractions
  'q-math-f1': {
    question: '4 sangati 1 puro aam barabar bante har sangati ke kon hissa milta?',
    options: ['1/2 (Adha)', '1/4 (Chauthai)', '3/4 (Teen-chauthai)', '2/1 (Do puro)'],
    explanation:
      '1 puro chiz ke 4 barabar tukda kiye har ek ke 4 te 1 hissa (1/4) milta.',
  },
  'q-math-f2': {
    question: '1 ragi roti ke 2 barabar tukda karke 1 tukda tindi to tume kon hissa tindi?',
    options: ['1/2 (Adha)', '1/4 (Chauthai)', '1/3 (Tihai)', 'Puro (1)'],
    explanation: '2 barabar tukda te 1 tukda ke 1/2 ya adha likhtan.',
  },
  'q-math-f3': {
    question: 'Tarbooj na 3/4 bhanga bhag te niche na 4 sankhya bata batayinta?',
    options: [
      'Puro phal kitna barabar tukda te kata manta',
      'Andar kitna beej manta',
      'Phal na daam',
      'Tokri te kitna phal manta',
    ],
    explanation:
      'Niche na sankhya batayinta ki ek puro chiz ke kitna barabar bhag kiya manta.',
  },

  // MATH - math-market-counting
  'q-math-m1': {
    question: '25 rupaya kela aani 15 rupaya imli kinke 50 rupaya dile wapas kitna chillar milta?',
    options: ['5 rupaya', '10 rupaya', '15 rupaya', '20 rupaya'],
    explanation: '25 + 15 = 40 rupaya kul bill. 50 te 40 ghatavle 10 rupaya wapas milta.',
  },
  'q-math-m2': {
    question: 'Ek tokri te 12 anda aani dusro te 8 anda manta to kul kitna anda aita?',
    options: ['18 anda', '20 anda', '22 anda', '4 anda'],
    explanation: '12 + 8 jodle kul 20 anda aita.',
  },
  'q-math-m3': {
    question: 'Sabzi thaila 30 rupaya manta. 100 rupaya note dile kitna chillar bachta?',
    options: ['60 rupaya', '70 rupaya', '80 rupaya', '30 rupaya'],
    explanation: '100 - 30 = 70 rupaya tumku wapas milta.',
  },

  // MATH - math-shapes
  'q-math-s1': {
    question: 'Ek tikona (triangle) te kitna sidha bazu aani kona manta?',
    options: ['0 bazu', '3 bazu aani 3 kona', '4 bazu aani 4 kona', '5 bazu aani 5 kona'],
    explanation: 'Har tikona te 3 sidha bazu aani 3 kona manta.',
  },
  'q-math-s2': {
    question: 'Bailgadi chakka ya purnima chand leka kon aakar te ek bi kona nay manta?',
    options: ['Chaukora', 'Aayat', 'Gol', 'Tikona'],
    explanation: 'Gol (circle) pura ghumavdar manta aani usme 0 kona manta.',
  },
  'q-math-s3': {
    question: 'Chaukora (square) aani Aayat (rectangle) te bata alag manta?',
    options: [
      'Chaukora na sab 4 bazu lambai te barabar manta',
      'Chaukora te 3 bazu manta',
      'Aayat gol manta',
      'Chaukora te kona nay manta',
    ],
    explanation:
      'Chaukora te sab 4 bazu barabar manta, jabki aayat te aamne-samne bazu barabar manta.',
  },

  // ENGLISH - eng-greetings
  'q-eng-g1': {
    question: 'Savere 9 baje guruji te bhet aate Angrezi te kon narm johar bolna?',
    options: ['Good morning', 'Good night', 'Goodbye', 'Good afternoon'],
    explanation: 'Suraj ugte dopahar 12 baje tak "Good morning" kintan.',
  },
  'q-eng-g2': {
    question: 'Sangati pencil deke madad kiye baad kon narm sabad bolna?',
    options: ['Excuse me', 'Thank you', 'Good evening', 'Come here'],
    explanation: 'Koi madad kiye "Thank you" bolna dhanyavad aani prem dikhayinta.',
  },
  'q-eng-g3': {
    question: 'Yer mangte baat narm kiye kon sabad lagatan: "____, give me a glass of water"?',
    options: ['Please', 'Fast', 'No', 'Why'],
    explanation: '"Please" jodna te kon bi mang narm aani samman bhari aita.',
  },

  // ENGLISH - eng-naming-words
  'q-eng-n1': {
    question: 'Angrezi vyakaran te "Noun" (Navun sabad) matlab bata?',
    options: [
      'Manva, jagah, janvar ya chiz na nav',
      'Kewal rang na sabad',
      'Kewal ginti',
      'Saval chihn',
    ],
    explanation: 'Noun aas-paas na kon bi manva, jagah, janvar ya chiz na nav batayinta.',
  },
  'q-eng-n2': {
    question: 'Inme te kon sabad ek jagah na nav manta?',
    options: ['School', 'Jump', 'Happy', 'Slowly'],
    explanation: '"School" ek jagah na nav manta jahan layka padhne jatan.',
  },
  'q-eng-n3': {
    question: 'Marak (Tree) kiye Angrezi navun sabad bata?',
    options: ['River', 'Tree', 'Book', 'Stone'],
    explanation: 'Marak ke Angrezi te "Tree" kintan.',
  },

  // ENGLISH - eng-action-sentences
  'q-eng-a1': {
    question: '"Birds fly in the sky" vakya te kam na sabad (Verb) kon manta?',
    options: ['Birds', 'Sky', 'Fly', 'The'],
    explanation: '"Fly" (udna) batayinta ki pitta kaun so kam kintan, isliye vo Verb manta.',
  },
  'q-eng-a2': {
    question: '"I read a book" leka sada vakya na sesh te kon chihn rakhtan?',
    options: ['Full stop (.)', 'Jod chihn (+)', 'Pratishat (%)', 'Barabar (=)'],
    explanation: 'Har puro Angrezi vakya bada akshar te suru aai full stop (.) te khatam aita.',
  },
  'q-eng-a3': {
    question: 'Sahi kram te likhla sada vakya nivda:',
    options: [
      'Water clean drink we.',
      'We drink clean water.',
      'Drink water we clean.',
      'Clean we water.',
    ],
    explanation: '"We drink clean water." te karta + kriya + chiz sahi kram te manta.',
  },

  // KANNADA - kan-swara-vyanjana
  'q-kan-v1': {
    question: 'Kannada akshar te kon samuh bina dusro akshar madad te swantantra bolta?',
    options: [
      'Swara (ಅ – ಅಃ)',
      'Sankhya (1 – 9)',
      'Viram chihn',
      'Angrezi chihn',
    ],
    explanation: 'Swara bina sans roke swantantra bolta.',
  },
  'q-kan-v2': {
    question: 'Vyanjan "ಕ" jode lamba swar "ಆ" jodne te kon akshar banta?',
    options: ['ಕಿ', 'ಕಾ', 'ಕು', 'ಕೆ'],
    explanation: 'ಕ + ಆ judne te ಕಾ banta, jaise ಕಾಡು (keda) sabad te.',
  },
  'q-kan-v3': {
    question: 'Kannada na sab akshar na puro samuh ke bata kintan?',
    options: ['Varnamale', 'Gaade', 'Kathe', 'Nadi'],
    explanation: 'Kannada Swara aani Vyanjana na puro samuh ke Varnamale kintan.',
  },

  // KANNADA - kan-proverbs
  'q-kan-p1': {
    question: 'Kannada kahavat "ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" maku bata sikhayinta?',
    options: [
      'Roz na chhota-chhota mehnat milke bada safalta tanta',
      'Yer kabhi mat unda',
      'Barkha te bahar mat jaa',
      'Somvar sala mat jaa',
    ],
    explanation:
      'Jaise nana boond milke nadi banta, waise hi roz chhota abhyas te bada gyan banta.',
  },
  'q-kan-p2': {
    question: 'Imandar kheti mehnat te mitha phal milta batavna kahavat kon manta?',
    options: [
      'ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು',
      'ಬೆಟ್ಟ ಅಗೆದು ಇಲಿ ಹಿಡಿದಂತೆ',
      'ಕುಣಿಯಲಾರದವನು ನೆಲ ಡೊಂಕು ಎಂದ',
      'ಅತಿ ಆಸೆ ಗತಿಗೇಡು',
    ],
    explanation:
      '"ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು" kisan na kichad bhari mehnat na samman kintad.',
  },
  'q-kan-p3': {
    question: 'Bada manva te pidhi-dar-pidhi aayla sikh bhari chhoti baat ke bata kintan?',
    options: [
      'Gaade Maatu (Kahavat)',
      'Lekkha (Ganit)',
      'Chitra',
      'Gante',
    ],
    explanation: 'Gaade Maatu kam sabad te jivan na anubhav aani sikh batayinta.',
  },

  // KANNADA - kan-story-nature
  'q-kan-s1': {
    question: '"ಹಸಿರು ಮರ" (hariyal mara) te gun batavna sabad (Adjective) kon manta?',
    options: ['ಹಸಿರು (Hariyal)', 'ಮರ (Mara)', 'Dono', 'Koi nay'],
    explanation: '"ಹಸಿರು" mara na rang batayinta, isliye vo gunvachak sabad manta.',
  },
  'q-kan-s2': {
    question: 'Kannada sabad "ತಂಪಾದ ಗಾಳಿ" na matlab bata?',
    options: ['Garam aag', 'Thanda hawa', 'Tez barkha', 'Uncha pahad'],
    explanation: 'ತಂಪಾದ matlab thanda, aani ಗಾಳಿ matlab hawa.',
  },
  'q-kan-s3': {
    question: 'Katha jor te vachte comma (,) aani full stop (.) jagah thoda kahe rukna?',
    options: [
      'Sunane vala ke har vakya saaf samjhe',
      'Kitab band karne kiye',
      'Adha katha chhodne kiye',
      'Sabad mitane kiye',
    ],
    explanation: 'Viram chihn jagah rukna te vachna natural aani samajhne te asan aita.',
  },

  // SOCIAL STUDIES - soc-grama-panchayat
  'q-soc-g1': {
    question: 'Bharat te gaon na chunla sthaniya gaon parishad ke bata kintan?',
    options: ['Gram Panchayat', 'Railway station', 'Dak peti', 'Hawai adda'],
    explanation: 'Gram Panchayat gaon level na sthaniya swaraj sarkar manta.',
  },
  'q-soc-g2': {
    question: 'Gaon na yer, rasta aani shala jarurat baare sab bada gaonvale kahan milke baat kintan?',
    options: ['Gram Sabha baithak', 'Akela bus adda te', 'Ghana keda bhitar', 'Relgadi te'],
    explanation:
      'Gram Sabha te gaonvale khulke apni jarurat batayintan aani Panchayat kam dekhtan.',
  },
  'q-soc-g3': {
    question: 'Inme te kaun si seva Gram Panchayat sambhalta?',
    options: [
      'Gaon na unana yer nalli, rasta aani gali batti',
      'Samudra na jahaj',
      'Antariksh rocket',
      'Private TV natak',
    ],
    explanation:
      'Gram Panchayat gaon ki nalli, rasta, safai aani gali batti dekhta.',
  },

  // SOCIAL STUDIES - soc-directions-maps
  'q-soc-d1': {
    question: 'Har savere suraj kon disha te ugta?',
    options: ['Paschim (West)', 'Purab (East)', 'Dakshin (South)', 'Uttar (North)'],
    explanation: 'Suraj Purab te ugta aani Paschim te dubta.',
  },
  'q-soc-d2': {
    question: 'Savere suraj ugte kade (Purab) muh karke khada rahe, piche kon disha aita?',
    options: ['Uttar (North)', 'Dakshin (South)', 'Paschim (West)', 'Purab (East)'],
    explanation: 'Purab ke thik ulta Paschim manta, isliye piche Paschim disha aita.',
  },
  'q-soc-d3': {
    question: 'Kagaz na naksha te upar likhla teer "N" hamesha kon disha batayinta?',
    options: ['Uttar (North)', 'Dakshin (South)', 'Purab (East)', 'Paschim (West)'],
    explanation: '"N" matlab North (Uttar), jo naksha te hamesha upar rakha manta.',
  },

  // SOCIAL STUDIES - soc-community-helpers
  'q-soc-c1': {
    question: 'Gaon na parivar, mai aani layka ke swasthya janch aani dawai te kaun madad kinta?',
    options: ['ASHA Swasthya Karyakarta', 'Bus conductor', 'Khilona banavna', 'Darzi'],
    explanation: 'ASHA didi mai, layka aani gaon na swasthya bachavne te bada kam kintan.',
  },
  'q-soc-c2': {
    question: 'Keda na marak aani jangli janvar ke gair-kanooni katav aani aag te kaun bachayinta?',
    options: ['Van Rakshak (Forest Guard)', 'Kumhar', 'Roti bechna', 'Lohar'],
    explanation: 'Van rakshak keda ghumke jeev na ghar aani marak ke aag te bachayintan.',
  },
  'q-soc-c3': {
    question: 'Kisan, guruji aani kumhar leka sab samuday madadgar kahe jaruri manta?',
    options: [
      'Har manva na hunar puro gaon ke chokhot jine te madad kinta',
      'Gaon te sirf ek kam jaruri',
      'Manva ke bhojan ya padhai nay lagti',
      'Koi milke kam nay kinta',
    ],
    explanation:
      'Sab imandar kam na samman aani sahyog karne te gaon aage badhta.',
  },

  // EVS - evs-ecosystems
  'q-evs-e1': {
    question: 'Madhumakhi aani titli aam aani kumhda phal ugane te bahun madad kintan?',
    options: [
      'Phool te phool parag le jake (Paragan)',
      'Dali katke',
      'Sab jar khake',
      'Nala sukhake',
    ],
    explanation:
      'Makhi aani titli ek phool te dusro phool parag pahunchake phal aani beej banayinta.',
  },
  'q-evs-e2': {
    question: 'Kon nana jeev matti dhila karke sukhla aaki ke upjau khatar te badalta?',
    options: ['Kenchua (Earthworm)', 'Cheel', 'Machhli', 'Mendhak'],
    explanation:
      'Kenchua matti te rasta banake marak na jar tak hawa aani yer pahunchayintan.',
  },
  'q-evs-e3': {
    question: 'Marak, pitta, keeda, yer aani matti na juda samuday ke bata kintan?',
    options: ['Paryavaran Tantra (Ecosystem)', 'Keyboard', 'Tikona', 'Bazar'],
    explanation:
      'Ecosystem jinda prakriti samuday manta jahan sab ek dusre ke sahara detan.',
  },

  // EVS - evs-composting-waste
  'q-evs-c1': {
    question: 'Sabzi chhilka aani sukhla aaki matti na gaddha te dalne te bata banta?',
    options: [
      'Prakritik Compost Khatar',
      'Plastic panni',
      'Kanch na botal',
      'Loha na keel',
    ],
    explanation:
      'Bhija sadna kachra prakritik roop te galne baad marak kiye badhiya khatar banta.',
  },
  'q-evs-c2': {
    question: 'Plastic panni khulla te kabhi kahe nay jalavna?',
    options: [
      'Plastic dhuan fefda, hawa aani matti ke nuksan kinta',
      'Isse barkha jaldi varta',
      'Wo madh banta',
      'Marak ke plastic dhuan pasand',
    ],
    explanation:
      'Plastic jalavne te jahrila dhuan nikalta; sukha plastic alag jama karna chahiye.',
  },
  'q-evs-c3': {
    question: 'Plastic kachra kam kiye bazar te kon thaila le jana sabse chokhot?',
    options: [
      'Bar-bar chalna kapda ya joot na thaila',
      'Das patli plastic panni',
      'Kagaz na tukda',
      'Koi thaila nay',
    ],
    explanation:
      'Majboot kapda thaila dhoke barso chalaya janta, isse plastic kachra ruktad.',
  },

  // EVS - evs-saving-water
  'q-evs-w1': {
    question: '"Barkha Yer Bachavna" (Rainwater Harvesting) matlab bata?',
    options: [
      'Garmi kiye barkha yer tank ya sokh-gaddha te jama karna',
      'Nala te kachra phekna',
      'Din bhar nalli khulla chhodna',
      'Kua paas mara katna',
    ],
    explanation:
      'Chhat aani jamin na pir yer jama karne te garmi bhar kua te yer rahta.',
  },
  'q-evs-w2': {
    question: 'Matti ke niche jamin bhitar prakritik roop te jama yer ke bata kintan?',
    options: ['Bhoomi Yer (Groundwater)', 'Badal bhaph', 'Khara samudra', 'Baraf'],
    explanation:
      'Pir na yer matti te sokhne baad bhoomi yer banke kua aani borewell bharta.',
  },
  'q-evs-w3': {
    question: 'Ghar aani sala te yer bachavna nittana chokhot aadat kon manta?',
    options: [
      'Kai dhoana baad turant nalli kaske band karna',
      'Rat bhar nalli tapakne dena',
      'Ek ghanta pipe te yer bahana',
      'Rasta te matka yer phekna',
    ],
    explanation:
      'Kam baad turant nalli band kiye roz kai litar yer bachta.',
  },

  // GK - gk-karnataka-rivers
  'q-gk-r1': {
    question: 'Karnataka te Kaveri nadi kahan te nikalti?',
    options: ['Kodagu te Talakaveri', 'Bengaluru sahar', 'Hampi', 'Bidar'],
    explanation: 'Kaveri nadi Kodagu jila na hariyal pahad Talakaveri te suru aita.',
  },
  'q-gk-r2': {
    question: 'Karnataka na kon hariyal pahad bhari barkha paake nadi ke yer dita?',
    options: ['Paschimi Ghat (Western Ghats)', 'Thar Marusthal', 'Arctic', 'Sahara'],
    explanation:
      'Paschimi Ghat na ghana keda barkha yer pakadke nadi ke bahta rakhtan.',
  },
  'q-gk-r3': {
    question: 'Kaveri alava Karnataka te bahne vali ek aur mukhya nadi kon manta?',
    options: ['Tungabhadra / Krishna', 'Nile', 'Amazon', 'Thames'],
    explanation:
      'Krishna aani Tungabhadra Karnataka na khet aani gaon ke yer dena mukhya nadi manta.',
  },

  // GK - gk-wildlife
  'q-gk-w1': {
    question: 'Karnataka na Rajya Pashu kon janvar manta?',
    options: ['Unt', 'Asian Hathi', 'Safed Bhalu', 'Giraffe'],
    explanation:
      'Asian Hathi Karnataka na rajya pashu manta jo Nagarhole aani Bandipur keda te rahta.',
  },
  'q-gk-w2': {
    question: 'Bharat na Rashtriya Pakshi (Pitta) kon manta?',
    options: ['Kauva', 'Mor (Peacock)', 'Kabutar', 'Gauraiya'],
    explanation: 'Mor Bharat na rashtriya pitta manta, aani Neelkantha Karnataka na rajya pitta.',
  },
  'q-gk-w3': {
    question: 'Karnataka na Rajya Mara kon khushbudar mara manta?',
    options: ['Chandan Mara (Sandalwood)', 'Seb mara', 'Devadar mara', 'Nagphani'],
    explanation: 'Khushbudar Chandan mara (Srigandha) Karnataka na rajya mara manta.',
  },

  // GK - gk-solar-energy
  'q-gk-s1': {
    question: 'Chhat na solar panel rat te gaon na ghar ke bahun madad kintan?',
    options: [
      'Bhitar lakdi jalayintan',
      'Din ki suraj urja battery te bharle rat te padhai batti jalta',
      'Ghar bhitar pir laatan',
      'Sirf barkha te kam kintan',
    ],
    explanation:
      'Solar panel din ki dhup te saaf bijli banake battery te bharintan rat ki padhai kiye.',
  },
  'q-gk-s2': {
    question: 'Suraj urja ke saaf aani kabhi na khatam hona urja kahe kintan?',
    options: [
      'Dhup te dhuan nay nikalta aani wo kabhi khatam nay aita',
      'Isme koyla aani diesel lagta',
      'Isme tez aavaj aita',
      'Isme keda lakdi lagti',
    ],
    explanation: 'Suraj urja roz ki dhup te bina hawa ganda kiye sidha milti.',
  },
  'q-gk-s3': {
    question: 'Suraj dubne baad batti jale iske liye din ki bijli kon yantra bhar ke rakhta?',
    options: ['Battery', 'Lakdi ki chhadi', 'Matti na matka', 'Kagaz pankha'],
    explanation:
      'Battery din ki suraj bijli jama rakhta jiste rat te batti aani pankha chalta.',
  },

  // COMPUTER BASICS - comp-parts
  'q-comp-p1': {
    question: 'Computer na kon bhag uske "dimag" leka kam karke aadesh chalayinta?',
    options: ['CPU (Central Processing Unit)', 'Mouse pad', 'Bijli tar', 'Table batti'],
    explanation: 'CPU computer na dimag manta jo har aadesh sochke pura kinta.',
  },
  'q-comp-p2': {
    question: 'TV parda leka dikhna aani chitra-akshar batavna computer bhag kon manta?',
    options: ['Monitor', 'Keyboard', 'Mouse', 'Speaker'],
    explanation: 'Monitor parda upar path, sabad aani chitra dikhayinta.',
  },
  'q-comp-p3': {
    question: 'Type kiye liye akshar aani sankhya button kon bhag te manta?',
    options: ['Keyboard', 'Monitor', 'Chhapai kagaz', 'Camera dhakkan'],
    explanation: 'Keyboard te akshar, ginti aani kam ke button manta type karne kiye.',
  },

  // COMPUTER BASICS - comp-keyboard-mouse
  'q-comp-k1': {
    question: 'Do sabad bich khali jagah chhodne kiye keyboard te lamba button kon manta?',
    options: ['Spacebar', 'Backspace', 'Escape', 'Shift'],
    explanation: 'Spacebar sabse lamba nichla button manta jo sabad bich jagah deta.',
  },
  'q-comp-k2': {
    question: 'Galti te likhla akshar pencil rubber leka mitane kiye kon button manta?',
    options: ['Backspace', 'Spacebar', 'Caps Lock', 'Tab'],
    explanation: 'Backspace dabavne te cursor ke bayan side likhla akshar mit janta.',
  },
  'q-comp-k3': {
    question: 'Folder upar mouse na bayan button do bar jaldi dabavle (Double-click) bata aita?',
    options: [
      'Folder khul janta',
      'Bijli band aita',
      'Keyboard mit janta',
      'Kuch nay aita',
    ],
    explanation: 'Ek click te chunav aita, do bar click te folder aani app khulta.',
  },

  // COMPUTER BASICS - comp-internet-safety
  'q-comp-i1': {
    question: 'Koi anjan phone ya message karke ghar na gupt OTP ya Password mange to bata karna?',
    options: [
      'Kabhi mat bataa — turant maa-baap ya guruji ke batavo',
      'Jor te OTP padhke sunavo',
      'Deewar te likh do',
      'Sab number te bhej do',
    ],
    explanation:
      'OTP aani Password parivar ki suraksha aani bank bachat bachayintan — anjan ke kabhi mat do.',
  },
  'q-comp-i2': {
    question: 'Vidyarthi kiye internet na upyogi aani surakshit kam kon manta?',
    options: [
      'Shala path padhna, sabad arth khojna aani mausam janna',
      'Anjan inam link dabana',
      'Anjan ke ghar pata dena',
      'Bank PIN batana',
    ],
    explanation: 'Internet path padhne, bhasi sikhne aani mausam dekhne te madad kinta.',
  },
  'q-comp-i3': {
    question: 'Computer ya phone te apna khata bachavne kiye gupt sabad ke bata kintan?',
    options: ['Password', 'Spacebar', 'Monitor', 'Nadi'],
    explanation: 'Password niiva digital khata kiye tala-chabi leka suraksha deta.',
  },
};

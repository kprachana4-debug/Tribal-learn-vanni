import type { QuizLanguageContent, SubjectId } from '../types/learning';

export interface QuizUiStrings {
  title: string;
  subtitle: string;
  aiCardBadge: string;
  aiCardDesc: string;
  subjectSelectAria: string;
  countSelectAria: string;
  questionsCountLabel: (n: number) => string;
  allSubjectsLabel: string;
  generateBtn: string;
  generatingBtn: string;
  offlineNotice: string;
  offlineAiError: string;
  apiFailedError: string;
  serverError: string;
  savedAiTitle: string;
  savedCountSuffix: string;
  questionsWord: string;
  lessonsWord: string;
  bestScore: string;
  lessonQuizPrompt: string;
  lessonQuizShort: (n: number) => string;
  startQuiz: string;
  mixedDesc: string;
  chooseAnother: string;
  questionWord: string;
  ofWord: string;
  correctFeedback: string;
  incorrectFeedback: string;
  nextQuestion: string;
  finishQuiz: string;
  resultsTitle: string;
  scoreLabel: string;
  encouragementHigh: string;
  encouragementLow: string;
  generateAnotherAi: string;
  tryAgain: string;
  correctTag: string;
  reviewTag: string;
  correctAnswerPrefix: string;
  ttsNote: string;
}

export const TRIBAL_SUBJECT_META: Record<
  'sat' | 'bhb',
  Record<SubjectId, { name: string; shortDesc: string }>
> = {
  sat: {
    science: {
      name: 'Vigyan (Science)',
      shortDesc: 'Dare-nari, dak chakkar, sapha nui dak, ar dharti katha.',
    },
    math: {
      name: 'Elkha (Math)',
      shortDesc: 'Hating bhag, hatia lekha, ar ato teb-mutha.',
    },
    english: {
      name: 'Ingraji (English)',
      shortDesc: 'Johar katha, nutum sabad, ar sadharan katha.',
    },
    kannada: {
      name: 'Kannada',
      shortDesc: 'Aksar, ato kahani-gatha, ar padhao sikha.',
    },
    social: {
      name: 'Samaj Vigyan',
      shortDesc: 'Ato Gram Panchayat, disha naksha, ar goro hor.',
    },
    evs: {
      name: 'Paribesh (EVS)',
      shortDesc: 'Tijo-poco, sara-khat, ar dak-dare bachao.',
    },
    gk: {
      name: 'Sadharan Gyan (GK)',
      shortDesc: 'Karnataka gada, rajya jiv-jantu, ar ber urja.',
    },
    computer: {
      name: 'Computer Sikha',
      shortDesc: 'Computer hissa, keyboard-mouse, ar safe internet.',
    },
  },
  bhb: {
    science: {
      name: 'Vigyan (Science)',
      shortDesc: 'Jhad-pan, pani chakkar, chhokhu pivanu pani, ane prakriti.',
    },
    math: {
      name: 'Ganit (Math)',
      shortDesc: 'Bhag-hissa, hat-bajar ginti, ane gam na aakar.',
    },
    english: {
      name: 'Angreji (English)',
      shortDesc: 'Roj na ram-ram, naam shabd, ane sada vakya.',
    },
    kannada: {
      name: 'Kannada',
      shortDesc: 'Swar-vyanjan, gam ni kahevat, ane varta vachavi.',
    },
    social: {
      name: 'Samaj Vigyan',
      shortDesc: 'Gam nu Gram Panchayat, disha naksho, ane madadgar loko.',
    },
    evs: {
      name: 'Paryavaran (EVS)',
      shortDesc: 'Khedut na jeev, kachra thi khatar, ane pani bachavu.',
    },
    gk: {
      name: 'Samanya Gyan (GK)',
      shortDesc: 'Karnataka nadi, prani-pakshi, ane suraj urja.',
    },
    computer: {
      name: 'Computer Sikha',
      shortDesc: 'Computer na bhag, keyboard-mouse, ane surakshit internet.',
    },
  },
};

export const TRIBAL_QUIZ_UI: Record<'sat' | 'bhb', QuizUiStrings> = {
  sat: {
    title: 'Abhyas Quiz (Santali)',
    subtitle: 'Santali te 8 visay ar path reyak offline quiz khelme ar ank nelme.',
    aiCardBadge: 'Nawa AI Quiz Banao-me',
    aiCardDesc:
      'Amag pasand visay te Santali te nawa saval banao-me ar turant abhyas-me.',
    subjectSelectAria: 'Quiz visay bachao-me',
    countSelectAria: 'Saval lekha',
    questionsCountLabel: (n: number) => `${n} Saval`,
    allSubjectsLabel: 'Joto Visay Misaasi Quiz',
    generateBtn: 'Nawa Quiz Banao-me',
    generatingBtn: 'Banao kana...',
    offlineNotice:
      'Am offline menama. Nawa AI quiz lagit internet jarur kana — latar reyak offline quiz khel-me.',
    offlineAiError:
      'Internet bang-a. Nawa AI quiz lagit internet jarur kana — latar reyak offline quiz abhyas-me.',
    apiFailedError:
      'Nawa AI saval bae banao dare-ada. Latar reyak offline quiz abhyas-me.',
    serverError:
      'Quiz server sangte bae jorao dare-ada. Latar reyak offline quiz abhyas-me.',
    savedAiTitle: 'Device re Banchao AI Quiz (Offline)',
    savedCountSuffix: 'banchao',
    questionsWord: 'Saval',
    lessonsWord: 'Path',
    bestScore: 'Boge Ank',
    lessonQuizPrompt: 'Path lekha quiz bachao-me:',
    lessonQuizShort: (n: number) => `${n} Saval →`,
    startQuiz: 'Quiz Ehop-me',
    mixedDesc: 'Joto 8 visay reyak saval mid sangte Santali te abhyas-me.',
    chooseAnother: 'Etag Visay Bachao-me',
    questionWord: 'Saval',
    ofWord: 're',
    correctFeedback: 'Sahi! Boge Ruar',
    incorrectFeedback: 'Boge Kuru-mutu! Nawa Nel-me',
    nextQuestion: 'Tayom Saval',
    finishQuiz: 'Inag Ank Nel-me',
    resultsTitle: 'Quiz Chaba-ena!',
    scoreLabel: 'Amag Ank',
    encouragementHigh: 'Adi boge! Am nawa katha adi boge te bujhau-keda.',
    encouragementLow:
      'Boge kuru-mutu! Path dohon te padhao-me ar dohra te khel-me.',
    generateAnotherAi: 'Ar-mid AI Quiz Banao-me',
    tryAgain: 'Dohra te Khel-me',
    correctTag: 'Sahi',
    reviewTag: 'Nel-me',
    correctAnswerPrefix: 'Sahi ruar:',
    ttsNote: 'Santali te ror banug-a — Santali te padhao-me ar ruar em-me.',
  },
  bhb: {
    title: 'Abhyas Quiz (Bhili)',
    subtitle: 'Bhili bhasha ma 8 visay ane path na quiz ramo ane tamara ank juo.',
    aiCardBadge: 'Navo AI Quiz Banavo',
    aiCardDesc:
      'Tamari pasand na visay ma Bhili bhasha ma nava saval banavo ane abhyas karo.',
    subjectSelectAria: 'Quiz visay pasand karo',
    countSelectAria: 'Saval ni sankhya',
    questionsCountLabel: (n: number) => `${n} Saval`,
    allSubjectsLabel: 'Badha Visay No Quiz',
    generateBtn: 'Navo Quiz Banavo',
    generatingBtn: 'Banavi rahyu chhe...',
    offlineNotice:
      'Tame offline chho. Navo AI quiz banavva internet joiye — niche na offline quiz ramo.',
    offlineAiError:
      'Internet nathi. Navo AI quiz mate internet joiye — niche bachavela offline quiz ramo.',
    apiFailedError:
      'Nava AI saval banavi shakaya nathi. Niche na offline quiz no abhyas karo.',
    serverError:
      'Quiz server sathe jodai shakyu nathi. Niche na offline quiz ramo.',
    savedAiTitle: 'Device ma Bachavela AI Quiz (Offline)',
    savedCountSuffix: 'bachavela',
    questionsWord: 'Saval',
    lessonsWord: 'Path',
    bestScore: 'Saru Ank',
    lessonQuizPrompt: 'Path pramane quiz pasand karo:',
    lessonQuizShort: (n: number) => `${n} Saval →`,
    startQuiz: 'Quiz Sharu Karo',
    mixedDesc: 'Badha 8 visay na saval ek sathe Bhili ma abhyas karo.',
    chooseAnother: 'Bijo Visay Pasand Karo',
    questionWord: 'Saval',
    ofWord: 'ma thi',
    correctFeedback: 'Shabash! Sacho Javab',
    incorrectFeedback: 'Sari Koshish! Ahiya Juo',
    nextQuestion: 'Agal No Saval',
    finishQuiz: 'Mara Ank Juo',
    resultsTitle: 'Quiz Puro Thayo!',
    scoreLabel: 'Tamara Ank',
    encouragementHigh: 'Khub saras! Tame aa visay khub sari rite samji lidho.',
    encouragementLow:
      'Sari koshish! Path fari thi vacho ane bijivar quiz ramo.',
    generateAnotherAi: 'Bijo Navo AI Quiz Banavo',
    tryAgain: 'Fari Thi Ramo',
    correctTag: 'Sachu',
    reviewTag: 'Sudharo',
    correctAnswerPrefix: 'Sacho javab:',
    ttsNote: 'Bhili bhasha ma aavaj vachvu hal nathi — Bhili ma vacho ane javab aapo.',
  },
};

export const SANTALI_QUIZ_TRANSLATIONS: Record<string, QuizLanguageContent> = {
  'q-sci-p1': {
    question:
      'Ber marsal te jomak teiyar lagit hariar dare reyak okoy hissa rasoi leka kami-a?',
    options: [
      'Rehet (Roots)',
      'Hariar Sakam (Green Leaves)',
      'Chalkom (Bark)',
      'Biji (Seeds)',
    ],
    explanation:
      'Hariar sakam re chlorophyll mena-a, ona ber marsal sap-kate dak ar hoy te dare lagit jomak teiyar-a.',
  },
  'q-sci-p2': {
    question: 'Ote khon dak do dare reyak okoy hissa nui-a?',
    options: [
      'Baha (Flowers)',
      'Jo (Fruits)',
      'Rehet (Roots)',
      'Janum (Thorns)',
    ],
    explanation:
      'Rehet ote bhitar senkate dak ar poshan dare reyak sakam habij idiy-a.',
  },
  'q-sci-p3': {
    question:
      'Manmi ar janwar sahed hatao lagit dare hoi re okoy sapha hoy arag-a?',
    options: [
      'Oxygen (Sapha Hoy)',
      'Dhua (Smoke)',
      'Dhuri (Dust)',
      'Bhaph (Steam)',
    ],
    explanation:
      'Jomak teiyar jokhec dare sapha oxygen hoi re arag-a, ona te ato hoy sapha tahena.',
  },
  'q-math-f1': {
    question:
      '4 gatik mid-ta pura ul barabar ko hating-khan, mid hor do tinak bhag-e nam-a?',
    options: ['1/2 (Adha)', '1/4 (Pon-bhag)', '3/4 (Pe bhag)', '2/1 (Bar pura)'],
    explanation:
      '1 pura jinish 4 barabar bhag re hating-khan, mid hor 4 khon 1 bhag (1/4) nam-a.',
  },
  'q-math-f2': {
    question:
      '1 ragi roti 2 barabar tukra kate 1 tukra jom-khan, tinak bhag jom-keda?',
    options: ['1/2 (Adha)', '1/4 (Pon-bhag)', '1/3 (Pe-bhag)', 'Pura (1)'],
    explanation: '2 barabar tukra khon 1 tukra do 1/2 ba adha metak-a.',
  },
  'q-math-f3': {
    question:
      'Tarbuj reyak 3/4 hating-bhag re latar reyak 4 lekha ched udug-a?',
    options: [
      'Pura jo tinak barabar tukra hoyena',
      'Bhitar re tinak biji mena-a',
      'Jo reyak dam',
      'Khachlak re tinak jo mena-a',
    ],
    explanation:
      'Latar reyak lekha udug-a je 1 pura jinish tinak barabar bhag re hating mena-a.',
  },
  'q-eng-g1': {
    question:
      'Setak 9 baje amag mastar sangte napam jokhec Ingraji te ched johar katha ror lagti?',
    options: ['Good morning', 'Good night', 'Goodbye', 'Good afternoon'],
    explanation:
      'Ber rakab khon tikin 12 baje habij "Good morning" menak-a.',
  },
  'q-eng-g2': {
    question:
      'Gatik am pencil-e em-am tayom okoy boge katha ror lagti?',
    options: ['Excuse me', 'Thank you', 'Good evening', 'Come here'],
    explanation:
      'Jahan hor goro-am khan sarhao lagit "Thank you" menak-a.',
  },
  'q-eng-g3': {
    question:
      'Dak koe jokhec niroi te okoy sabad lagao-a: "____, give me a glass of water"?',
    options: ['Please', 'Fast', 'No', 'Why'],
    explanation:
      '"Please" sabad lagao te katha adi boge ar manao leka bujhauk-a.',
  },
  'q-kan-p1': {
    question:
      'Kannada kahavat "Hani hani goodidare halla" ched sikhau-abona?',
    options: [
      'Dinam katic-katic kuru-mutu te marang jitau namok-a',
      'Dak alo-m nuiya',
      'Jari jokhec bahare alo-m senog-a',
      'Sombar iskul alo-m senog-a',
    ],
    explanation:
      'Chita-chita jari dak milau kate gada banauk leka, dinam katic abhyas te marang gyan hoyok-a.',
  },
  'q-kan-p2': {
    question:
      'Khet re sacha mehnat te boge phal namok-a men-kate okoy kahavat ror-a?',
    options: [
      'Kai kesaraadare baayi mosaru',
      'Betta agedhu ili hididanthe',
      'Kuniyalaaradavanu nela donku endha',
      'Ati aase gatigedu',
    ],
    explanation:
      '"Kai kesaraadare baayi mosaru" khet re kisan koag mehnat sarhao-a.',
  },
  'q-kan-p3': {
    question:
      'Marang hor khon hec-akan gyan reyak katic katha Kannada te ched metak-a?',
    options: ['Gaade Maatu (Kahavat)', 'Lekkha (Elkha)', 'Chitra (Naksha)', 'Gante (Ghanta)'],
    explanation:
      'Gaade Maatu mena-khan boge sikhau katha kom sabad te ror.',
  },
  'q-soc-g1': {
    question: 'Bharat re ato manmi bachao-akad local ato sarkar ched metak-a?',
    options: ['Grama Panchayat', 'Rail Station', 'Dak Baksa', 'Hawai Adda'],
    explanation: 'Grama Panchayat do ato level reyak aabo sarkar kana.',
  },
  'q-soc-g2': {
    question:
      'Ato reyak dak, dahar ar iskul jaruri katha bichar lagit joto ato hor okare ko jarwak-a?',
    options: [
      'Grama Sabha baisi',
      'Bus adda re ekla',
      'Gahan bir bhitar re',
      'Rail gadi re',
    ],
    explanation:
      'Grama Sabha re ato hor mid sangte jarwakate jaruri kami ko bichar-a.',
  },
  'q-soc-g3': {
    question: 'Nokoy mod re okoy kami Grama Panchayat sambhao-a?',
    options: [
      'Ato nui dak nal, dahar ar kulhi bati',
      'Samundar jahaj',
      'Aakas rocket',
      'Nijor TV khel',
    ],
    explanation:
      'Grama Panchayat ato reyak nui dak, dahar, nali ar bati sambhao-a.',
  },
  'q-evs-e1': {
    question:
      'Ul ar kahnda dare re jo janao lagit neli ar pipirij ched leka goro-a?',
    options: [
      'Baha khon baha re parag idi-kate (Pollination)',
      'Dar mag-kate',
      'Rehet jom-kate',
      'Gada anjed-kate',
    ],
    explanation:
      'Neli ar pipirij mid baha khon etag baha re parag ko idiy-a, ona te jo ar biji hoyok-a.',
  },
  'q-evs-e2': {
    question:
      'Ote hasa naram kate rohor sakam saba-khat banau re okoy katic jiv goro-a?',
    options: ['Lendek (Earthworm)', 'Kurit (Eagle)', 'Hako (Fish)', 'Rote (Frog)'],
    explanation:
      'Lendek hasa bhitar senkate hasa naram-a jemon rehet re dak ar hoy bolok-a.',
  },
  'q-evs-e3': {
    question:
      'Dare, chenre, tijo, dak ar hasa jorao akan jiv samaj do ched metak-a?',
    options: ['Ecosystem (Paribesh Bebostha)', 'Keyboard', 'Triangle', 'Hatia'],
    explanation:
      'Ecosystem re dare, janwar, hasa ar dak mid-etag ke goro-a.',
  },
  'q-gk-r1': {
    question: 'Karnataka re Kaveri gada okare khon odok-akan-a?',
    options: [
      'Kodagu reyak Talakaveri',
      'Bengaluru Sahar',
      'Hampi',
      'Bidar',
    ],
    explanation:
      'Kaveri gada Kodagu jila reyak hariar buru Talakaveri khon odok-akan-a.',
  },
  'q-gk-r2': {
    question:
      'Karnataka re adim jari namkate gada re dak emok hariar buru mala okoy kana?',
    options: ['Western Ghats', 'Thar Marubhumi', 'Arctic', 'Sahara'],
    explanation:
      'Western Ghats bir jari dak sap-kate Karnataka gada re dak doho-a.',
  },
  'q-gk-r3': {
    question:
      'Kaveri chada Karnataka re lingi-kana etag marang gada okoy kana?',
    options: ['Tungabhadra / Krishna', 'Nile', 'Amazon', 'Thames'],
    explanation:
      'Krishna ar Tungabhadra Karnataka reyak chas ar ato lagit marang gada kana.',
  },
  'q-comp-p1': {
    question:
      'Computer reyak okoy hissa "hataw" (brain) leka kami-a ar hukum chalao-a?',
    options: [
      'CPU (Central Processing Unit)',
      'Mouse pad',
      'Bijli tar',
      'Mej bati',
    ],
    explanation:
      'CPU computer reyak main hataw kana je joto hisab ar hukum pura-a.',
  },
  'q-comp-p2': {
    question:
      'TV parda leka nelok ar chobi-akshar udug computer hissa ched metak-a?',
    options: ['Monitor', 'Keyboard', 'Mouse', 'Speaker'],
    explanation: 'Monitor parda re path, akshar ar chobi udug-a.',
  },
  'q-comp-p3': {
    question:
      'Akshar ar lekha tipe lagit button menak hissa okoy kana?',
    options: ['Keyboard', 'Monitor', 'Kagaj', 'Camera dhakna'],
    explanation: 'Keyboard re akshar ar lekha button mena-a type lagit.',
  },
};

export const BHILI_QUIZ_TRANSLATIONS: Record<string, QuizLanguageContent> = {
  'q-sci-p1': {
    question:
      'Suraj na ujas thi khavanu banavva mate lila jhad no kayo bhag rasoda jevu kam kare chhe?',
    options: [
      'Mul (Roots)',
      'Lila Pan (Green Leaves)',
      'Chhal (Bark)',
      'Biya (Seeds)',
    ],
    explanation:
      'Lila pan ma chlorophyll hoy chhe, je suraj na ujas thi pani ane hava bhega karine jhad mate khavanu banave chhe.',
  },
  'q-sci-p2': {
    question: 'Jamin ma thi pani jhad no kayo bhag pive chhe?',
    options: ['Phul (Flowers)', 'Fal (Fruits)', 'Mul (Roots)', 'Kanta (Thorns)'],
    explanation:
      'Mul jamin ma unda jaine pani ane poshan pan sudhi pahonchade chhe.',
  },
  'q-sci-p3': {
    question:
      'Manas ane janvar ne shwas leva mate jhad hava ma kayo chokho vayu chhode chhe?',
    options: ['Oxygen', 'Dhumado', 'Dhul', 'Varal'],
    explanation:
      'Khavanu banavta samaye jhad chokho oxygen hava ma chhode chhe jethi gam ni hava shuddha rahe chhe.',
  },
  'q-math-f1': {
    question:
      'Jo 4 bhaibando 1 aakhi keri barabar bhage vahanche, to darek ne ketlo bhag male?',
    options: ['1/2 (Adadhu)', '1/4 (Chotho bhag)', '3/4 (Tran chauthai)', '2/1 (Be aakha)'],
    explanation:
      '1 aakhi vastu ne 4 barabar tukda karta darek ne 4 ma thi 1 bhag (1/4) male.',
  },
  'q-math-f2': {
    question:
      'Tame 1 ragi no rotlo 2 barabar tukda karine 1 tukdo khao, to tame ketlo bhag khadho?',
    options: ['1/2 (Adadho)', '1/4 (Chotho bhag)', '1/3 (Trijo bhag)', 'Aakho (1)'],
    explanation: '2 barabar tukda ma thi 1 tukdo etle 1/2 athva adadho bhag.',
  },
  'q-math-f3': {
    question:
      'Tarbuj na 3/4 bhag ma niche lakheli sankhya 4 shu batave chhe?',
    options: [
      'Aakha fal na kul ketla barabar tukda karya chhe',
      'Andar ketla biya chhe',
      'Fal no bhav',
      'Tokri ma ketla fal chhe',
    ],
    explanation:
      'Niche ni sankhya batave chhe ke ek aakhi vastu na kul ketla barabar bhag karya chhe.',
  },
  'q-eng-g1': {
    question:
      'Savar na 9 vage tamara shikshak ne malo tyare Angreji ma shu bolvu joiye?',
    options: ['Good morning', 'Good night', 'Goodbye', 'Good afternoon'],
    explanation:
      'Savar thi bapor na 12 vagya sudhi "Good morning" kahevay chhe.',
  },
  'q-eng-g2': {
    question:
      'Bhaibandh tamne pencil aape tyare pachi tamare kayu vinay vachan bolvu joiye?',
    options: ['Excuse me', 'Thank you', 'Good evening', 'Come here'],
    explanation:
      'Koi madad kare tyare aabhar manva mate "Thank you" kahevay chhe.',
  },
  'q-eng-g3': {
    question:
      'Pani mangva mate kayu vinamra shabd vapray: "____, give me a glass of water"?',
    options: ['Please', 'Fast', 'No', 'Why'],
    explanation:
      '"Please" shabd mukva thi aapni vinanti mithi ane adarvali lage chhe.',
  },
  'q-kan-p1': {
    question:
      'Kannada kahevat "Hani hani goodidare halla" aapnne shu shikhve chhe?',
    options: [
      'Roj ni nani koshish bhegi thaine moti safalta aape chhe',
      'Pani na pivo',
      'Varsad ma bahar na jao',
      'Somvare nishale na jao',
    ],
    explanation:
      'Varsad na nana tipa bhega thaine nadi bane tem roj thodu shikhva thi motu gyan bane chhe.',
  },
  'q-kan-p2': {
    question:
      'Kheti ni sachi mahenat thi saru fal male chhe em kai kahevat batave chhe?',
    options: [
      'Kai kesaraadare baayi mosaru',
      'Betta agedhu ili hididanthe',
      'Kuniyalaaradavanu nela donku endha',
      'Ati aase gatigedu',
    ],
    explanation:
      '"Kai kesaraadare baayi mosaru" khedut ni sachi mahenat nu samman kare chhe.',
  },
  'q-kan-p3': {
    question:
      'Vadiloko thi chali aaveli dahpan ni nani vaat ne Kannada ma shu kahevay?',
    options: ['Gaade Maatu (Kahevat)', 'Lekkha (Ganit)', 'Chitra', 'Gante'],
    explanation:
      'Gaade Maatu etle thoda shabdo ma jivan no moto sandesh aapti kahevat.',
  },
  'q-soc-g1': {
    question: 'Bharat ma gam na loko thi chuntayeli sthanik gam sabha ne shu kahevay?',
    options: ['Grama Panchayat', 'Railway Station', 'Post Box', 'Airport'],
    explanation: 'Grama Panchayat gam star ni aapni sthanik sarkar chhe.',
  },
  'q-soc-g2': {
    question:
      'Gam na pani, rasta ane nishal ni jaruriyat par badha gamloko ek sathe kya charcha kare chhe?',
    options: ['Grama Sabha baithak', 'Bus stand par ekla', 'Gad jangal ma', 'Train ma'],
    explanation:
      'Grama Sabha ma gam na badha loko bhega thaine gam na kam ni charcha kare chhe.',
  },
  'q-soc-g3': {
    question: 'Aa ma thi kai seva Grama Panchayat sambhale chhe?',
    options: [
      'Gam na pivanu pani, rasta ane rasta ni light',
      'Dariya na jahaj',
      'Aakash rocket',
      'Khangi TV show',
    ],
    explanation:
      'Grama Panchayat gam na pani, rasta, gatar ane street light nu dhyan rakhe chhe.',
  },
  'q-evs-e1': {
    question:
      'Keri ane kolu na jhad par fal ugadva madhmakhi ane patangiyu shu madad kare chhe?',
    options: [
      'Phul thi phul par parag lai jaine (Pollination)',
      'Dal kapi nakhine',
      'Mul khaine',
      'Nadi sukvine',
    ],
    explanation:
      'Madhmakhi ek phul thi bija phul par parag pahonchade chhe jethi fal ane biya bane chhe.',
  },
  'q-evs-e2': {
    question:
      'Jamin ni matti pochhi karine suka pan nu khatar banavva kayu nanu jeev madad kare chhe?',
    options: ['Alasiyu (Earthworm)', 'Samdi (Eagle)', 'Machhli (Fish)', 'Dedko (Frog)'],
    explanation:
      'Alasiyu matti ma rasta banave chhe jethi jhad na mul sudhi hava ane pani saralata thi pahonche.',
  },
  'q-evs-e3': {
    question:
      'Jhad, pakshi, jeev, pani ane matti na ekbija sathe jodayela samuh ne shu kahevay?',
    options: ['Ecosystem (Paryavaran Vyavastha)', 'Keyboard', 'Trikon', 'Bajar'],
    explanation:
      'Ecosystem ma vanaspati, prani, matti ane pani ekbija ne aadhar aape chhe.',
  },
  'q-gk-r1': {
    question: 'Karnataka ma Kaveri nadi kya thi nikle chhe?',
    options: ['Kodagu ma Talakaveri', 'Bengaluru Shahar', 'Hampi', 'Bidar'],
    explanation:
      'Kaveri nadi Kodagu jilla ni lili tekri Talakaveri ma thi shuru thay chhe.',
  },
  'q-gk-r2': {
    question:
      'Karnataka ma bhari varsad melvine nadio ne pani aapnar lili pahad ni harimala kai chhe?',
    options: ['Western Ghats', 'Thar Ran', 'Arctic', 'Sahara'],
    explanation:
      'Western Ghats na jangalo varsad nu pani rokine Karnataka ni nadio ne jivant rakhe chhe.',
  },
  'q-gk-r3': {
    question:
      'Kaveri sivay Karnataka ma vaheti biji moti nadi kai chhe?',
    options: ['Tungabhadra / Krishna', 'Nile', 'Amazon', 'Thames'],
    explanation:
      'Krishna ane Tungabhadra Karnataka ni kheti ane gamo ne pani aapnar mukhya nadio chhe.',
  },
  'q-comp-p1': {
    question:
      'Computer no kayo bhag tena "magaj" (brain) tarike kam kare chhe ane suchna chale chhe?',
    options: ['CPU (Central Processing Unit)', 'Mouse pad', 'Vijli tar', 'Table lamp'],
    explanation:
      'CPU computer nu magaj chhe je darek ganatri ane hukum chalave chhe.',
  },
  'q-comp-p2': {
    question:
      'TV na parda jevu dekhatu ane chitra-akshar batavtu computer nu ang kayu chhe?',
    options: ['Monitor', 'Keyboard', 'Mouse', 'Speaker'],
    explanation: 'Monitor parda par path, lakhan ane chitra batave chhe.',
  },
  'q-comp-p3': {
    question:
      'Akshar ane ank type karva mate button valo bhag kayo chhe?',
    options: ['Keyboard', 'Monitor', 'Kagaj', 'Camera cover'],
    explanation: 'Keyboard par akshar ane number na button hoy chhe lakhva mate.',
  },
};

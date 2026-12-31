// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Class 1–5 Syllabus Overview & Moral Stories
// ============================================================================

export const CLASSES = [
  { num: 1, labelEn: 'Class 1', labelTe: '1వ తరగతి', ageEn: 'Age 5–6', ageTe: '5–6 సం.', themeEn: 'First Wonders', themeTe: 'తొలి అడుగులు' },
  { num: 2, labelEn: 'Class 2', labelTe: '2వ తరగతి', ageEn: 'Age 6–7', ageTe: '6–7 సం.', themeEn: 'Word & Number Play', themeTe: 'పదాలు & సంఖ్యల ఆట' },
  { num: 3, labelEn: 'Class 3', labelTe: '3వ తరగతి', ageEn: 'Age 7–8', ageTe: '7–8 సం.', themeEn: 'Curious Builders', themeTe: 'ఆసక్తికర నిర్మాతలు' },
  { num: 4, labelEn: 'Class 4', labelTe: '4వ తరగతి', ageEn: 'Age 8–9', ageTe: '8–9 సం.', themeEn: 'Smart Explorers', themeTe: 'చురుకైన అన్వేషకులు' },
  { num: 5, labelEn: 'Class 5', labelTe: '5వ తరగతి', ageEn: 'Age 9–10', ageTe: '9–10 సం.', themeEn: 'Young Scholars', themeTe: 'బాల మేధావులు' },
];

export const SUBJECT_META = {
  telugu: {
    id: 'telugu',
    titleEn: 'Telugu',
    titleTe: 'తెలుగు',
    image: 'assets/images/subject-telugu.jpg',
    descEn: 'Trace vowels & consonants, spin Gunintalu magic tiles, build Ottulu words, and enjoy moral stories.',
    descTe: 'అచ్చులు, హల్లులు దిద్దండి, గుణింతాల మాయా చక్రం తిప్పండి, ఒత్తు పదాలు మరియు నీతి కథలు నేర్చుకోండి.',
    preview: {
      1: ['అచ్చులు (Vowels)', 'పలక దిద్దడం', 'చిత్ర పదాలు'],
      2: ['హల్లులు', 'గుణింతాలు', 'సరళ పదాలు'],
      3: ['ఒత్తులు', 'ఏకవచనం–బహువచనం', 'నీతి కథలు'],
      4: ['వ్యతిరేక పదాలు', 'సమానార్థక పదాలు', 'సుమతి శతకం'],
      5: ['కాలాలు (Tenses)', 'భాషా భాగాలు', 'వ్యాస రచన'],
    },
  },
  english: {
    id: 'english',
    titleEn: 'English',
    titleTe: 'ఇంగ్లీష్',
    image: 'assets/images/subject-english.jpg',
    descEn: 'Blend phonics sounds, jump the cat with prepositions, travel through tenses, and read storybooks.',
    descTe: 'ఫోనిక్స్ శబ్దాలు కలపండి, పిల్లి ఆటతో ప్రిపోజిషన్స్, కాలాలు మరియు ఆసక్తికర కథలు నేర్చుకోండి.',
    preview: {
      1: ['A–Z Sounds', 'Phonics Blender', 'Sight Words'],
      2: ['Nouns & Verbs', 'Singular–Plural', 'Short Stories'],
      3: ['Prepositions Lab', 'Articles a/an/the', 'Adjectives'],
      4: ['Tenses Time Machine', 'Conjunctions', 'Synonyms'],
      5: ['Active & Passive', 'Parts of Speech', 'Idioms'],
    },
  },
  maths: {
    id: 'maths',
    titleEn: 'Maths',
    titleTe: 'గణితం',
    image: 'assets/images/subject-maths.jpg',
    descEn: 'Hop a frog on the number line, build place value blocks, slice fraction pizzas, and measure gardens.',
    descTe: 'సంఖ్యారేఖపై కప్ప గెంతు, స్థాన విలువల దిమ్మలు, భిన్నాల పిజ్జా మరియు కొలతల తోటలో ఆడుకోండి.',
    preview: {
      1: ['Counting 1–20', 'Frog Number Line', '2D Shapes'],
      2: ['Place Value', 'Skip Counting', 'Coins & Notes'],
      3: ['Times Arrays', 'Clock Reader', 'Division Share'],
      4: ['Fraction Pizza', 'Area & Perimeter', 'Angles'],
      5: ['Decimals & %', '3D Shapes', 'LCM & Bar Charts'],
    },
  },
};

export const MORAL_STORIES = [
  {
    id: 'thirsty-crow',
    image: 'assets/images/story-thirsty-crow.jpg',
    titleEn: 'The Thirsty Crow',
    titleTe: 'దాహార్తి కాకి',
    classes: 'Classes 1–3',
    lines: [
      {
        en: 'One hot summer afternoon, a thirsty crow flew over the village looking for water.',
        te: 'ఒక ఎండ రోజు మధ్యాహ్నం, దాహంతో ఉన్న ఒక కాకి నీళ్ల కోసం ఊరంతా తిరిగింది.',
      },
      {
        en: 'At last, it saw a clay pot near a neem tree — but the water was very low at the bottom!',
        te: 'చివరికి వేప చెట్టు కింద ఒక మట్టి కుండ కనిపించింది — కానీ నీళ్లు చాలా అడుగున ఉన్నాయి!',
      },
      {
        en: 'The clever crow noticed small pebbles nearby. One by one, it dropped them into the pot.',
        te: 'తెలివైన కాకి పక్కనే ఉన్న చిన్న గులకరాళ్లను చూసి, ఒక్కొక్కటిగా కుండలో వేసింది.',
      },
      {
        en: 'Splash! Splash! The water rose higher and higher until the crow drank happily and flew away.',
        te: 'టప్! టప్! నీళ్లు పైకి రావడంతో కాకి హాయిగా నీళ్లు తాగి ఆకాశంలోకి ఎగిరిపోయింది.',
      },
    ],
    moralEn: 'Where there is a will, there is a way.',
    moralTe: 'ఉపాయం ఉంటే అపాయం తొలగిపోతుంది. (మనస్సు ఉంటే మార్గం ఉంటుంది.)',
  },
  {
    id: 'clever-rabbit',
    image: 'assets/images/story-clever-rabbit.jpg',
    titleEn: 'The Clever Rabbit & The Lion',
    titleTe: 'తెలివైన కుందేలు – సింహం',
    classes: 'Classes 2–5',
    lines: [
      {
        en: 'In a green forest, a proud lion frightened all the animals every single day.',
        te: 'ఒక పచ్చని అడవిలో, అహంకారి అయిన సింహం రోజూ అన్ని జంతువులను భయపెట్టేది.',
      },
      {
        en: 'One morning, a tiny white rabbit walked calmly toward the lion with a clever plan.',
        te: 'ఒక రోజు ఉదయం, ఒక చిన్న తెల్ల కుందేలు గొప్ప ఉపాయంతో సింహం దగ్గరికి వెళ్లింది.',
      },
      {
        en: 'The rabbit led the lion to a deep stone well and said, "Another lion is hiding inside!"',
        te: 'కుందేలు సింహాన్ని ఒక బావి దగ్గరికి తీసుకెళ్లి, "లోపల మరో సింహం దాక్కుంది!" అని చెప్పింది.',
      },
      {
        en: 'When the lion saw its own reflection in the shimmering water, it jumped in — and the forest cheered!',
        te: 'బావి నీటిలో తన నీడనే చూసుకున్న సింహం కోపంతో దూకడంతో, అడవిలోని జంతువులన్నీ సంతోషించాయి!',
      },
    ],
    moralEn: 'Wisdom is stronger than brute strength.',
    moralTe: 'బలం కంటే బుద్ధి బలమైనది.',
  },
  {
    id: 'ant-dove',
    image: 'assets/images/story-ant-dove.jpg',
    titleEn: 'The Ant and the Dove',
    titleTe: 'చీమ – పావురం',
    classes: 'Classes 1–4',
    lines: [
      {
        en: 'A tiny ant slipped into a sparkling stream and cried for help as the water carried it away.',
        te: 'ఒక చిన్న చీమ జారి సెలయేటిలో పడిపోయి, రక్షించమని కేకలు వేసింది.',
      },
      {
        en: 'A kind white dove perched on a branch quickly plucked a green leaf and dropped it beside the ant.',
        te: 'చెట్టుపై ఉన్న దయగల తెల్ల పావురం వెంటనే ఒక ఆకును కోసి చీమ పక్కన వేసింది.',
      },
      {
        en: 'The ant climbed onto the leaf like a little boat and floated safely back to the mossy bank.',
        te: 'చీమ ఆ ఆకుపై పడవలా ఎక్కి క్షేమంగా ఒడ్డుకు చేరింది.',
      },
      {
        en: 'Days later, when a hunter aimed at the dove, the ant bit his foot — saving its dear friend!',
        te: 'కొన్ని రోజులకు ఒక వేటగాడు పావురాన్ని చూసి గురిపెట్టగా, చీమ అతని కాలిని కుట్టి తన మిత్రుడిని కాపాడింది!',
      },
    ],
    moralEn: 'One good turn deserves another.',
    moralTe: 'ఉపకారానికి ప్రత్యుపకారం చేయాలి.',
  },
];

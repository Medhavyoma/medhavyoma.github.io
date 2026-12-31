// ============================================================================
// Medhavyoma (మేధావ్యోమ) — English Curriculum Data (Classes 1–5)
// ============================================================================

export const ENGLISH_ALPHABET = [
  { letter: 'A', sound: 'æ (ah)', word: 'Apple', wordTe: 'ఆపిల్', emoji: '🍎' },
  { letter: 'B', sound: 'buh', word: 'Ball', wordTe: 'బంతి', emoji: '⚽' },
  { letter: 'C', sound: 'kuh', word: 'Cat', wordTe: 'పిల్లి', emoji: '🐱' },
  { letter: 'D', sound: 'duh', word: 'Duck', wordTe: 'బాతు', emoji: '🦆' },
  { letter: 'E', sound: 'eh', word: 'Elephant', wordTe: 'ఏనుగు', emoji: '🐘' },
  { letter: 'F', sound: 'fuh', word: 'Fish', wordTe: 'చేప', emoji: '🐟' },
  { letter: 'G', sound: 'guh', word: 'Grapes', wordTe: 'ద్రాక్ష', emoji: '🍇' },
  { letter: 'H', sound: 'huh', word: 'House', wordTe: 'ఇల్లు', emoji: '🏠' },
  { letter: 'I', sound: 'ih', word: 'Igloo', wordTe: 'మంచు ఇల్లు', emoji: '🧊' },
  { letter: 'J', sound: 'juh', word: 'Jug', wordTe: 'కూజా', emoji: '🫗' },
  { letter: 'K', sound: 'kuh', word: 'Kite', wordTe: 'గాలిపటం', emoji: '🪁' },
  { letter: 'L', sound: 'luh', word: 'Lion', wordTe: 'సింహం', emoji: '🦁' },
  { letter: 'M', sound: 'muh', word: 'Mango', wordTe: 'మామిడి', emoji: '🥭' },
  { letter: 'N', sound: 'nuh', word: 'Nest', wordTe: 'గూడు', emoji: '🪺' },
  { letter: 'O', sound: 'aw', word: 'Owl', wordTe: 'గుడ్లగూబ', emoji: '🦉' },
  { letter: 'P', sound: 'puh', word: 'Parrot', wordTe: 'చిలుక', emoji: '🦜' },
  { letter: 'Q', sound: 'kwuh', word: 'Queen', wordTe: 'రాణి', emoji: '👑' },
  { letter: 'R', sound: 'ruh', word: 'Rainbow', wordTe: 'ఇంద్రధనుస్సు', emoji: '🌈' },
  { letter: 'S', sound: 'sss', word: 'Sun', wordTe: 'సూర్యుడు', emoji: '☀️' },
  { letter: 'T', sound: 'tuh', word: 'Tree', wordTe: 'చెట్టు', emoji: '🌳' },
  { letter: 'U', sound: 'uh', word: 'Umbrella', wordTe: 'గొడుగు', emoji: '☂️' },
  { letter: 'V', sound: 'vuh', word: 'Van', wordTe: 'వ్యాన్', emoji: '🚐' },
  { letter: 'W', sound: 'wuh', word: 'Whale', wordTe: 'తిమింగలం', emoji: '🐳' },
  { letter: 'X', sound: 'ks', word: 'Xylophone', wordTe: 'సంగీత వాయిద్యం', emoji: '🎼' },
  { letter: 'Y', sound: 'yuh', word: 'Yak', wordTe: 'జడల బర్రె', emoji: '🐃' },
  { letter: 'Z', sound: 'zzz', word: 'Zebra', wordTe: 'జీబ్రా', emoji: '🦓' },
];

export const PHONICS_WORDS = [
  { letters: ['C', 'A', 'T'], word: 'CAT', te: 'పిల్లి', emoji: '🐱', family: '-at' },
  { letters: ['B', 'A', 'T'], word: 'BAT', te: 'గబ్బిలం / బ్యాట్', emoji: '🦇', family: '-at' },
  { letters: ['H', 'A', 'T'], word: 'HAT', te: 'టోపీ', emoji: '👒', family: '-at' },
  { letters: ['P', 'A', 'N'], word: 'PAN', te: 'పెనం', emoji: '🍳', family: '-an' },
  { letters: ['V', 'A', 'N'], word: 'VAN', te: 'వ్యాన్', emoji: '🚐', family: '-an' },
  { letters: ['P', 'I', 'G'], word: 'PIG', te: 'పంది', emoji: '🐷', family: '-ig' },
  { letters: ['D', 'O', 'G'], word: 'DOG', te: 'కుక్క', emoji: '🐶', family: '-og' },
  { letters: ['F', 'R', 'O', 'G'], word: 'FROG', te: 'కప్ప', emoji: '🐸', family: '-og' },
  { letters: ['S', 'U', 'N'], word: 'SUN', te: 'సూర్యుడు', emoji: '☀️', family: '-un' },
  { letters: ['B', 'U', 'S'], word: 'BUS', te: 'బస్సు', emoji: '🚌', family: '-us' },
  { letters: ['C', 'U', 'P'], word: 'CUP', te: 'కప్పు', emoji: '☕', family: '-up' },
  { letters: ['B', 'E', 'D'], word: 'BED', te: 'మంచం', emoji: '🛏️', family: '-ed' },
];

export const PREPOSITIONS_SCENE = [
  { id: 'on', label: 'ON', te: 'పైన', sentence: 'The cat is ON the box.', teSentence: 'పిల్లి పెట్టె పైన ఉంది.', x: 132, y: 54, z: 3 },
  { id: 'in', label: 'IN', te: 'లోపల', sentence: 'The cat is IN the box.', teSentence: 'పిల్లి పెట్టె లోపల ఉంది.', x: 132, y: 92, z: 1 },
  { id: 'under', label: 'UNDER', te: 'కింద', sentence: 'The cat is UNDER the box.', teSentence: 'పిల్లి పెట్టె కింద ఉంది.', x: 132, y: 158, z: 0 },
  { id: 'beside', label: 'BESIDE', te: 'పక్కన', sentence: 'The cat is BESIDE the box.', teSentence: 'పిల్లి పెట్టె పక్కన ఉంది.', x: 46, y: 120, z: 3 },
  { id: 'behind', label: 'BEHIND', te: 'వెనుక', sentence: 'The cat is BEHIND the box.', teSentence: 'పిల్లి పెట్టె వెనుక ఉంది.', x: 170, y: 98, z: 0 },
  { id: 'above', label: 'ABOVE', te: 'పైభాగంలో', sentence: 'The cat jumps ABOVE the box.', teSentence: 'పిల్లి పెట్టెకు పైభాగంలో ఉంది.', x: 132, y: 14, z: 3 },
];

export const TENSES_TIMELINE = [
  {
    id: 'past',
    label: 'Past (జరిగిన కాలం)',
    marker: 'Yesterday (నిన్న)',
    sentence: 'Ananya painted a rainbow.',
    te: 'అనన్య నిన్న ఇంద్రధనుస్సు గీసింది.',
    verb: 'painted',
    emoji: '⏪',
  },
  {
    id: 'present',
    label: 'Present (వర్తమానం)',
    marker: 'Today / Now (ఇప్పుడు)',
    sentence: 'Ananya is painting a rainbow.',
    te: 'అనన్య ఇప్పుడు ఇంద్రధనుస్సు గీస్తోంది.',
    verb: 'is painting',
    emoji: '▶️',
  },
  {
    id: 'future',
    label: 'Future (భవిష్యత్)',
    marker: 'Tomorrow (రేపు)',
    sentence: 'Ananya will paint a rainbow.',
    te: 'అనన్య రేపు ఇంద్రధనుస్సు గీస్తుంది.',
    verb: 'will paint',
    emoji: '⏩',
  },
];

export const VOICE_EXAMPLES = [
  {
    active: { s: 'Raju', v: 'reads', o: 'a book' },
    passive: { s: 'A book', v: 'is read by', o: 'Raju' },
    te: 'రాజు పుస్తకం చదువుతాడు ↔ పుస్తకం రాజుచేత చదవబడుతుంది',
  },
  {
    active: { s: 'The crow', v: 'dropped', o: 'pebbles' },
    passive: { s: 'Pebbles', v: 'were dropped by', o: 'the crow' },
    te: 'కాకి గులకరాళ్లను వేసింది ↔ గులకరాళ్లు కాకిచేత వేయబడ్డాయి',
  },
  {
    active: { s: 'Sita', v: 'waters', o: 'the plants' },
    passive: { s: 'The plants', v: 'are watered by', o: 'Sita' },
    te: 'సీత మొక్కలకు నీళ్లు పోస్తుంది ↔ మొక్కలకు సీతచేత నీళ్లు పోయబడతాయి',
  },
];

export const ENGLISH_BY_CLASS = {
  1: {
    lessons: [
      { titleEn: 'Alphabet & Letter Sounds', titleTe: 'A–Z అక్షరాలు & శబ్దాలు', descEn: 'Flip illustrated A–Z cards and hear both the letter and word.', descTe: 'బొమ్మల కార్డులు తిప్పి ప్రతి అక్షర శబ్దాన్ని వినండి.', example: 'A → Apple • K → Kite • M → Mango' },
      { titleEn: 'Phonics Word Blender', titleTe: 'శబ్దాల కలయిక', descEn: 'Tap letter tiles to watch sounds bounce and merge into a real word!', descTe: 'అక్షరాలను కలిపి కొత్త ఇంగ్లీష్ పదాలు తయారు చేయండి.', example: 'C + A + T = CAT • S + U + N = SUN' },
      { titleEn: 'Sight Words & Greetings', titleTe: 'రోజువారీ పదాలు', descEn: 'Friendly magic words: Please, Thank you, Sorry, Hello, I, We, The.', descTe: 'మంచి మర్యాద మాటలు: Please, Thank you, Sorry, Hello మరియు చిన్న పదాలు.', example: '“Good morning! May I drink water?”' },
    ],
    pairs: [
      { left: 'Hello!', right: 'నమస్కారం! 🙏' },
      { left: 'Thank you', right: 'ధన్యవాదాలు 😊' },
      { left: 'I / Me', right: 'నేను / నాకు' },
      { left: 'Sun / Moon', right: 'సూర్యుడు / చంద్రుడు ☀️🌙' },
      { left: 'Big / Small', right: 'పెద్ద / చిన్న 🐘🐭' },
      { left: 'Happy / Sad', right: 'సంతోషం / బాధ 😊😢' },
    ],
  },
  2: {
    lessons: [
      { titleEn: 'Nouns (Naming Words)', titleTe: 'నామవాచకాలు (పేర్లు)', descEn: 'Names of people, places, animals, and things around us.', descTe: 'మనుషులు, స్థలాలు, జంతువులు, వస్తువుల పేర్లు.', example: 'Teacher • School • Cow • Mango' },
      { titleEn: 'Verbs (Action Words)', titleTe: 'క్రియలు (పనులు)', descEn: 'Words that show movement or action — try acting them out!', descTe: 'మనం చేసే పనులను తెలిపే పదాలు.', example: 'Jump 🦘 • Read 📖 • Sing 🎵 • Run 🏃' },
      { titleEn: 'Singular & Plural (-s / -es)', titleTe: 'ఏకవచనం – బహువచనం', descEn: 'One becomes many by adding -s or -es!', descTe: 'ఒకటి నుండి ఎక్కువ అయినప్పుడు -s లేదా -es చేర్చాలి.', example: 'Book → Books • Box → Boxes • Mango → Mangoes' },
    ],
    pairs: [
      { left: 'Cat → Cats', right: 'పిల్లి → పిల్లులు 🐱' },
      { left: 'Box → Boxes', right: 'పెట్టె → పెట్టెలు 📦' },
      { left: 'Mango → Mangoes', right: 'మామిడి → మామిడిపండ్లు 🥭' },
      { left: 'Jump', right: 'దూకడం 🦘' },
      { left: 'Smile', right: 'నవ్వడం 😊' },
      { left: 'Write', right: 'రాయడం ✍️' },
    ],
  },
  3: {
    lessons: [
      { titleEn: 'Articles: a, an, the', titleTe: 'ఆర్టికల్స్ (a, an, the)', descEn: 'Use “an” before vowel sounds (a, e, i, o, u), “a” before consonants, “the” for specific things.', descTe: 'అచ్చు శబ్దం ముందు an, హల్లు శబ్దం ముందు a, ప్రత్యేక వస్తువుల ముందు the.', example: 'an apple • a book • the Sun' },
      { titleEn: 'Prepositions Lab', titleTe: 'ప్రిపోజిషన్స్ ఆట', descEn: 'Move our animated cat ON, IN, UNDER, BESIDE, BEHIND & ABOVE the box!', descTe: 'పిల్లిని పెట్టె చుట్టూ కదిలిస్తూ స్థానాలు నేర్చుకోండి.', example: 'The cat is ON the box.' },
      { titleEn: 'Adjectives (Describing Words)', titleTe: 'విశేషణాలు', descEn: 'Paint clearer pictures with color, size, and feeling words.', descTe: 'వస్తువుల రంగు, ఆకారం, గుణం తెలిపే పదాలు.', example: 'sweet mango • tall tree • blue sky' },
    ],
    pairs: [
      { left: 'an umbrella', right: 'Starts with “u” sound ☂️' },
      { left: 'a kite', right: 'Starts with “k” sound 🪁' },
      { left: 'the Moon', right: 'One unique thing 🌙' },
      { left: 'Sweet mango', right: 'Adjective = sweet 🥭' },
      { left: 'Tall giraffe', right: 'Adjective = tall 🦒' },
      { left: 'Bright star', right: 'Adjective = bright ⭐' },
    ],
  },
  4: {
    lessons: [
      { titleEn: 'Tenses Time Machine', titleTe: 'కాలాల టైమ్ మెషిన్', descEn: 'Slide between Yesterday (Past), Now (Present), and Tomorrow (Future).', descTe: 'నిన్న, నేడు, రేపు మధ్య కదులుతూ క్రియా మార్పులను చూడండి.', example: 'painted → is painting → will paint' },
      { titleEn: 'Conjunctions (Joining Words)', titleTe: 'కలుపు పదాలు', descEn: 'Connect ideas smoothly with and, but, because, or, so.', descTe: 'రెండు వాక్యాలను కలిపే పదాలు.', example: 'I like mangoes AND bananas. • It rained, SO I stayed home.' },
      { titleEn: 'Synonyms & Antonyms', titleTe: 'సమాన & వ్యతిరేక పదాలు', descEn: 'Upgrade your writing with richer matching and opposite words.', descTe: 'సమాన అర్థం మరియు వ్యతిరేక అర్థం గల పదాలు.', example: 'Happy = Joyful • Early × Late' },
    ],
    pairs: [
      { left: 'Big = Huge', right: 'Synonym (సమానార్థం)' },
      { left: 'Fast = Quick', right: 'Synonym (సమానార్థం)' },
      { left: 'Brave × Coward', right: 'Antonym (వ్యతిరేకం)' },
      { left: 'Empty × Full', right: 'Antonym (వ్యతిరేకం)' },
      { left: 'and / but', right: 'Conjunctions' },
      { left: 'because / so', right: 'Reason & Result' },
    ],
  },
  5: {
    lessons: [
      { titleEn: 'Active & Passive Voice', titleTe: 'కర్తరి & కర్మణి వాక్యాలు', descEn: 'Press Swap to watch the Subject and Object trade seats!', descTe: 'కర్త, కర్మ స్థానాలను మార్చి తేడాను సులభంగా చూడండి.', example: 'Raju reads a book ↔ A book is read by Raju.' },
      { titleEn: 'Parts of Speech Rainbow', titleTe: 'భాషా భాగాలు', descEn: 'Spot Nouns, Pronouns, Verbs, Adjectives, Adverbs, Prepositions, Conjunctions, and Interjections.', descTe: 'ఇంగ్లీష్‌లో 8 రకాల భాషా భాగాలను గుర్తించండి.', example: 'Wow! The little fox ran quickly under the tree.' },
      { titleEn: 'Idioms & Proverbs', titleTe: 'సామెతలు & జాతీయాలు', descEn: 'Fun hidden meanings that make storytelling sparkle.', descTe: 'ఆసక్తికరమైన లోకోక్తులు మరియు వాటి అర్థాలు.', example: '“A piece of cake” = Very easy! • “Slow and steady wins the race.”' },
    ],
    pairs: [
      { left: 'Piece of cake', right: 'Very easy to do! 🍰' },
      { left: 'Early bird', right: 'Wakes up early 🐦' },
      { left: 'Break a leg', right: 'Good luck! 🌟' },
      { left: 'Adverb', right: 'Quickly, softly, happily' },
      { left: 'Interjection', right: 'Wow! Hurray! Oh!' },
      { left: 'Pronoun', right: 'He, she, they, we' },
    ],
  },
};

export const ENGLISH_QUIZ = [
  { minClass: 1, qEn: 'Which word starts with the letter “M”?', qTe: '“M” తో మొదలయ్యే పదం ఏది?', options: ['Apple', 'Mango', 'Kite', 'Sun'], answer: 1, hint: 'M is for Mango 🥭' },
  { minClass: 1, qEn: 'Blend C + A + T together:', qTe: 'C + A + T కలిపితే ఏ పదం?', options: ['DOG', 'BAT', 'CAT', 'CUP'], answer: 2, hint: 'It says meow! 🐱' },
  { minClass: 2, qEn: 'Which word is a VERB (action word)?', qTe: 'వీటిలో క్రియ (పనిని తెలిపే పదం) ఏది?', options: ['Table', 'Blue', 'Jump', 'Mango'], answer: 2, hint: 'You can DO this action! 🦘' },
  { minClass: 2, qEn: 'What is the plural of “Box”?', qTe: '“Box” యొక్క బహువచనం ఏమిటి?', options: ['Boxs', 'Boxes', 'Boxen', 'Box'], answer: 1, hint: 'Words ending in -x take -es!' },
  { minClass: 3, qEn: 'Choose the right article: “___ umbrella”', qTe: 'సరైన ఆర్టికల్: “___ umbrella”', options: ['a', 'an', 'the', 'two'], answer: 1, hint: '“u” is a vowel sound ☂️' },
  { minClass: 3, qEn: 'If the cat sits on top of the box, it is ___ the box.', qTe: 'పిల్లి పెట్టె పైభాగాన కూర్చుంటే?', options: ['under', 'in', 'on', 'behind'], answer: 2, hint: 'Think of the Cat & Box stage!' },
  { minClass: 4, qEn: '“Tomorrow, I ___ visit my grandma.”', qTe: '“రేపు నేను మా అమ్మమ్మ ఇంటికి ___.”', options: ['visited', 'will visit', 'visiting', 'visits'], answer: 1, hint: 'Tomorrow means Future tense ⏩' },
  { minClass: 4, qEn: 'Which is a synonym for “Happy”?', qTe: '“Happy” కి సమాన అర్థం గల పదం?', options: ['Sad', 'Angry', 'Joyful', 'Late'], answer: 2, hint: 'Means feeling full of joy! 😊' },
  { minClass: 5, qEn: 'Passive voice of “Raju reads a book”:', qTe: '“Raju reads a book” యొక్క Passive Voice:', options: ['A book is read by Raju.', 'Raju is reading a book.', 'A book reads Raju.', 'A book read Raju.'], answer: 0, hint: 'Object moves to the front!' },
  { minClass: 5, qEn: 'What does the idiom “a piece of cake” mean?', qTe: '“a piece of cake” అంటే అర్థం ఏమిటి?', options: ['Very hard', 'Very easy', 'Very cold', 'Very loud'], answer: 1, hint: 'Eating cake is easy and sweet! 🍰' },
  { minClass: 1, qEn: 'Which word starts with the letter “S”?', qTe: '“S” తో మొదలయ్యే పదం ఏది?', options: ['Apple', 'Sun', 'Kite', 'Mango'], answer: 1, hint: 'S is for Sun ☀️' },
  { minClass: 1, qEn: 'What do we say when someone helps us?', qTe: 'ఎవరైనా సహాయం చేస్తే మనం ఏమి చెబుతాం?', options: ['Sorry', 'Thank you', 'Goodbye', 'Please'], answer: 1, hint: 'Thank you = ధన్యవాదాలు 😊' },
  { minClass: 2, qEn: 'Which word is a NOUN (naming word)?', qTe: 'వీటిలో నామవాచకం ఏది?', options: ['Run', 'School', 'Quickly', 'Happy'], answer: 1, hint: 'School is the name of a place!' },
  { minClass: 2, qEn: 'What is the plural of “Mango”?', qTe: '“Mango” యొక్క బహువచనం ఏమిటి?', options: ['Mangos', 'Mangoes', 'Mango', 'Mangoeses'], answer: 1, hint: 'Mango → Mangoes 🥭' },
  { minClass: 3, qEn: 'Choose the right article: “___ apple”', qTe: 'సరైన ఆర్టికల్: “___ apple”', options: ['a', 'an', 'the', 'two'], answer: 1, hint: '“a” in apple is a vowel sound 🍎' },
  { minClass: 3, qEn: 'In “the sweet mango”, which word is the adjective?', qTe: '“the sweet mango” లో విశేషణం ఏది?', options: ['the', 'sweet', 'mango', 'none'], answer: 1, hint: 'Sweet describes the mango!' },
  { minClass: 4, qEn: '“I like mangoes ___ bananas.” (joining word)', qTe: '“I like mangoes ___ bananas.” సరైన కలుపు పదం?', options: ['and', 'but', 'because', 'so'], answer: 0, hint: 'And joins two things you like' },
  { minClass: 4, qEn: 'Which is an antonym (opposite) of “Early”?', qTe: '“Early” కి వ్యతిరేక పదం ఏది?', options: ['Fast', 'Late', 'Quick', 'Soon'], answer: 1, hint: 'Early × Late ⏰' },
  { minClass: 5, qEn: 'In “Wow! The fox ran quickly.”, “quickly” is a…?', qTe: '“Wow! The fox ran quickly.” లో “quickly” ఏ భాషా భాగం?', options: ['Noun', 'Verb', 'Adverb', 'Pronoun'], answer: 2, hint: 'It tells HOW the fox ran' },
  { minClass: 5, qEn: 'What does “slow and steady wins the race” teach us?', qTe: '“slow and steady wins the race” మనకు ఏమి నేర్పుతుంది?', options: ['Run very fast', 'Patience and steady work win', 'Sleep all day', 'Never try'], answer: 1, hint: 'Think of the tortoise 🐢' },
];

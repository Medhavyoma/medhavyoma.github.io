// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Maths (గణితం) Curriculum Data (Classes 1–5)
// ============================================================================

export const NUMBERS_1_TO_20 = [
  { n: 1, en: 'One', te: 'ఒకటి', teDigit: '౧', icon: '🥭' },
  { n: 2, en: 'Two', te: 'రెండు', teDigit: '౨', icon: '🍒' },
  { n: 3, en: 'Three', te: 'మూడు', teDigit: '౩', icon: '🌸' },
  { n: 4, en: 'Four', te: 'నాలుగు', teDigit: '౪', icon: '⭐' },
  { n: 5, en: 'Five', te: 'ఐదు', teDigit: '౫', icon: '🎈' },
  { n: 6, en: 'Six', te: 'ఆరు', teDigit: '౬', icon: '🍎' },
  { n: 7, en: 'Seven', te: 'ఏడు', teDigit: '౭', icon: '🌈' },
  { n: 8, en: 'Eight', te: 'ఎనిమిది', teDigit: '౮', icon: '🦋' },
  { n: 9, en: 'Nine', te: 'తొమ్మిది', teDigit: '౯', icon: '🪷' },
  { n: 10, en: 'Ten', te: 'పది', teDigit: '౧౦', icon: '✨' },
];

export const SHAPES_2D = [
  { nameEn: 'Circle', nameTe: 'వృత్తం', sides: '0 sides • Round', emoji: '⭕', color: '#E07A5F', example: 'Bangle, Coin, Sun' },
  { nameEn: 'Triangle', nameTe: 'త్రిభుజం', sides: '3 sides • 3 corners', emoji: '🔺', color: '#D97706', example: 'Samosa, Bunting flag' },
  { nameEn: 'Square', nameTe: 'చతురస్రం', sides: '4 equal sides', emoji: '🟦', color: '#0284C7', example: 'Carrom board, Tile' },
  { nameEn: 'Rectangle', nameTe: 'దీర్ఘచతురస్రం', sides: '4 sides (2 long, 2 short)', emoji: '🟩', color: '#059669', example: 'Slate, Book, Door' },
  { nameEn: 'Pentagon', nameTe: 'పంచభుజి', sides: '5 sides • 5 corners', emoji: '⬟', color: '#0F766E', example: 'House roof shape' },
  { nameEn: 'Hexagon', nameTe: 'షడ్భుజి', sides: '6 sides • 6 corners', emoji: '⬡', color: '#4F46E5', example: 'Honeycomb cell' },
];

export const SHAPES_3D = [
  { nameEn: 'Cube', nameTe: 'ఘనం', props: '6 square faces • 12 edges • 8 vertices', example: 'Dice 🎲, Gift box' },
  { nameEn: 'Cuboid', nameTe: 'దీర్ఘఘనం', props: '6 rectangular faces • 12 edges • 8 vertices', example: 'Brick 🧱, Pencil box' },
  { nameEn: 'Cylinder', nameTe: 'స్థూపం', props: '2 circular faces • 1 curved surface', example: 'Water drum, Chalk' },
  { nameEn: 'Cone', nameTe: 'శంఖువు', props: '1 circular base • 1 curved surface • 1 tip', example: 'Ice-cream cone 🍦, Party hat' },
  { nameEn: 'Sphere', nameTe: 'గోళం', props: '1 smooth curved surface • 0 edges', example: 'Globe 🌍, Cricket ball' },
];

export const INDIAN_CURRENCY = [
  { value: 1, label: '₹1', te: 'ఒక రూపాయి', type: 'coin' },
  { value: 2, label: '₹2', te: 'రెండు రూపాయలు', type: 'coin' },
  { value: 5, label: '₹5', te: 'ఐదు రూపాయలు', type: 'coin' },
  { value: 10, label: '₹10', te: 'పది రూపాయలు', type: 'note', color: '#D6B98C' },
  { value: 20, label: '₹20', te: 'ఇరవై రూపాయలు', type: 'note', color: '#C8DF9B' },
  { value: 50, label: '₹50', te: 'యాభై రూపాయలు', type: 'note', color: '#99DCE8' },
  { value: 100, label: '₹100', te: 'వంద రూపాయలు', type: 'note', color: '#C9C4EA' },
];

export const MATHS_BY_CLASS = {
  1: {
    lessons: [
      { titleEn: 'Counting 1–20 & Telugu Digits', titleTe: 'లెక్కింపు 1–20 & తెలుగు అంకెలు', descEn: 'Count colorful fruits & stars with bilingual names.', descTe: 'పండ్లు, నక్షత్రాలతో 1 నుండి 20 వరకు లెక్కించండి.', example: '1 = ఒకటి • 5 = ఐదు • 10 = పది' },
      { titleEn: 'Frog Number Line (+ / −)', titleTe: 'కప్ప గెంతు సంఖ్యారేఖ', descEn: 'Watch the frog hop forward for addition and hop back for subtraction!', descTe: 'కూడికకు ముందుకు, తీసివేతకు వెనుకకు కప్ప గెంతు!', example: '3 + 4 = 7 • 8 − 3 = 5' },
      { titleEn: '2D Shapes Around Us', titleTe: 'మన చుట్టూ ఉన్న ఆకారాలు', descEn: 'Spot circles, triangles, squares, and rectangles in everyday objects.', descTe: 'వృత్తం, త్రిభుజం, చతురస్రం, దీర్ఘచతురస్రం గుర్తించండి.', example: 'Coin = Circle • Samosa = Triangle' },
    ],
    pairs: [
      { left: '1 + 1', right: '2 (రెండు)' },
      { left: '3 + 2', right: '5 (ఐదు)' },
      { left: '5 + 5', right: '10 (పది)' },
      { left: '7 − 3', right: '4 (నాలుగు)' },
      { left: 'Circle ⭕', right: '0 sides' },
      { left: 'Triangle 🔺', right: '3 sides' },
    ],
  },
  2: {
    lessons: [
      { titleEn: 'Place Value Blocks (H, T, O)', titleTe: 'స్థాన విలువల దిమ్మలు', descEn: 'Build numbers out of Hundreds flats, Tens rods, and Ones cubes!', descTe: 'వందలు, పదులు, ఒకట్ల దిమ్మలతో సంఖ్యలు నిర్మించండి.', example: '245 = 2 Hundreds + 4 Tens + 5 Ones' },
      { titleEn: 'Skip Counting (2s, 5s, 10s)', titleTe: 'దాటుతూ లెక్కింపు', descEn: 'Jump by 2s, 5s, or 10s to prepare for multiplication!', descTe: '2, 5, 10 చొప్పున దాటుతూ లెక్కించండి.', example: '5, 10, 15, 20, 25, 30...' },
      { titleEn: 'Indian Coins & Notes (₹)', titleTe: 'రూపాయలు & నాణేలు', descEn: 'Combine ₹1, ₹2, ₹5, ₹10, ₹20, ₹50 notes to buy snacks!', descTe: 'చిల్లర నాణేలు, నోట్లు కలిపి లెక్కలు వేయండి.', example: '₹10 + ₹5 + ₹2 = ₹17' },
    ],
    pairs: [
      { left: '1 Ten', right: '10 Ones' },
      { left: '1 Hundred', right: '10 Tens' },
      { left: 'Skip by 2', right: '2, 4, 6, 8, 10' },
      { left: 'Skip by 5', right: '5, 10, 15, 20' },
      { left: '₹5 + ₹5', right: '₹10' },
      { left: '20 + 15', right: '35' },
    ],
  },
  3: {
    lessons: [
      { titleEn: 'Multiplication Arrays & Tables', titleTe: 'గుణకార ఎక్కాలు & డాట్ గ్రిడ్', descEn: 'See 3 × 4 as 3 neat rows of 4 dots — understand multiplication visually!', descTe: '3 × 4 అంటే 3 వరుసలలో 4 చుక్కలు అని కళ్ళారా చూడండి!', example: '4 rows × 5 columns = 20 dots' },
      { titleEn: 'Clock & Time Reading', titleTe: 'గడియారం & సమయం', descEn: 'Move hour and minute hands to read o’clock, half-past, and quarter-past!', descTe: 'చిన్న ముల్లు, పెద్ద ముల్లు కదిలిస్తూ సమయం చెప్పండి.', example: '3:30 = Half past three' },
      { titleEn: 'Division as Fair Sharing', titleTe: 'సమానంగా పంచడం (భాగాహారం)', descEn: 'Share 12 mangoes equally among 3 friends → 4 each!', descTe: '12 మామిడిపండ్లను 3 మందికి పంచితే ఒక్కొక్కరికి 4!', example: '12 ÷ 3 = 4' },
    ],
    pairs: [
      { left: '3 × 4', right: '12' },
      { left: '6 × 5', right: '30' },
      { left: '7 × 8', right: '56' },
      { left: '12 ÷ 3', right: '4 each' },
      { left: '1 Hour', right: '60 Minutes' },
      { left: '1 Day', right: '24 Hours' },
    ],
  },
  4: {
    lessons: [
      { titleEn: 'Fraction Pizza Lab', titleTe: 'భిన్నాల పిజ్జా ల్యాబ్', descEn: 'Slice a pizza into equal wedges and compare 1/2, 2/4, and 3/6 visually!', descTe: 'పిజ్జా ముక్కలతో 1/2 = 2/4 = 3/6 సమాన భిన్నాలను చూడండి.', example: '1/2 of 8 slices = 4 slices!' },
      { titleEn: 'Area & Perimeter Garden', titleTe: 'వైశాల్యం & చుట్టుకొలత తోట', descEn: 'Resize a rooftop flower bed to see fence length (Perimeter) and soil squares (Area).', descTe: 'తోట పొడవు, వెడల్పు మార్చి కంచె & చదరాలను లెక్కించండి.', example: '4 × 3 bed → Area = 12, Perimeter = 14' },
      { titleEn: 'Angles Explorer', titleTe: 'కోణాల పరిచయం', descEn: 'Slide the angle dial to see Acute (<90°), Right (90°), Obtuse (>90°), and Straight (180°).', descTe: 'అల్పకోణం, లంబకోణం, అధికకోణం, సరళకోణం.', example: 'Corner of a book = 90° Right Angle' },
    ],
    pairs: [
      { left: '1/2', right: '2/4 = 4/8 (Half)' },
      { left: '1/4', right: 'Quarter (పావు)' },
      { left: '3/4', right: 'Three-quarters (ముప్పావు)' },
      { left: 'Right Angle', right: 'Exactly 90°' },
      { left: 'Acute Angle', right: 'Less than 90°' },
      { left: 'Obtuse Angle', right: 'Between 90° and 180°' },
    ],
  },
  5: {
    lessons: [
      { titleEn: 'Decimals & Percentages', titleTe: 'దశాంశాలు & శాతాలు', descEn: 'Connect Fractions → Decimals → Percentages in one clear bar!', descTe: 'భిన్నం → దశాంశం → శాతం మధ్య సంబంధం చూడండి.', example: '1/2 = 0.5 = 50% • 1/4 = 0.25 = 25%' },
      { titleEn: '3D Shapes & Properties', titleTe: 'త్రిమితీయ (3D) ఆకారాలు', descEn: 'Explore faces, edges, and vertices of Cube, Cuboid, Cylinder, Cone & Sphere.', descTe: 'ఘనం, స్థూపం, శంఖువు, గోళం యొక్క ముఖాలు & అంచులు.', example: 'Cube: 6 faces, 12 edges, 8 vertices' },
      { titleEn: 'Factors, LCM & HCF', titleTe: 'కారణాంకాలు, క.సా.గు & గ.సా.భా', descEn: 'Find where two frogs jumping by 3 and 4 land together first → LCM = 12!', descTe: '3, 4 చొప్పున గెంతే రెండు కప్పలు కలిసే మొదటి సంఖ్య 12!', example: 'LCM(3, 4) = 12 • HCF(12, 18) = 6' },
    ],
    pairs: [
      { left: '1/2 = 0.5', right: '50%' },
      { left: '1/4 = 0.25', right: '25%' },
      { left: '3/4 = 0.75', right: '75%' },
      { left: '1 km', right: '1,000 meters' },
      { left: '1 kg', right: '1,000 grams' },
      { left: 'LCM(4, 6)', right: '12' },
    ],
  },
};

export const MATHS_QUIZ = [
  { minClass: 1, qEn: 'A frog starts at 3 and hops forward 4 steps. Where does it land?', qTe: 'కప్ప 3 నుండి ముందుకు 4 గెంతులు వేస్తే ఎక్కడ చేరుతుంది?', options: ['6', '7', '8', '5'], answer: 1, hint: '3 + 4 = 7 🐸' },
  { minClass: 1, qEn: 'How many sides does a triangle have?', qTe: 'త్రిభుజానికి ఎన్ని భుజాలు ఉంటాయి?', options: ['2', '3', '4', '5'], answer: 1, hint: 'Tri means 3! 🔺' },
  { minClass: 2, qEn: 'In the number 347, what is the place value of 4?', qTe: '347 లో 4 యొక్క స్థాన విలువ ఎంత?', options: ['4', '40', '400', '70'], answer: 1, hint: '4 is in the Tens column!' },
  { minClass: 2, qEn: '₹10 + ₹5 + ₹2 = ?', qTe: '₹10 + ₹5 + ₹2 మొత్తం ఎంత?', options: ['₹15', '₹16', '₹17', '₹20'], answer: 2, hint: '10 + 5 = 15, then + 2!' },
  { minClass: 3, qEn: 'If 4 rows each have 6 mangoes, how many mangoes in total?', qTe: '4 వరుసలలో ప్రతి వరుసకు 6 మామిడిపండ్లు ఉంటే మొత్తం?', options: ['20', '24', '18', '28'], answer: 1, hint: '4 × 6 = 24 🥭' },
  { minClass: 3, qEn: 'How many minutes are in 1 full hour?', qTe: '1 గంటలో ఎన్ని నిమిషాలు ఉంటాయి?', options: ['30', '45', '60', '100'], answer: 2, hint: 'Clock minute hand goes all around!' },
  { minClass: 4, qEn: 'Which fraction is EQUAL to 1/2?', qTe: '1/2 కు సమానమైన భిన్నం ఏది?', options: ['1/3', '2/4', '3/5', '1/4'], answer: 1, hint: '2 slices out of 4 is half the pizza! 🍕' },
  { minClass: 4, qEn: 'What is a 90° angle called?', qTe: '90° కోణాన్ని ఏమని పిలుస్తారు?', options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], answer: 1, hint: 'Like the corner of a book! 📐' },
  { minClass: 5, qEn: 'What is 1/4 written as a percentage?', qTe: '1/4 ను శాతంలో ఎలా రాస్తారు?', options: ['14%', '25%', '50%', '75%'], answer: 1, hint: 'One quarter of 100 is 25!' },
  { minClass: 5, qEn: 'What is the LCM of 3 and 4?', qTe: '3 మరియు 4 ల క.సా.గు (LCM) ఎంత?', options: ['7', '8', '12', '24'], answer: 2, hint: 'First common multiple of 3 & 4!' },
  { minClass: 1, qEn: 'How many sides does a square have?', qTe: 'చతురస్రానికి ఎన్ని భుజాలు ఉంటాయి?', options: ['3', '4', '5', '6'], answer: 1, hint: 'A square has 4 equal sides ⬛' },
  { minClass: 1, qEn: 'What comes after 9?', qTe: '9 తర్వాత వచ్చే సంఖ్య ఏది?', options: ['8', '10', '11', '19'], answer: 1, hint: '…8, 9, 10…' },
  { minClass: 2, qEn: 'Skip counting by 5s: 5, 10, 15, ___?', qTe: '5 చొప్పున దాటుతూ లెక్కిస్తే: 5, 10, 15, ___?', options: ['16', '20', '25', '18'], answer: 1, hint: '15 + 5 = 20' },
  { minClass: 2, qEn: 'In 245, how many Tens are there?', qTe: '245 లో ఎన్ని పదులు ఉన్నాయి?', options: ['2', '4', '5', '40'], answer: 1, hint: '2 Hundreds, 4 Tens, 5 Ones' },
  { minClass: 3, qEn: 'Share 12 mangoes equally among 3 friends. Each gets…?', qTe: '12 మామిడిపండ్లను 3 మందికి సమానంగా పంచితే ఒక్కొక్కరికి?', options: ['3', '4', '6', '2'], answer: 1, hint: '12 ÷ 3 = 4 🥭' },
  { minClass: 3, qEn: 'The clock shows 3:30. We say…?', qTe: 'గడియారం 3:30 చూపిస్తే మనం ఎలా చెబుతాం?', options: ['Three o’clock', 'Half past three', 'Quarter past three', 'Four o’clock'], answer: 1, hint: '30 minutes = half an hour' },
  { minClass: 4, qEn: 'A garden bed is 4 m long and 3 m wide. Its area is…?', qTe: 'తోట పొడవు 4 మీ, వెడల్పు 3 మీ. దాని వైశాల్యం?', options: ['7 sq m', '12 sq m', '14 sq m', '24 sq m'], answer: 1, hint: 'Area = 4 × 3 = 12' },
  { minClass: 4, qEn: 'An angle smaller than 90° is called…?', qTe: '90° కంటే చిన్న కోణాన్ని ఏమంటారు?', options: ['Right angle', 'Obtuse angle', 'Acute angle', 'Straight angle'], answer: 2, hint: 'Acute = small and sharp!' },
  { minClass: 5, qEn: 'How many faces does a cube have?', qTe: 'ఘనానికి (cube) ఎన్ని ముఖాలు ఉంటాయి?', options: ['4', '6', '8', '12'], answer: 1, hint: 'Cube: 6 faces, 12 edges, 8 vertices' },
  { minClass: 5, qEn: 'What is 0.5 written as a fraction?', qTe: '0.5 ను భిన్నంగా ఎలా రాస్తారు?', options: ['1/5', '1/2', '5/1', '1/4'], answer: 1, hint: '0.5 = half = 1/2' },
];

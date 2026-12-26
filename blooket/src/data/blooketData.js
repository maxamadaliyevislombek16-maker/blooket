// Blooket-accurate data: Blooks, Packs, Question Sets, and Game Modes

export const BLOOKS = [
  // Common (Free / Starter)
  { id: 'chick', name: 'Chick', emoji: '🐤', rarity: 'Common', color: '#FFD93D', bg: '#FFF8D6', pack: 'Starter' },
  { id: 'chicken', name: 'Chicken', emoji: '🐔', rarity: 'Common', color: '#FF9F43', bg: '#FFF0E0', pack: 'Starter' },
  { id: 'cow', name: 'Cow', emoji: '🐮', rarity: 'Common', color: '#A3CB38', bg: '#F0F9D8', pack: 'Starter' },
  { id: 'pig', name: 'Pig', emoji: '🐷', rarity: 'Common', color: '#FF9FF3', bg: '#FFF0FD', pack: 'Starter' },
  { id: 'sheep', name: 'Sheep', emoji: '🐑', rarity: 'Common', color: '#C8D6E5', bg: '#F1F5F9', pack: 'Starter' },
  { id: 'duck', name: 'Duck', emoji: '🦆', rarity: 'Common', color: '#54A0FF', bg: '#E8F3FF', pack: 'Starter' },
  { id: 'dog', name: 'Dog', emoji: '🐶', rarity: 'Common', color: '#E1B12C', bg: '#FDF6E2', pack: 'Starter' },
  { id: 'cat', name: 'Cat', emoji: '🐱', rarity: 'Common', color: '#FF6B6B', bg: '#FFEBEB', pack: 'Starter' },

  // Medieval Pack
  { id: 'elf', name: 'Elf', emoji: '🧝', rarity: 'Uncommon', color: '#10AC84', bg: '#E3F9F2', pack: 'Medieval Pack', chance: 35 },
  { id: 'witch', name: 'Witch', emoji: '🧙‍♀️', rarity: 'Uncommon', color: '#5F27CD', bg: '#EFE8FC', pack: 'Medieval Pack', chance: 35 },
  { id: 'wizard', name: 'Wizard', emoji: '🧙‍♂️', rarity: 'Rare', color: '#2E86DE', bg: '#E6F2FF', pack: 'Medieval Pack', chance: 18 },
  { id: 'fairy', name: 'Fairy', emoji: '🧚', rarity: 'Rare', color: '#FF6B81', bg: '#FFE8EC', pack: 'Medieval Pack', chance: 8 },
  { id: 'unicorn', name: 'Unicorn', emoji: '🦄', rarity: 'Epic', color: '#A55EEA', bg: '#F4EBFF', pack: 'Medieval Pack', chance: 3.5 },
  { id: 'dragon', name: 'Dragon', emoji: '🐉', rarity: 'Legendary', color: '#FF4757', bg: '#FFE5E8', pack: 'Medieval Pack', chance: 0.5 },

  // Space Pack
  { id: 'earth', name: 'Earth', emoji: '🌍', rarity: 'Uncommon', color: '#1E90FF', bg: '#E6F3FF', pack: 'Space Pack', chance: 35 },
  { id: 'meteor', name: 'Meteor', emoji: '☄️', rarity: 'Uncommon', color: '#FF7F50', bg: '#FFF0EA', pack: 'Space Pack', chance: 35 },
  { id: 'astronaut', name: 'Astronaut', emoji: '👨‍🚀', rarity: 'Rare', color: '#70A1FF', bg: '#ECF3FF', pack: 'Space Pack', chance: 18 },
  { id: 'alien', name: 'Alien', emoji: '👽', rarity: 'Rare', color: '#2ED573', bg: '#E7FBF0', pack: 'Space Pack', chance: 8 },
  { id: 'ufo', name: 'UFO', emoji: '🛸', rarity: 'Epic', color: '#5352ED', bg: '#ECECFF', pack: 'Space Pack', chance: 3.5 },
  { id: 'galaxy', name: 'Black Hole', emoji: '🌌', rarity: 'Legendary', color: '#2F3542', bg: '#E8EAED', pack: 'Space Pack', chance: 0.5 },

  // Bot Pack
  { id: 'lil_bot', name: 'Lil Bot', emoji: '🤖', rarity: 'Uncommon', color: '#00D2D3', bg: '#E0FAFA', pack: 'Bot Pack', chance: 40 },
  { id: 'lovely_bot', name: 'Lovely Bot', emoji: '👾', rarity: 'Rare', color: '#FF9FF3', bg: '#FFF0FD', pack: 'Bot Pack', chance: 30 },
  { id: 'angry_bot', name: 'Angry Bot', emoji: '🦾', rarity: 'Rare', color: '#EE5253', bg: '#FDE8E8', pack: 'Bot Pack', chance: 20 },
  { id: 'mega_bot', name: 'Mega Bot', emoji: '⚡', rarity: 'Legendary', color: '#FECA57', bg: '#FFF8E1', pack: 'Bot Pack', chance: 10 },
];

export const PACKS = [
  {
    id: 'medieval',
    name: 'Medieval Pack',
    cost: 15,
    color: '#6C5CE7',
    gradient: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
    icon: '🏰',
    description: 'Unlock knights, wizards, unicorns, and the legendary Dragon!'
  },
  {
    id: 'space',
    name: 'Space Pack',
    cost: 20,
    color: '#0984E3',
    gradient: 'linear-gradient(135deg, #0984E3, #00CEC9)',
    icon: '🚀',
    description: 'Explore the cosmos with Aliens, Astronauts, and UFOs!'
  },
  {
    id: 'bot',
    name: 'Bot Pack',
    cost: 25,
    color: '#00B894',
    gradient: 'linear-gradient(135deg, #00B894, #55EFC4)',
    icon: '🤖',
    description: 'Collect high-tech bots and the rare Mega Bot!'
  }
];

export const RARITY_COLORS = {
  Common: '#ffffff',
  Uncommon: '#4bc22e',
  Rare: '#0a14fa',
  Epic: '#be0000',
  Legendary: '#ff910f',
  Chroma: '#00ccff',
};

export const DEFAULT_SETS = [
  {
    id: 'set-math-1',
    title: 'Quick Math & Multiplication',
    author: 'BlooketOfficial',
    plays: 142500,
    coverEmoji: '🧮',
    color: '#0984E3',
    questions: [
      { id: 'q1', question: 'What is 8 × 7?', answers: ['54', '56', '64', '48'], correct: 1, timeLimit: 20 },
      { id: 'q2', question: 'What is 144 ÷ 12?', answers: ['11', '12', '13', '14'], correct: 1, timeLimit: 20 },
      { id: 'q3', question: 'What is 15 + 27?', answers: ['42', '41', '32', '52'], correct: 0, timeLimit: 20 },
      { id: 'q4', question: 'What is 9 × 9?', answers: ['72', '81', '90', '63'], correct: 1, timeLimit: 20 },
      { id: 'q5', question: 'What is 100 - 37?', answers: ['63', '73', '67', '53'], correct: 0, timeLimit: 20 },
      { id: 'q6', question: 'What is 12 × 5?', answers: ['50', '55', '60', '65'], correct: 2, timeLimit: 20 },
    ]
  },
  {
    id: 'set-world-1',
    title: 'World Geography & Capitals',
    author: 'GeoMaster',
    plays: 98400,
    coverEmoji: '🌍',
    color: '#00B894',
    questions: [
      { id: 'q1', question: 'What is the capital of Japan?', answers: ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'], correct: 2, timeLimit: 20 },
      { id: 'q2', question: 'Which is the largest ocean on Earth?', answers: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correct: 3, timeLimit: 20 },
      { id: 'q3', question: 'What is the capital of Uzbekistan?', answers: ['Samarkand', 'Tashkent', 'Bukhara', 'Almaty'], correct: 1, timeLimit: 20 },
      { id: 'q4', question: 'Which continent has the most countries?', answers: ['Asia', 'Europe', 'Africa', 'South America'], correct: 2, timeLimit: 20 },
      { id: 'q5', question: 'What is the capital of France?', answers: ['Lyon', 'Marseille', 'Paris', 'Nice'], correct: 2, timeLimit: 20 },
    ]
  },
  {
    id: 'set-science-1',
    title: 'Space & Science Trivia',
    author: 'AstroKid',
    plays: 76300,
    coverEmoji: '🔬',
    color: '#6C5CE7',
    questions: [
      { id: 'q1', question: 'Which planet is known as the Red Planet?', answers: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1, timeLimit: 20 },
      { id: 'q2', question: 'What is the chemical symbol for Gold?', answers: ['Ag', 'Fe', 'Au', 'Cu'], correct: 2, timeLimit: 20 },
      { id: 'q3', question: 'How many planets are in our Solar System?', answers: ['7', '8', '9', '10'], correct: 1, timeLimit: 20 },
      { id: 'q4', question: 'What gas do plants absorb from the air?', answers: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], correct: 2, timeLimit: 20 },
      { id: 'q5', question: 'What is the hardest natural substance on Earth?', answers: ['Gold', 'Iron', 'Diamond', 'Quartz'], correct: 2, timeLimit: 20 },
    ]
  },
  {
    id: 'set-english-1',
    title: 'English Vocabulary & Grammar',
    author: 'WordWizard',
    plays: 54120,
    coverEmoji: '📚',
    color: '#E17055',
    questions: [
      { id: 'q1', question: 'Which word is a synonym for "Happy"?', answers: ['Sad', 'Joyful', 'Angry', 'Tired'], correct: 1, timeLimit: 20 },
      { id: 'q2', question: 'What is the past tense of "Go"?', answers: ['Goed', 'Gone', 'Went', 'Going'], correct: 2, timeLimit: 20 },
      { id: 'q3', question: 'Which of these is a noun?', answers: ['Run', 'Quickly', 'Apple', 'Blue'], correct: 2, timeLimit: 20 },
      { id: 'q4', question: 'What is the antonym of "Ancient"?', answers: ['Old', 'Modern', 'Historic', 'Aged'], correct: 1, timeLimit: 20 },
    ]
  },
  ...Array.from({ length: 48 }, (_, idx) => {
    const topics = [
      { title: 'Coding & JavaScript Basics', emoji: '💻', color: '#0984E3', author: 'DevPro' },
      { title: 'Animal Kingdom Trivia', emoji: '🦁', color: '#00B894', author: 'ZooKeeper' },
      { title: 'World History Challenge', emoji: '🏛️', color: '#6C5CE7', author: 'HistoryBuff' },
      { title: 'Football & World Cup', emoji: '⚽', color: '#E17055', author: 'GoalKing' },
      { title: 'Human Body & Biology', emoji: '🧬', color: '#00CEC9', author: 'MedStudent' },
      { title: 'Movies & Animation', emoji: '🎬', color: '#FD79A8', author: 'CinemaFan' },
      { title: 'Physics & Gravity', emoji: '⚡', color: '#FDCB6E', author: 'Newton99' },
      { title: 'Flags of the World', emoji: '🚩', color: '#E84393', author: 'FlagMaster' },
      { title: 'Brain Teasers & Logic', emoji: '🧠', color: '#6C5CE7', author: 'GeniusLab' },
      { title: 'Music & Instruments', emoji: '🎵', color: '#A29BFE', author: 'DJ_Blook' },
      { title: 'Solar System & Stars', emoji: '🌌', color: '#2D3436', author: 'StarGazer' },
      { title: 'Food & Cooking Quiz', emoji: '🍕', color: '#FF7675', author: 'ChefBlook' },
    ];
    const t = topics[idx % topics.length];
    const num = Math.floor(idx / topics.length) + 1;
    const a = (idx + 2) * 3;
    const b = (idx + 4) * 2;
    return {
      id: `set-auto-${idx + 5}`,
      title: `${t.title} #${num}`,
      author: t.author,
      plays: 12000 + idx * 1350,
      coverEmoji: t.emoji,
      color: t.color,
      questions: [
        { id: `aq1-${idx}`, question: `Level ${num}: What is ${a} + ${b}?`, answers: [`${a + b - 2}`, `${a + b}`, `${a + b + 3}`, `${a + b + 1}`], correct: 1, timeLimit: 20 },
        { id: `aq2-${idx}`, question: `Which planet is closest to the Sun?`, answers: ['Venus', 'Mercury', 'Mars', 'Earth'], correct: 1, timeLimit: 20 },
        { id: `aq3-${idx}`, question: `What is ${a} × 2?`, answers: [`${a * 2}`, `${a * 2 + 4}`, `${a * 2 - 2}`, `${a + 2}`], correct: 0, timeLimit: 20 },
        { id: `aq4-${idx}`, question: `Which animal is the fastest land mammal?`, answers: ['Lion', 'Cheetah', 'Horse', 'Tiger'], correct: 1, timeLimit: 20 },
        { id: `aq5-${idx}`, question: `How many continents are there on Earth?`, answers: ['5', '6', '7', '8'], correct: 2, timeLimit: 20 },
      ],
    };
  }),
];

export const GAME_MODES = [
  {
    id: 'gold-quest',
    name: 'Gold Quest',
    icon: '🪙',
    color: '#FDCB6E',
    bg: 'linear-gradient(135deg, #F39C12, #F1C40F)',
    description: 'Answer questions to open chests! Collect gold, double it, or steal from rivals!',
    players: '1-60',
    featured: true
  },
  {
    id: 'crypto-hack',
    name: 'Crypto Hack',
    icon: '💻',
    color: '#00CEC9',
    bg: 'linear-gradient(135deg, #00B894, #00CEC9)',
    description: 'Mine Crypto by answering fast, and hack other players to steal their stash!',
    players: '1-60',
    featured: true
  },
  {
    id: 'classic',
    name: 'Classic',
    icon: '⚡',
    color: '#0984E3',
    bg: 'linear-gradient(135deg, #0984E3, #74B9FF)',
    description: 'Fast-paced quiz! Earn points for speed and accuracy to climb the leaderboard.',
    players: '1-60',
    featured: false
  }
];

export const BOT_NAMES = [
  'BlookMaster', 'DragonSlayer', 'CryptoKing', 'QuizWiz', 'PixelNinja',
  'SpaceCat', 'GoldenFox', 'MegaBot99', 'LuckyDuck', 'ShadowWolf'
];

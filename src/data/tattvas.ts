export interface Tattva {
  id: string;
  order: number;
  name: string;
  devanagari: string;
  transliteration: string;
  pronunciation: string;
  category: 'reality' | 'dynamics' | 'transformation';
  categoryLabel: string;
  essence: string;
  summary: string;
  deepDescription: string;
  symbol: string;
  color: {
    primary: string;
    glow: string;
    badge: string;
    border: string;
  };
  attributes: string[];
  modernSignificance: string;
  dailyPractice: string;
  reflectionPrompt: string;
  quote: {
    text: string;
    source: string;
  };
}

export const TATTVAS: Tattva[] = [
  {
    id: 'jiva',
    order: 1,
    name: 'Jiva',
    devanagari: 'जीव',
    transliteration: 'Jīva',
    pronunciation: 'jee-vah',
    category: 'reality',
    categoryLabel: 'The Realm of Nature',
    essence: 'Conscious Awareness & Living Spirit',
    summary: 'The sentient observer endowed with consciousness, perception, and unbounded potential.',
    deepDescription: 'Jīva is the uncreated, indestructible principle of pure consciousness. Unlike inert matter, Jīva possesses knowing (Jñāna), seeing (Darśana), bliss (Sukha), and vitality (Vīrya). In our busy lives, Jīva represents our innate witness—the sovereign consciousness beneath the noise of mental chatter and sensory influx.',
    symbol: '✧',
    color: {
      primary: '#F97316',
      glow: 'rgba(249, 115, 22, 0.35)',
      badge: 'rgba(249, 115, 22, 0.15)',
      border: 'rgba(249, 115, 22, 0.4)',
    },
    attributes: ['Pure Awareness', 'Sentience', 'Capacity to Know', 'Self-Illuminating'],
    modernSignificance: 'Reclaiming sovereignty from algorithm-driven distraction by abiding in the witness consciousness.',
    dailyPractice: 'Take 3 conscious breaths before every screen transition, acknowledging the observer within.',
    reflectionPrompt: 'Who is looking through your eyes right now when all thoughts pause?',
    quote: {
      text: 'Chetanālakṣaṇo jīvaḥ — Consciousness is the defining characteristic of the soul.',
      source: 'Tattvārtha Sūtra 2.8'
    }
  },
  {
    id: 'ajiva',
    order: 2,
    name: 'Ajiva',
    devanagari: 'अजीव',
    transliteration: 'Ajīva',
    pronunciation: 'uh-jee-vah',
    category: 'reality',
    categoryLabel: 'The Realm of Nature',
    essence: 'Matter, Space, Time & Mediums',
    summary: 'The non-sentient universe—matter, physical form, spatial dimension, time, and laws of motion.',
    deepDescription: 'Ajīva encompasses everything devoid of subjective consciousness: matter (Pudgala), space (Ākāśa), the principle of motion (Dharma), the principle of rest (Adharma), and time (Kāla). It is the physical playground in which consciousness operates, learns, builds tools, and experiences embodiment.',
    symbol: '⬡',
    color: {
      primary: '#38BDF8',
      glow: 'rgba(56, 189, 248, 0.35)',
      badge: 'rgba(56, 189, 248, 0.15)',
      border: 'rgba(56, 189, 248, 0.4)',
    },
    attributes: ['Physical Form', 'Spatial Extension', 'Temporal Flow', 'Mechanistic Laws'],
    modernSignificance: 'Understanding physical constraints, tool crafting, material health, and respect for the natural environment.',
    dailyPractice: 'Notice the physical weight and temperature of objects you touch with deliberate sensory grounding.',
    reflectionPrompt: 'How can you honor your physical tools and body as sacred instruments of consciousness?',
    quote: {
      text: 'Ajīvakāyā dharmādharmākāśapudgalāḥ — The non-conscious bodies are motion, rest, space, and matter.',
      source: 'Tattvārtha Sūtra 5.1'
    }
  },
  {
    id: 'punya',
    order: 3,
    name: 'Punya',
    devanagari: 'पुण्य',
    transliteration: 'Puṇya',
    pronunciation: 'poon-yah',
    category: 'dynamics',
    categoryLabel: 'The Realm of Energy & Action',
    essence: 'Harmonious Action & Auspicious Resonance',
    summary: 'Constructive deeds, benevolence, and generous states of mind that bring clarity, goodwill, and peace.',
    deepDescription: 'Puṇya represents meritorious, uplifting energy born from compassion (Karunā), generosity (Dāna), reverence (Vinaya), and truthfulness. While still a binding force in metaphysical terms, it acts like a golden chain—creating wholesome environments, serene minds, and fertile ground for wisdom.',
    symbol: '❋',
    color: {
      primary: '#FBBF24',
      glow: 'rgba(251, 191, 36, 0.35)',
      badge: 'rgba(251, 191, 36, 0.15)',
      border: 'rgba(251, 191, 36, 0.4)',
    },
    attributes: ['Benevolence', 'Compassion', 'Generosity', 'Karmic Harmony'],
    modernSignificance: 'Designing products, communities, and interactions that uplift rather than exploit human vulnerability.',
    dailyPractice: 'Perform one anonymous act of service or offer sincere recognition to someone today.',
    reflectionPrompt: 'Where can your energy create ease and relief for another sentient being today?',
    quote: {
      text: 'Shubhaḥ puṇyasyāśravaḥ — Auspicious mental and bodily activity attracts purifying resonance.',
      source: 'Tattvārtha Sūtra 6.3'
    }
  },
  {
    id: 'papa',
    order: 4,
    name: 'Papa',
    devanagari: 'पाप',
    transliteration: 'Pāpa',
    pronunciation: 'paa-pah',
    category: 'dynamics',
    categoryLabel: 'The Realm of Energy & Action',
    essence: 'Dissonant Impulses & Obscuring Karmas',
    summary: 'Destructive impulses, deceit, cruelty, and resentment that cloud discernment and generate suffering.',
    deepDescription: 'Pāpa represents discordant and darkening vibrations resulting from deceit, malice, arrogance, greed, and violence. It thickens the veil of delusion over the Jīva, causing inner turbulence, reactive hostility, and prolonged spiritual friction.',
    symbol: '⚡',
    color: {
      primary: '#F43F5E',
      glow: 'rgba(244, 63, 94, 0.35)',
      badge: 'rgba(244, 63, 94, 0.15)',
      border: 'rgba(244, 63, 94, 0.4)',
    },
    attributes: ['Discord', 'Greed & Malice', 'Delusion', 'Karmic Weight'],
    modernSignificance: 'Recognizing toxic feedback loops, doomscrolling, outrage amplification, and bad-faith dialogue.',
    dailyPractice: 'Catch an emerging irritation or judgment; name it without acting on it, letting the fire cool.',
    reflectionPrompt: 'What hidden resentment or subtle dishonesty is draining your inner clarity?',
    quote: {
      text: 'Aśubhaḥ pāpasya — Inauspicious and hostile intention leads to obscuring weight.',
      source: 'Tattvārtha Sūtra 6.4'
    }
  },
  {
    id: 'asrava',
    order: 5,
    name: 'Asrava',
    devanagari: 'आस्रव',
    transliteration: 'Āsrava',
    pronunciation: 'aah-srah-vah',
    category: 'dynamics',
    categoryLabel: 'The Realm of Energy & Action',
    essence: 'The Inflow of External Impressions',
    summary: 'The channels through body, speech, and mind through which external vibrations and karmas flood in.',
    deepDescription: 'Āsrava is the constant influx of sensory, cognitive, and emotional matter into consciousness. Like water rushing into a leaky boat through open portholes, unguarded senses and unexamined reactive thought patterns invite continuous psychic debris into our awareness.',
    symbol: '≋',
    color: {
      primary: '#A855F7',
      glow: 'rgba(168, 85, 247, 0.35)',
      badge: 'rgba(168, 85, 247, 0.15)',
      border: 'rgba(168, 85, 247, 0.4)',
    },
    attributes: ['Sensory Influx', 'Mental Reactivity', 'Open Channels', 'Environmental Absorption'],
    modernSignificance: 'Mastering information hygiene and protecting cognitive bandwidth in an attention economy.',
    dailyPractice: 'Audit your morning inputs: spend the first 45 minutes of the day without digital notification feeds.',
    reflectionPrompt: 'Which doors of your attention are currently wide open to unnecessary noise?',
    quote: {
      text: 'Kāya-vāṅ-manaḥ-karma yogaḥ sa āsravaḥ — Activity of body, speech, and mind is the gateway of influx.',
      source: 'Tattvārtha Sūtra 6.1-2'
    }
  },
  {
    id: 'bandha',
    order: 6,
    name: 'Bandha',
    devanagari: 'बन्ध',
    transliteration: 'Bandha',
    pronunciation: 'bun-dhuh',
    category: 'dynamics',
    categoryLabel: 'The Realm of Energy & Action',
    essence: 'Entanglement, Clinging & Karmic Bondage',
    summary: 'The sticky adhesion between consciousness and conditioning sparked by craving, aversion, and attachment.',
    deepDescription: 'When influx (Āsrava) meets the glue of passion (Kaṣāya—anger, pride, deceit, greed), Bandha occurs. Like dust adhering to an oiled cloth, karmic particles bind tightly to the soul, creating rigid habits, conditioned identities, and cyclical suffering.',
    symbol: '♾',
    color: {
      primary: '#EC4899',
      glow: 'rgba(236, 72, 153, 0.35)',
      badge: 'rgba(236, 72, 153, 0.15)',
      border: 'rgba(236, 72, 153, 0.4)',
    },
    attributes: ['Psychological Attachment', 'Conditioned Loops', 'Egoic Fusion', 'Karmic Adhesion'],
    modernSignificance: 'Deconstructing identity traps, dopamine loops, sunk-cost attachments, and emotional codependency.',
    dailyPractice: 'Notice when you say "I am this role/outcome" and gently reframe: "I am experiencing this transient state."',
    reflectionPrompt: 'What belief or material comfort are you gripping so tightly that it grips you back?',
    quote: {
      text: 'Sakaṣāyatvāj jīvaḥ karmaṇo yogyān pudgalān ādatte sa bandhaḥ — Due to passions, the soul absorbs fitting karmas; that is bondage.',
      source: 'Tattvārtha Sūtra 8.2'
    }
  },
  {
    id: 'samvara',
    order: 7,
    name: 'Samvara',
    devanagari: 'संवर',
    transliteration: 'Saṃvara',
    pronunciation: 'sum-vuh-ruh',
    category: 'transformation',
    categoryLabel: 'The Realm of Transformation',
    essence: 'Conscious Stoppage & Gatekeeping',
    summary: 'The deliberate stoppage of fresh karmic influx through self-restraint, mindfulness, and equanimity.',
    deepDescription: 'Saṃvara is the heroic act of sealing the leaks in the boat. Through conscious vows (Vratas), careful speech and movement (Samiti), mental vigilance (Gupti), and deep contemplation (Anuprekṣā), you prevent incoming turbulence from perturbing your inner sanctuary.',
    symbol: '🛡',
    color: {
      primary: '#10B981',
      glow: 'rgba(16, 185, 129, 0.35)',
      badge: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(16, 185, 129, 0.4)',
    },
    attributes: ['Mindful Restraint', 'Perceptual Boundary', 'Equanimity', 'Active Guardianship'],
    modernSignificance: 'Ruthless intentionality in boundaries, notifications, speech, and relational energy.',
    dailyPractice: 'Practice 15 minutes of digital or verbal silence before speaking in high-stakes conversations.',
    reflectionPrompt: 'What boundary can you uphold today that will protect your deepest creative and spiritual energy?',
    quote: {
      text: 'Āsravanirodhaḥ saṃvaraḥ — Stoppage of karmic inflow is Saṃvara.',
      source: 'Tattvārtha Sūtra 9.1'
    }
  },
  {
    id: 'nirjara',
    order: 8,
    name: 'Nirjara',
    devanagari: 'निर्जरा',
    transliteration: 'Nirjarā',
    pronunciation: 'neer-juh-raa',
    category: 'transformation',
    categoryLabel: 'The Realm of Transformation',
    essence: 'Dissolution, Purification & Karmic Shedding',
    summary: 'The voluntary burning away and shedding of past conditioning through meditation, fasting, and inner fire.',
    deepDescription: 'While Saṃvara stops new debts from forming, Nirjarā burns off the existing backlog. Through voluntary austerity (Tapas), introspection, meditation (Dhyāna), and patient endurance without complaint (Pariṣaha Jaya), old karmas ripen prematurely and fall away like withered leaves.',
    symbol: '🔥',
    color: {
      primary: '#FB923C',
      glow: 'rgba(251, 146, 60, 0.35)',
      badge: 'rgba(251, 146, 60, 0.15)',
      border: 'rgba(251, 146, 60, 0.4)',
    },
    attributes: ['Purifying Austerity', 'Subconscious Unburdening', 'Inner Alchemy', 'Ego Dissolution'],
    modernSignificance: 'Facing discomfort with equanimity, fasting, deep work sprints, and honest shadow integration.',
    dailyPractice: 'When physical or mental discomfort arises today, stay with the raw sensation for 60 seconds without distracting yourself.',
    reflectionPrompt: 'What past grievance or self-limiting story is ready to be released into the purifying fire?',
    quote: {
      text: 'Tapasā nirjarā ca — Through contemplative austerity and inner discipline, karmas are shed.',
      source: 'Tattvārtha Sūtra 9.3'
    }
  },
  {
    id: 'moksha',
    order: 9,
    name: 'Moksha',
    devanagari: 'मोक्ष',
    transliteration: 'Mokṣa',
    pronunciation: 'mohk-shuh',
    category: 'transformation',
    categoryLabel: 'The Realm of Transformation',
    essence: 'Absolute Liberation & Pristine Equilibrium',
    summary: 'The ultimate emancipation of the soul from all bondages—infinite knowledge, limitless peace, and pure bliss.',
    deepDescription: 'Mokṣa is the culmination of the spiritual journey: the total, irrevocable separation of Jīva from all karmic matter. Having shed all obscurations, the soul abides forever at the apex of the cosmos (Siddhashilā) in its inherent nature of infinite perception, knowledge, power, and everlasting bliss.',
    symbol: '❂',
    color: {
      primary: '#E5C378',
      glow: 'rgba(229, 195, 120, 0.4)',
      badge: 'rgba(229, 195, 120, 0.15)',
      border: 'rgba(229, 195, 120, 0.5)',
    },
    attributes: ['Infinite Knowledge', 'Unconditioned Freedom', 'Everlasting Bliss', 'Sovereign Equilibrium'],
    modernSignificance: 'Living with an unshakeable inner freedom that is independent of external praise, blame, gain, or loss.',
    dailyPractice: 'Spend 5 minutes resting in spacious, objectless awareness, desiring nothing and resisting nothing.',
    reflectionPrompt: 'If you knew your true nature was already unconditioned and complete, how would you move through today?',
    quote: {
      text: 'Kṛtsnakarmakṣayo mokṣaḥ — The complete annihilation of all karmic bondages is liberation.',
      source: 'Tattvārtha Sūtra 10.3'
    }
  }
];

export const CATEGORIES = [
  {
    id: 'all',
    label: 'All 9 Tattvas',
    description: 'The complete ontological spectrum of consciousness, cosmos, and liberation.'
  },
  {
    id: 'reality',
    label: 'Nature & Reality',
    description: 'The two eternal substances: the conscious observer (Jīva) and the physical universe (Ajīva).'
  },
  {
    id: 'dynamics',
    label: 'Energy & Dynamics',
    description: 'The interplay of actions, impressions, and attachments: Puṇya, Pāpa, Āsrava, and Bandha.'
  },
  {
    id: 'transformation',
    label: 'Transformation & Mastery',
    description: 'The path of conscious liberation: Saṃvara (stoppage), Nirjarā (purification), and Mokṣa (freedom).'
  }
];

export const PILLARS = [
  {
    icon: 'eye',
    sanskrit: 'दृष्टि शुद्धि',
    title: 'Perceptual Discernment',
    subtitle: 'Distinguishing Jīva from Ajīva',
    description: 'Learning to separate the unchanging witness within you from transient mental states, digital notifications, and physical forms.',
    takeaways: ['Cognitive defusion', 'Observer consciousness', 'Clarity under pressure']
  },
  {
    icon: 'shield',
    sanskrit: 'संवर साधना',
    title: 'The Sovereign Filter',
    subtitle: 'Practicing Saṃvara in the Hyper-Connected Age',
    description: 'Erecting intentional cognitive gates against information pollution, rage-bait algorithms, and unconscious psychic influx.',
    takeaways: ['Digital asceticism', 'Attention boundary design', 'Selective silence']
  },
  {
    icon: 'flame',
    sanskrit: 'तपस् अग्नि',
    title: 'Purifying Discomfort',
    subtitle: 'Transforming Friction into Nirjarā',
    description: 'Using life’s natural constraints, creative friction, and disciplined focus as fuel to burn through legacy conditioning and fear.',
    takeaways: ['Stoic resilience', 'Equanimous endurance', 'Deep work immersion']
  },
  {
    icon: 'sun',
    sanskrit: 'मुक्ति भाव',
    title: 'Unbound Equilibrium',
    subtitle: 'Embodying Mokṣa in Modern Craft',
    description: 'Operating with effortless mastery, unattached to praise or blame, creating from an overflow of wholeness rather than deficit.',
    takeaways: ['Non-attached excellence', 'Sovereign peace', 'Radical generosity']
  }
];

export const FAQS = [
  {
    q: 'What does "Nava Tattva" mean?',
    a: 'Nava Tattva (नव तत्त्व) translates from Sanskrit to "The Nine Fundamentals" or "Nine Realities." Formulated over 2,500 years ago in canonical Indian philosophy (notably in the Tattvārtha Sūtra), it outlines the complete mechanics of consciousness, matter, karma, and ultimate liberation.'
  },
  {
    q: 'How are these ancient principles relevant to modern daily life?',
    a: 'While metaphysical in origin, the 9 Tattvas offer an extraordinarily precise model of human psychology and attention mechanics. Āsrava explains dopamine-driven sensory overload; Bandha explains cognitive attachment and addiction; Saṃvara is the blueprint for healthy boundaries and deep focus; Nirjarā teaches us how to transform friction into emotional resilience.'
  },
  {
    q: 'How should I use the Daily Contemplation tool?',
    a: 'Draw a principle each morning or before pivotal moments of decision. Contemplate its reflection question for 60 seconds, and hold its daily practice as a subtle mental benchmark throughout your interactions.'
  },
  {
    q: 'Is Navatattva affiliated with a specific dogma or religion?',
    a: 'Navatattva honors the classical philosophical roots of these nine principles while presenting them as universal, non-sectarian frameworks for conscious living, ethical craft, mental clarity, and existential freedom.'
  }
];

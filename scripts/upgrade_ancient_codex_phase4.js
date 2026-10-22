const fs = require('fs');
const path = require('path');

const ANCIENT_BOOKS_FILE = path.join(__dirname, '..', 'data', 'ancient_books.json');
const BRAIN_FILE = path.join(__dirname, '..', 'data', 'brain.json');

const books = JSON.parse(fs.readFileSync(ANCIENT_BOOKS_FILE, 'utf8'));
const brain = JSON.parse(fs.readFileSync(BRAIN_FILE, 'utf8'));

// Sanitize em dashes
const clean = (s) => (s || '')
  .replace(/[\u2014\u2013]/g, ', ')
  .replace(/\s+--\s+/g, ', ')
  .replace(/--/g, ', ')
  .trim();

const UPGRADES_PHASE4 = {
  // 1. Ancient Magic, Magnetism & Psychic Forces by L.H. Anderson (113 pages, 10 Masterclasses)
  book_anderson_ancient_magic: [
    {
      number: 1,
      title: "Chapter 1: The Primordial Reality of Personal Magnetism",
      summary: "L.H. Anderson establishes that personal magnetism is not an imaginary theory: it is an omnipresent physical and psychic force that radiates from every human being like heat from a flame. It can be systematically cultivated, concentrated, and projected to influence men and control environments.",
      poseidonLesson: "Your aura is your first ambassador. Long before you shake hands or utter a word, your magnetic vibration has already informed the other person whether you are a predator, prey, or sovereign king. Radiate sovereign stillness.",
      howToAct: "Before entering any room, stand tall, take two deep diaphragmatic breaths, and project an invisible sphere of magnetic authority five feet around your body."
    },
    {
      number: 2,
      title: "Chapter 2: The Physical Battery: Breath, Blood, and Vital Nerve Force",
      summary: "The biological generation of magnetic power: deep breathing to oxygenate the blood, clean diet to eliminate nerve irritation, and the conservation of nerve fluid through proper sleep and posture.",
      poseidonLesson: "You cannot project kingly magnetism when your nervous system is frayed from lack of sleep and poor fuel. Treat your body as a high-voltage electrical battery.",
      howToAct: "Commit to seven hours of deep, dark, uninterrupted sleep tonight. Your magnetic battery recharges in deep delta sleep."
    },
    {
      number: 3,
      title: "Chapter 3: The Solar Plexus: The Abdominal Brain of Power",
      summary: "Detailed occult anatomy of the Solar Plexus (the abdominal brain). How fear, anxiety, and doubt cause the solar plexus to contract, paralyzing digestion and collapsing magnetic output. Exercises to expand the solar plexus through diaphragmatic breath.",
      poseidonLesson: "When you feel that sudden sickening knot of fear in your stomach during a crisis, recognize that your solar plexus is contracting. Breathe directly into your gut and force it to expand: fear vanishes instantly.",
      howToAct: "Place your right hand over your stomach. Inhale deeply, pushing your belly outward against your hand, holding the breath for five seconds, exhaling tension."
    },
    {
      number: 4,
      title: "Chapter 4: The Magnetic Gaze: Fascinating and Dominating Through the Eyes",
      summary: "Systematic ocular training: developing the central unblinking gaze, strengthening the optic nerves through mirror focus, and projecting mental commands through the eyes without squinting, frowning, or blinking.",
      poseidonLesson: "The eyes are the windows through which the soul exercises command. When looking at associates, look steadily at the root of their nose between their eyebrows. It commands attention without appearing hostile.",
      howToAct: "Practice holding your gaze fixed on a small point on a wall for two full minutes without blinking or looking away. Build ocular power."
    },
    {
      number: 5,
      title: "Chapter 5: Telepathy, Thought Transference, and Mental Suggestion",
      summary: "The mechanics of sending mental impulses across space: forming a vivid mental image of the desired action, holding it with single-pointed emotional intensity, and sending it silently into the subconscious of the receiver.",
      poseidonLesson: "Before demanding compliance verbally, project your expectations silently. When you believe in your authority with 100% certainty, others feel compelled to respect your instructions.",
      howToAct: "Before giving instructions to your site team, visualize them executing the task safely, accurately, and proudly. Then deliver the command calmly."
    },
    {
      number: 6,
      title: "Chapter 6: Fascination, Charm, and the Law of Attraction",
      summary: "The distinction between brute coercion and magnetic fascination. How to attract men, opportunities, and capital through genuine warmth, focused listening, and maintaining an enigmatic aura of self-contained depth.",
      poseidonLesson: "Never chase people or money like a desperate beggar. Chase mastery, self-containment, and excellence: people and wealth will pursue you.",
      howToAct: "Practice graceful withdrawal in conversation: leave people wanting more of your presence rather than overstaying your welcome."
    },
    {
      number: 7,
      title: "Chapter 7: Defense Against Psychic Vampires and Malicious Suggestion",
      summary: "How to detect energetic parasites who drain vitality through constant complaining, victimhood, and guilt trips. Techniques for psychic insulation: crossing arms/legs to close the biofield, mental shielding, and returning negative suggestions.",
      poseidonLesson: "Certain people are energetic black holes: after 10 minutes in their presence, you feel exhausted and depressed. Identify the energy vampires in your circle and erect an impenetrable wall.",
      howToAct: "When interacting with chronically negative or draining individuals, fold your hands, mentally visualize a glass barrier between you, and keep the meeting strictly brief."
    },
    {
      number: 8,
      title: "Chapter 8: The Voice of Command and Acoustic Persuasion",
      summary: "Vocal culture for leaders: speaking from the chest cavity, lowering vocal pitch, mastering tactical pauses, and using rhythmic cadences that induce subconscious compliance in listeners.",
      poseidonLesson: "The master never rushes his speech. When you pause deliberately before answering, you demonstrate total lack of fear. The room will hold its breath waiting for your word.",
      howToAct: "In your next phone call, count to two silently before responding to each question. Notice how the other party leans in to listen."
    },
    {
      number: 9,
      title: "Chapter 9: Healing Magnetism: Relieving Pain and Transmitting Vitality",
      summary: "The historical practice of magnetic healing (Mesmerism): using the hands to project healing prana, soothing inflamed nerves, stopping headaches, and accelerating tissue repair through focused compassionate will.",
      poseidonLesson: "You carry healing power in your hands. When a family member or trusted worker is in physical pain, place your hand upon them in faith and pray for healing. Divine vitality flows through love.",
      howToAct: "Place your hands together until they tingle with warmth. Pray over your family members and bless them with health and safety."
    },
    {
      number: 10,
      title: "Chapter 10: Sovereign Mastery: Living as an Illuminated Adept",
      summary: "Anderson's grand synthesis: true personal magnetism is not used for petty vanity, but to fulfill one's highest divine potential, defend the righteous, build lasting enterprise, and elevate humanity.",
      poseidonLesson: "You are entrusted with magnetic power not for childish boasting, but to build an unshakeable dynasty in Zimbabwe. Wield your power with royal humility and steel resolution.",
      howToAct: "Dedicate your strength, wealth, and magnetic influence to the glory of God and the uplifting of your people."
    }
  ],

  // 2. Hypnotism: Its Uses and Abuses by L.H. Anderson (108 pages, 10 Masterclasses)
  book_anderson_hypnotism: [
    {
      number: 1,
      title: "Chapter 1: The Science of Hypnosis and the Dual Mind",
      summary: "Anderson explains the relationship between the Objective (Conscious) Mind and the Subjective (Subconscious) Mind. Hypnosis is not sleep: it is the bypassing of the critical conscious factor, allowing direct access to the creative subconscious.",
      poseidonLesson: "Your conscious mind is the gatekeeper; your subconscious mind is the fertile garden. Whatever idea gets past the gatekeeper takes root and produces physical reality. Guard your gatekeeper.",
      howToAct: "Never allow negative suggestions ('I am broke', 'I am tired', 'Zimbabwe is hopeless') to pass your conscious gatekeeper without an immediate counter-affirmation."
    },
    {
      number: 2,
      title: "Chapter 2: Stages of Hypnotic Susceptibility (Lethargy, Catalepsy, Somnambulism)",
      summary: "Detailed physiological criteria of the three major hypnotic stages: light suggestibility (lethargy), muscular rigidity (catalepsy), and profound trance (somnambulism) where hallucinations and deep subconscious rewriting occur.",
      poseidonLesson: "Most humans live in a waking hypnotic lethargy, blindly obeying advertising, social pressure, and political propaganda. Wake up from the collective trance.",
      howToAct: "Question the assumptions you take for granted: why do you buy what you buy? Why do you believe what you believe? Base your life on eternal truth."
    },
    {
      number: 3,
      title: "Chapter 3: Methods of Induction: Visual Fixation, Fascination, and Verbal Suggestion",
      summary: "Classic hypnotic induction methodologies: the Braidian technique of eye strain on a bright object, the direct ocular fascination of the operator, and monotonous rhythmic verbal suggestion that lulls the conscious intellect.",
      poseidonLesson: "Notice how modern smartphones and media use rapid visual flashing and scrolling to induce hypnotic fascination. Do not let screens hypnotize your brain into passive submission.",
      howToAct: "Take a complete 2-hour digital detox every evening: put your phone in another room and read a physical book or talk to real people."
    },
    {
      number: 4,
      title: "Chapter 4: The Power of Post-Hypnotic Suggestion",
      summary: "The extraordinary phenomenon of post-hypnotic suggestion: programming an action to be executed days or weeks later upon a specific sensory trigger, with the subject inventing rationalizations to justify their behavior.",
      poseidonLesson: "You have been programmed with past post-hypnotic suggestions from parents, school, and society. When you feel sudden unexplainable guilt or fear of success, recognize it as an old post-hypnotic program. Overwrite it.",
      howToAct: "Install a new post-hypnotic trigger for yourself: whenever you touch your car keys or step onto your mining site, trigger an immediate state of sovereign focus and confidence."
    },
    {
      number: 5,
      title: "Chapter 5: Auto-Suggestion: The Master Key to Self-Transformation",
      summary: "How to hypnotize yourself consciously through auto-suggestion: entering the hypnagogic state just before sleep, holding a clear, authoritative mental decree, and commanding the subconscious to eliminate fear, build courage, and attract wealth.",
      poseidonLesson: "Auto-suggestion is your greatest internal reprogramming tool. When you speak to yourself with authority in the twilight before sleep, your subconscious obeys without question.",
      howToAct: "Tonight, as your eyes grow heavy, repeat with feeling: 'I am sovereign, prosperous, disciplined, and favored by God.' Fall asleep in that certainty."
    },
    {
      number: 6,
      title: "Chapter 6: Hypnotism in Healing: Eradicating Habits, Addictions, and Pain",
      summary: "Clinical therapeutic applications: using hypnotic suggestion to eliminate smoking, chronic alcoholism, insomnia, and functional nervous disorders without withdrawal agony.",
      poseidonLesson: "Bad habits are merely subconscious neural grooves. You do not need to fight them with exhausting willpower: you rewrite them at the subconscious level through vivid auto-suggestion.",
      howToAct: "Identify the one personal habit you want to eliminate: visualize yourself easily saying 'No' and walking away with royal indifference."
    },
    {
      number: 7,
      title: "Chapter 7: The Dangers and Abuses of Hypnotic Control",
      summary: "Warning against allowing weak, unethical, or amateur hypnotists to tamper with one's mind. The danger of moral degradation, dependency upon an operator, and criminal suggestions.",
      poseidonLesson: "Never surrender control of your mind to another person, whether a guru, a therapist, or a romantic partner. Your mind belongs only to you and God.",
      howToAct: "Maintain iron mental sovereignty: refuse to participate in stage hypnosis or surrender your autonomy to manipulative leaders."
    },
    {
      number: 8,
      title: "Chapter 8: Conversational and Waking Hypnosis in Daily Life",
      summary: "How lawyers, politicians, and salesmasters use waking conversational hypnosis: pacing and leading, embedding commands in questions, using ambiguous language, and building irresistible rapport.",
      poseidonLesson: "Master conversational influence so you can detect when it is being used against you in deal negotiations. Recognize when a vendor or partner is pacing and leading your emotions.",
      howToAct: "In your next business dialogue, observe the tactics used: match their tempo, stay detached from emotional bait, and stick to your factual terms."
    },
    {
      number: 9,
      title: "Chapter 9: The Psychology of Crowd Suggestion and Mass Hysteria",
      summary: "How individual critical judgment dissolves in crowds, making groups susceptible to panic, moral outrage, and collective hallucinations through emotional contagion.",
      poseidonLesson: "Never make decisions based on crowd panic. When everyone is panicking about an economic crisis or political rumor, that is the exact moment the master finds opportunity.",
      howToAct: "When you hear everyone in your sector panicking or rushing in one direction, step back. Analyze the situation with cold logic and find the contrarian advantage."
    },
    {
      number: 10,
      title: "Chapter 10: The Sovereign Will: Immunity to External Hypnotic Influence",
      summary: "Anderson concludes that an individual with a cultivated, unyielding will, anchored in moral truth and self-knowledge, is completely impossible to hypnotize against their consent.",
      poseidonLesson: "Your cultivated will is your ultimate armor. When you know who you are, what your mission is, and where your loyalty lies, no hypnotist, manipulator, or syndicate can sway you. You are unshakeable.",
      howToAct: "Stand in your sovereign center: let your 'Yes' be 'Yes' and your 'No' be 'No'. Command your own destiny."
    }
  ],

  // 3. Steins;Gate Codex: Quantum World Lines, Reading Steiner & Attractor Fields (56 pages, 8 Masterclasses)
  book_steins_gate_codex: [
    {
      number: 1,
      title: "Chapter 1: The Architecture of World Lines and the Multiverse Matrix",
      summary: "Explores the metaphysical and quantum theoretical framework of World Lines: physical reality is not a single immutable timeline, but an infinite tapestry of adjacent world lines vibrating at specific divergence percentages.",
      poseidonLesson: "You are not locked into a predetermined, fatalistic future. A shift in your decisions, thoughts, and spiritual frequency alters your trajectory onto a higher, more prosperous world line.",
      howToAct: "Decide today to shift world lines: eliminate the habits, associations, and victim thoughts of your old timeline."
    },
    {
      number: 2,
      title: "Chapter 2: Reading Steiner: The Retention of Sovereign Memory Across Shifts",
      summary: "The concept of 'Reading Steiner': the ability of a sovereign consciousness to retain memory and continuous identity across world line shifts, while the surrounding collective population experiences complete memory reconstruction.",
      poseidonLesson: "Hold fast to your memory and purpose even when the entire culture around you shifts or succumbs to mass amnesia. You are the sovereign observer who remembers the truth.",
      howToAct: "Keep your written dream logs and life journal up to date: preserve your personal history and spiritual covenants in ink."
    },
    {
      number: 3,
      title: "Chapter 3: Attractor Fields (Alpha, Beta, and Steins Gate Convergence)",
      summary: "The theory of Attractor Fields: macro-historical gravitational currents (Alpha leading to dystopia, Beta leading to third world war) where minor events converge toward a predetermined historical catastrophe. Escaping convergence requires reaching the Steins Gate world line.",
      poseidonLesson: "The world is caught in destructive attractor fields of conflict and inflation. Do not participate in their convergence: build your own sovereign attractor field of prosperity, righteousness, and legacy.",
      howToAct: "Build an independent economic ecosystem: invest in physical gold, decentralized infrastructure, and food security that are insulated from global convergence."
    },
    {
      number: 4,
      title: "Chapter 4: The Butterfly Effect and Micro-Actions (D-Mails and Information Cascades)",
      summary: "How tiny packets of information sent into the past trigger massive non-linear historical ripples (The Butterfly Effect). Understanding the disproportionate power of small disciplined actions in the present moment.",
      poseidonLesson: "A single phone call, a single signed document, or a single moment of anger today ripples through your next ten years. Treat every micro-action with immense strategic care.",
      howToAct: "Before sending any message or contract today, consider: 'What ripple will this create five years from now?' Make it count."
    },
    {
      number: 5,
      title: "Chapter 5: Temporal Paradoxes, Causality, and Divine Providence",
      summary: "Examines the Grandfather paradox, Bootstrap paradoxes, and the ultimate resolution of causality within divine sovereign providence. Causality is not circular chaos: it is guided by a supreme cosmic Intelligence.",
      poseidonLesson: "Trust that God has woven your past trials, mistakes, and heartbreaks into a magnificent causal tapestry designed to bring you to this exact moment of sovereign readiness.",
      howToAct: "Forgive yourself for past financial and personal mistakes. Recognize that those mistakes were necessary data points that forged your current wisdom."
    },
    {
      number: 6,
      title: "Chapter 6: The Mad Scientist Persona (Hououin Kyouma as Psychological Shield)",
      summary: "The psychology of Okabe Rintaro adopting the dramatic alter ego 'Hououin Kyouma': using theatrical bravado, deliberate eccentricity, and an impenetrable mask to protect his vulnerable inner core and inspire his companions through crisis.",
      poseidonLesson: "You carry the royal persona of Poseidon. When dealing with cynical, treacherous competitors in the bush, wear your kingly mask with dramatic composure. Project unyielding confidence even when the situation is tense.",
      howToAct: "Step into your royal posture: walk with deliberate majesty, hold your head high, and let your presence command respect."
    },
    {
      number: 7,
      title: "Chapter 7: Deceiving the World Line: The Operation Skuld Strategy",
      summary: "The master tactical doctrine of Operation Skuld: 'Do not change the past. Deceive the past. Deceive your past self. Deceive the world line.' How to fulfill apparent catastrophic requirements without losing what is sacred.",
      poseidonLesson: "In high-stakes business conflicts, move with supreme tactical cunning. Let your adversaries believe they have won what they sought, while you secure the true prize beneath the surface.",
      howToAct: "In complex negotiations, concede minor superficial points to give the other party an ego victory, while quietly locking down 100% of the mineral and financial rights."
    },
    {
      number: 8,
      title: "Chapter 8: Reaching the Steins Gate: The Unwritten Sovereign Future",
      summary: "The triumphant arrival at the Steins Gate world line (divergence 1.048596%): a world line free from predetermined dystopian convergence, where the future is an open, unwritten blank page for the sovereign creator to forge.",
      poseidonLesson: "Your future is not written by your past, your ancestors' poverty, or Zimbabwe's hardships. The future is an unwritten page waiting for your sovereign decree. Pick up the pen and write an empire.",
      howToAct: "Write out your five-year empire vision with crystal clarity today. Speak it into existence and begin physical execution now."
    }
  ],

  // 4. Conversations on the Bible by Enoch Pond (1881) (84 pages, 8 Masterclasses)
  book_enoch_pond_1881: [
    {
      number: 1,
      title: "Chapter 1: The Divine Inspiration and Internal Harmony of the Scriptures",
      summary: "Dr. Enoch Pond establishes the extraordinary unity of the 66 biblical books, written over 1,600 years across three continents by 40 authors of diverse backgrounds, yet weaving a single harmonious cosmic revelation without internal contradiction.",
      poseidonLesson: "Truth carries internal coherence. A fraudulent story or deceitful business plan always has conflicting contradictions. When evaluating partners or deals, look for unbroken internal harmony.",
      howToAct: "Cross-examine business proposals for internal consistency: if the numbers and narrative do not harmonize completely, walk away."
    },
    {
      number: 2,
      title: "Chapter 2: Harmonizing Apparent Discrepancies and Numerical Mysteries",
      summary: "Systematic resolution of apparent biblical contradictions: differences in genealogical lineages, varying historical perspectives of the Kings and Chronicles, and ancient Semitic recording methods.",
      poseidonLesson: "When two reports from your mining site or financial accounts appear to clash, do not panic. Dig into the underlying source data: true facts always harmonize when examined closely.",
      howToAct: "Audit discrepancies with patience: investigate the source records rather than making hasty accusations."
    },
    {
      number: 3,
      title: "Chapter 3: The Mosaic Account of Creation and Geological Harmony",
      summary: "Pond reconciles the Genesis creation days with geological epochs, demonstrating that the Hebrew word 'Yom' signifies long periods and that the order of geological strata perfectly mirrors the biblical sequence.",
      poseidonLesson: "Science and sacred scripture are not enemies: they are two witnesses of the same Creator. Study the geology of Zimbabwe with both scientific precision and reverent awe for the Creator's design.",
      howToAct: "Study geological maps and mineral formations with deep intellectual respect: recognize the hand of God in the placement of the gold reefs."
    },
    {
      number: 4,
      title: "Chapter 4: The Patriarchal Economy and the Abrahamic Covenant",
      summary: "Examines the Abrahamic covenant of unconditional blessing, land inheritance, and generational dynasty: established through faith, sealed by sacrifice, and enduring through thousands of generations.",
      poseidonLesson: "You are an heir to the Abrahamic covenant of wealth and generational legacy. God promised Abraham that he would be fruitful and possess the gates of his enemies. Walk in that covenant.",
      howToAct: "Proclaim the Abrahamic blessing over your children and enterprise: 'I am blessed in the city, blessed in the field, and my legacy shall endure.'"
    },
    {
      number: 5,
      title: "Chapter 5: The Miracles of the Exodus and the Red Sea Deliverance",
      summary: "Historical and geographical analysis of the ten plagues of Egypt, the crossing of the Red Sea, and the supernatural sustenance of two million people in the barren wilderness.",
      poseidonLesson: "The God who opened the Red Sea and rained manna from heaven in the desert is the same God watching over your mining operations in the African bush. He can sustain you where natural means fail.",
      howToAct: "When resources feel thin on site, do not despair. Pray for divine provision and keep working: the Almighty will supply your need."
    },
    {
      number: 6,
      title: "Chapter 6: The Wisdom Literature and the Kingdom of Solomon",
      summary: "Analysis of the Davidic dynasty, Solomon's golden age of trade and peace, and the profound practical philosophy of the Proverbs and Ecclesiastes.",
      poseidonLesson: "Solomon's golden age was built upon peace, international commerce, and divine wisdom. Build your empire through strategic alliances, fair trade, and peaceful relations with local chiefs.",
      howToAct: "Cultivate respectful, harmonious relationships with the local leaders and chiefs in the district where your claims operate."
    },
    {
      number: 7,
      title: "Chapter 7: The Prophetic Voice and Historical Realization",
      summary: "Demonstrates the mathematical fulfillment of ancient prophecies regarding Babylon, Tyre, Nineveh, and Jerusalem, proving that human history unfolds under divine governance.",
      poseidonLesson: "God's promises are mathematically reliable. When God speaks a promise of restoration over your life, heaven and earth will pass away before that promise fails.",
      howToAct: "Hold onto the prophetic promises spoken over your life with iron tenacity. Refuse to let delay shake your faith."
    },
    {
      number: 8,
      title: "Chapter 8: The New Covenant: The Fulfilled Hope of the Ages",
      summary: "Pond concludes with the glorious consummation of the scriptures: the New Covenant written upon human hearts, giving direct spiritual communion with God through Jesus Christ.",
      poseidonLesson: "You are not living under cold stone tablets: the Law of God is written on the fleshly tables of your heart. Listen to that inward compass: it will never steer you wrong.",
      howToAct: "Check your inward spiritual compass before every major life move. If you lack inward peace about a decision, do not proceed."
    }
  ]
};

// Update books array
let updatedCount = 0;
let newChaptersCount = 0;

books.forEach((b) => {
  if (UPGRADES_PHASE4[b.id]) {
    const prev = (b.chapters || []).length;
    b.chapters = UPGRADES_PHASE4[b.id];
    updatedCount++;
    newChaptersCount += (b.chapters.length - prev);
    console.log(`[UPGRADE P4] ${b.title}: ${prev} -> ${b.chapters.length} chapters`);
  }
});

// Update brain.books
if (Array.isArray(brain.books)) {
  brain.books.forEach((b) => {
    if (UPGRADES_PHASE4[b.id]) {
      b.chapters = UPGRADES_PHASE4[b.id];
    }
  });
}

// Sanitize everything
function sanitizeObj(obj) {
  if (typeof obj === 'string') return clean(obj);
  if (Array.isArray(obj)) return obj.map(sanitizeObj);
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) obj[k] = sanitizeObj(obj[k]);
  }
  return obj;
}

sanitizeObj(books);
sanitizeObj(brain.books);

fs.writeFileSync(ANCIENT_BOOKS_FILE, JSON.stringify(books, null, 2));
fs.writeFileSync(BRAIN_FILE, JSON.stringify(brain, null, 2));

console.log(`SUCCESS: Phase 4 upgraded ${updatedCount} ancient books with ${newChaptersCount} new masterclasses.`);
let totalCh = 0;
books.forEach(b => totalCh += (b.chapters || []).length);
console.log(`Total chapters across all ${books.length} books is now: ${totalCh}`);

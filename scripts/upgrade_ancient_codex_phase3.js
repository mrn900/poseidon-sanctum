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

const UPGRADES_PHASE3 = {
  // 1. The Complete Book of Enoch (193 pages, 10 Masterclasses)
  book_complete_enoch: [
    {
      number: 1,
      title: "Section 1: The Book of the Watchers (The Descent on Mount Hermon)",
      summary: "Enoch details the rebellion of the 200 Watchers led by Semyaza and Azazel who descended upon Mount Hermon in the days of Jared. They broke their celestial vows, took human wives, and taught forbidden arts: metallurgy, weaponry, cosmetics, sorcery, incantations, root-cutting, and astrology, corrupting the earth and producing the giant Nephilim.",
      poseidonLesson: "Technology and knowledge uncoupled from divine righteousness corrupt the soul. When you wield weapons, capital, and technology, keep them subordinate to divine righteousness. Guard against forbidden compromises.",
      howToAct: "Audit the tools, strategies, and shortcuts you use in business. Refuse to use predatory, manipulative, or spiritually corrupt tactics to gain advantage."
    },
    {
      number: 2,
      title: "Section 2: The Intercession of the Holy Archangels and Judgment on Azazel",
      summary: "The holy archangels Michael, Uriel, Raphael, and Gabriel look down from heaven and hear the cry of the oppressed earth. They present the grievance before the Most High. The Almighty commands Raphael to bind Azazel hand and foot and cast him into darkness in the desert of Dudael until the day of great judgment.",
      poseidonLesson: "No corrupt operator escapes judgment indefinitely. Men who practice wickedness and exploitation imagine they are untouchable, but heaven's ledger never misses a copper. Fear not the temporary arrogance of the wicked.",
      howToAct: "When you see competitors cheating or abusing workers, do not envy their quick cash. Stand in righteousness: their collapse is mathematically certain."
    },
    {
      number: 3,
      title: "Section 3: Enoch's Journey Through the Celestial Realms and the Abyss",
      summary: "Enoch is carried by the wind into the highest heavens, witnessing the crystal palace surrounded by living fire where the Great Glory sits upon a throne of flaming sapphire. He is guided by Uriel to view the seven stars bound like burning mountains, the storehouses of the winds, and the boundary gates of heaven and earth.",
      poseidonLesson: "Ascend in spirit to the throne room. When you view your earthly struggles from the vantage point of the eternal crystal palace, your daily anxieties shrink into insignificance.",
      howToAct: "In your morning prayer, visualize ascending above the earth into the crystal sea before God's throne. Receive His sovereign peace before descending into the day's labor."
    },
    {
      number: 4,
      title: "Section 4: The Book of the Parables (The First Parable and the Holy One)",
      summary: "The opening of the Similitudes/Parables: when the congregation of the righteous shall appear and sinners be judged, where will be the dwelling of the ungodly? Enoch sees the dwelling places of the holy angels and the elect ones beneath the wings of the Lord of Spirits.",
      poseidonLesson: "Choose your camp decisively. You cannot walk with one foot in worldly corruption and one foot in the divine sanctuary. Stand firmly among the elect who fear God.",
      howToAct: "Make your allegiance to God explicit in your daily conduct: refuse to compromise on ethics or participate in deceitful business schemes."
    },
    {
      number: 5,
      title: "Section 5: The Second Parable: The Son of Man and the Ancient of Days",
      summary: "The monumental messianic prophecy of the Son of Man: before the sun and signs were created, before the stars of heaven were made, His name was named before the Lord of Spirits. He shall be a staff to the righteous whereon they may lean, and the light of the Gentiles, pulling down kings from their thrones.",
      poseidonLesson: "Lean upon the Son of Man as your unbreakable staff. Worldly rulers and corrupt tycoons hold temporary power, but the Ancient of Days crowns the humble righteous.",
      howToAct: "Place your ultimate security in the eternal Son of Man, not in banking systems, fluctuating currencies, or political alliances."
    },
    {
      number: 6,
      title: "Section 6: The Third Parable: The Resurrection of the Righteous and Leviathan",
      summary: "The righteous shall be in the light of the sun and the elect in the light of eternal life. Enoch reveals the mysteries of Leviathan (the primordial monster of the watery abyss) and Behemoth (the beast of the wilderness), and the final banquet where the righteous dwell with the Son of Man forever.",
      poseidonLesson: "You were created for eternal fellowship and royal inheritance. Do not let the mud and grit of the mining claims blind you to your eternal nobility. You are destined to rule.",
      howToAct: "Carry yourself with the dignity of royalty. When speaking to partners, laborers, or officials, maintain upright posture and kingly decorum."
    },
    {
      number: 7,
      title: "Section 7: The Book of the Heavenly Luminaries (The Solar Portals)",
      summary: "Guided by the angel Uriel, Enoch maps the exact movements of the Sun through the six east and west portals across the 364-day year. He demonstrates the perfect mathematical harmony of the celestial clockwork and the precise calculations of the lunar cycle.",
      poseidonLesson: "God is a God of absolute order and mathematics. If the cosmic luminaries run their circuits with minute-by-minute precision, your enterprise must also operate with rigorous structural order.",
      howToAct: "Bring mathematical order to your mining operations: track every liter of diesel, every gram of gold, and every hour of machinery operation."
    },
    {
      number: 8,
      title: "Section 8: The Dream-Visions: The Animal Apocalypse (The History of the World)",
      summary: "Enoch experiences the panoramic vision of human history encoded in animal allegories: the white bull (Adam), the black bull (Cain), the fallen stars (Watchers) breeding elephants, camels, and asses (giants), the white sheep (Israel), the predatory wolves and lions (Egypt and Babylon), and the victorious ram with the horn.",
      poseidonLesson: "History is not a random sequence of accidents: it is an unfolding divine drama moving toward a predetermined triumphant conclusion. Understand the times and seasons.",
      howToAct: "Observe current geopolitical events through the prophetic lens: recognize the maneuvers of global wolves and protect your flock."
    },
    {
      number: 9,
      title: "Section 9: The Apocalypse of Weeks (The Ten Prophetic Epochs)",
      summary: "Enoch divides universal history into Ten Weeks: Week 1 (Enoch's era of righteousness), Week 2 (first cataclysm and flood), Week 3 (Abraham and covenant), Week 4 (Moses and Torah), Week 5 (Solomon's Temple), Week 6 (fall of Jerusalem), Week 7 (apostate generation), Week 8 (sword of righteousness given to the elect), Week 9 (revelation of righteous judgment to all the earth), and Week 10 (new heaven of eternal joy).",
      poseidonLesson: "You are positioned in the climactic epoch where the sword of righteousness and sovereign wealth are being entrusted to the elect. Steward your resources for kingdom building.",
      howToAct: "Dedicate a percentage of your mining yields to uplifting your community, building schools, and caring for orphans and widows in Zimbabwe."
    },
    {
      number: 10,
      title: "Section 10: The Exhortations of Enoch to Methuselah and His Children",
      summary: "Enoch's final patriarchal charge: 'Love righteousness and walk therein, and draw not nigh to righteousness with a double heart, neither associate with those of a double heart.' He foretells the miraculous birth of Noah, whose body shone like snow and eyes like rays of the sun, signaling salvation.",
      poseidonLesson: "The final charge of Enoch is the bedrock of sovereignty: Love righteousness with a single heart. Eradicate all double-mindedness, fence-sitting, and moral compromise. Be wholly devoted to truth.",
      howToAct: "Make a solemn covenant with God today: to walk in truth with an undivided heart, honoring Him in all your business and personal affairs."
    }
  ],

  // 2. Pendulum Magic for Beginners by Richard Webster (205 pages, 10 Masterclasses)
  book_webster_pendulum: [
    {
      number: 1,
      title: "Chapter 1: The History and Science of Radiesthesia (The Ideomotor Effect)",
      summary: "Richard Webster explains the history and biomechanics of the pendulum: from ancient Roman augury and medieval mineral dowsers to modern radiesthesia. The pendulum acts as an external physical amplifier of micro-muscular ideomotor responses driven by the subconscious mind.",
      poseidonLesson: "The subconscious mind processes millions of bits of environmental and telluric information that the conscious intellect filters out. The pendulum is merely a biofeedback antenna that makes subconscious knowing visible.",
      howToAct: "Approach radiesthesia as a scientific subconscious tool, not spooky superstition. Use it with a calm, objective, analytical mind."
    },
    {
      number: 2,
      title: "Chapter 2: Selecting, Cleansing, and Calibrating Your Pendulum",
      summary: "How to choose a pendulum: brass teardrop for mineral prospecting, clear quartz for energy balancing, wood for neutrality. Methods for cleansing the instrument (running water, sea salt, sunlight) and attuning the cord length for optimal harmonic resonance.",
      poseidonLesson: "Your instruments must be clean and attuned to your energetic frequency. Just as you calibrate a scale or field compass, keep your personal tools cleansed of chaotic residual energy.",
      howToAct: "Dedicate a specific, weighted brass or stone pendulum for field work. Cleanse it regularly under clean water and keep it in a leather pouch."
    },
    {
      number: 3,
      title: "Chapter 3: Establishing Your Personal Directional Code (Yes/No/Maybe)",
      summary: "The non-negotiable initial protocol: asking the subconscious to demonstrate a clear 'Yes' (clockwise circle or vertical swing), 'No' (counter-clockwise circle or horizontal swing), and 'Ready / Unclear' state. Testing with known truth statements to establish high accuracy.",
      poseidonLesson: "Before you seek answers, establish crystal clear communication protocols with your inner self. Vagueness produces confusion. Be precise in your questions.",
      howToAct: "Calibrate your personal pendulum code: sit with elbows braced on a table, breath steady, and verify your Yes/No responses using simple factual questions."
    },
    {
      number: 4,
      title: "Chapter 4: Formulation of Questions and Neutralizing Emotional Bias",
      summary: "The psychology of dowsing error: how conscious desire, wishful thinking, and emotional attachment skew pendulum results. The necessity of formulating neutral, unambiguous, single-variable questions while maintaining emotional detachment.",
      poseidonLesson: "The greatest enemy of accurate intuition is your own wishful thinking. If you desperately want the answer to be 'Yes,' you will subconsciously nudge the swing. Enter the state of zero-point neutrality.",
      howToAct: "When asking intuitive questions about business or investments, deliberately breathe out all personal preference: say inwardly 'I seek only the objective truth, whatever it may be.'"
    },
    {
      number: 5,
      title: "Chapter 5: Map Dowsing and Mineral Prospecting (Finding Water and Gold)",
      summary: "Field techniques for locating subterranean water veins, mineral deposits, and lost objects using topographic maps and grid triangulation. Webster documents real-world geological dowsing protocols used by commercial mining companies.",
      poseidonLesson: "Use map dowsing as preliminary reconnaissance before spending thousands of dollars mobilizing heavy excavators. Narrow down prospective zones on satellite maps with your intuition, then verify with geological assays.",
      howToAct: "Practice map dowsing on your concession maps: divide the concession into quadrants, identify zones of high resonance, and cross-reference with geological fault lines."
    },
    {
      number: 6,
      title: "Chapter 6: Assessing Health, Food Quality, and Vital Energetic Fields",
      summary: "Using the pendulum to test biocompatibility of foods, water quality, herbal supplements, and testing the spin of bodily chakras to identify congested energetic organs before physical symptoms manifest.",
      poseidonLesson: "Your body knows instantly whether a specific food, herb, or environment strengthens or weakens your life-force. Use radiesthesia to test foods and water sources on remote mining sites.",
      howToAct: "Test the energetic vitality of the water and food supplied to your mining camp: ensure your workers and you are ingesting living, strengthening fuel."
    },
    {
      number: 7,
      title: "Chapter 7: Searching for Lost Objects and Underground Utilities",
      summary: "Practical field protocols for tracing underground electrical cables, water pipes, lost jewelry, and misplaced tools using L-rods and pendulums. Triangulation methods using intersecting directional bearings.",
      poseidonLesson: "Develop practical field competence. When equipment, keys, or tools are misplaced in the chaos of a busy site, step back, breathe, and use intuitive triangulation to recover them swiftly.",
      howToAct: "Practice locating hidden or misplaced items on your property using two intersecting directional compass lines."
    },
    {
      number: 8,
      title: "Chapter 8: Using Dowsing Charts and Percentage Scales",
      summary: "Creating radial fan charts, 0-100% probability scales, and alphabetical charts for rapid, nuanced information retrieval. How to determine probability, timing, and compatibility percentages.",
      poseidonLesson: "Nuance is everything in decision-making. Circumstances are rarely 100% black or white. Use percentage probability scales to evaluate deal viability and operational risk.",
      howToAct: "Create a simple 0-100% arc chart to evaluate the probability of equipment delivery dates or supplier reliability."
    },
    {
      number: 9,
      title: "Chapter 9: Communicating with the Higher Self and Dream Interpretation",
      summary: "Elevating radiesthesia beyond mundane mechanics into spiritual communion: consulting the Higher Self, clarifying confusing dream symbols, and discerning divine timing for major life transitions.",
      poseidonLesson: "Your Higher Self is your divine soul seated in heavenly places. When you quiet your busy conscious ego, your Higher Self provides instant clarity on confusing dreams and omens.",
      howToAct: "When you wake up with a puzzling dream, use your intuition and prayer to ask your Higher Self: 'What is the primary spiritual warning or instruction in this vision?'"
    },
    {
      number: 10,
      title: "Chapter 10: Ethics, Sovereignty, and the Mastery of Radiesthesia",
      summary: "The strict ethical laws of radiesthesia: never dowsing into another person's private life without permission, avoiding trivial or frivolous parlor tricks, and closing the dowsing session with clear boundary declarations.",
      poseidonLesson: "Wield intuitive tools with royal integrity. Never use intuitive sensitivity to pry into others' private affairs or engage in frivolous parlor tricks. Treat the subtle faculties with sacred reverence.",
      howToAct: "Always close your intuitive sessions formally: express gratitude to the Creator, store your tools respectfully, and return your full focus to physical execution."
    }
  ],

  // 3. A Manual of Sex Magick by Louis T. Culling (157 pages, 10 Masterclasses)
  book_culling_sex_magick: [
    {
      number: 1,
      title: "Chapter 1: The Esoteric Philosophy of Sexual Polarity and Kundalini",
      summary: "Louis T. Culling outlines the Western Hermetic and Ordo Templi Orientis (O.T.O.) lineage of sex magic: the recognition that sexual energy is the primal creative force of the cosmos (Kundalini / Serpent Power), which, when harnessed consciously, can materialize intention and accelerate spiritual awakening.",
      poseidonLesson: "Your sexual energy is your most concentrated physical power: it is the creative fire that generates human life. When wasted on empty lust, you leak your sovereign power. When mastered, it fuels kingly dominion.",
      howToAct: "Reframe sexual desire from a shameful itch to a sacred nuclear reactor inside your body. Treat your life-force with royal reverence."
    },
    {
      number: 2,
      title: "Chapter 2: The Three Degrees of Sexual Magick",
      summary: "Detailed breakdown of the three classical degrees: First Degree (autosexual / solitary concentration and sublimation of vital fluids), Second Degree (heterosexual polarity without emission, circulating energy between partners), and Third Degree (the consummation and charging of the talismanic sigil).",
      poseidonLesson: "Master the First Degree before attempting higher mysteries: if you cannot control your own solitary urges and preserve your life-force in private, you will become a slave to women in public.",
      howToAct: "Commit to mastery over your private impulses: eliminate pornography, avoid careless nocturnal emissions, and hold your seed with iron discipline."
    },
    {
      number: 3,
      title: "Chapter 3: The Creation and Charging of Magickal Sigils",
      summary: "The construction of intentional sigils using Austin Osman Spare's method: condensing a clear sentence of desire into a stylized geometric glyph, divesting it of conscious intellectual meaning, and charging it with intense emotional-sexual energy at the climactic moment of trance.",
      poseidonLesson: "A sigil is a concentrated spiritual seed planted into the fertile soil of the subconscious. When you charge a noble vision with intense vitality, reality organizes around the blueprint.",
      howToAct: "Design a clean geometric emblem representing the sovereign expansion of your mining enterprise. Meditate upon it during moments of peak vitality."
    },
    {
      number: 4,
      title: "Chapter 4: The Practice of Karezza (Incontinence vs. Coitus Reservatus)",
      summary: "The physiology and spiritual methodology of Karezza (prolonged affectionate union without climax or physical emission). How withholding ejaculation retains androgenic hormones, stimulates the pineal gland, and dissolves emotional friction between partners into profound telepathic bonding.",
      poseidonLesson: "The weak man rushes to spill his seed for five seconds of biological release, leaving himself exhausted, depleted, and vulnerable. The sovereign king masters retention, circulating vital fire through his heart and brain.",
      howToAct: "Practice sexual retention with your partner: focus on prolonged connection, breath synchronization, and emotional devotion rather than hurried physical release."
    },
    {
      number: 5,
      title: "Chapter 5: Transmutation of Sexual Energy into Intellectual and Business Genius",
      summary: "Detailed protocols for circulating Kundalini up the spine (Sushumna channel) into the brain: using the Mulabandha (root lock), rhythmic abdominal breathing, and creative visualization to transform raw biological lust into strategic brilliance and charismatic leadership.",
      poseidonLesson: "Napoleon Hill proved that every great historical emperor and tycoon possessed high sexual energy that was transmuted into empire building. Do not suppress your desire: channel that raw voltage into your business.",
      howToAct: "When you feel intense physical sexual urges during the day, do not indulge them: immediately channel that energetic surge into a heavy workout or two hours of focused business execution."
    },
    {
      number: 6,
      title: "Chapter 6: The Selection and Consecration of the Sacred Consort",
      summary: "The critical importance of choosing a feminine partner who is spiritually attuned, emotionally stable, and morally loyal. Culling warns that an adversarial, deceitful, or energetically chaotic woman drains the practitioner's vitality and invites spiritual ruin.",
      poseidonLesson: "A treacherous woman is a spiritual siphon. If you sleep with chaotic, envious, or promiscuous women, their chaotic astral residue enters your energetic field. Choose a woman of peace, honor, and loyalty.",
      howToAct: "Never compromise your standards for female physical beauty. If a woman brings drama, disrespect, or chaos into your sanctuary, cut the connection immediately."
    },
    {
      number: 7,
      title: "Chapter 7: The Eucharistic Sacrament and the Elixir of Life",
      summary: "Examines the historic Gnostic and Hermetic mysteries of the Amrita / Elixir of Life: the subtle biochemical secretions produced during prolonged elevated spiritual-sexual union, their ingestion for cellular rejuvenation, and their use in consecrating holy talismans.",
      poseidonLesson: "The secretions of your own body carry profound biochemical and energetic codes. When your mind is pure and your love is true, your physical vessel generates internal healing elixirs that renew your youth.",
      howToAct: "Keep your vessel pure through living nutrition, hydration, and holy thoughts so that your internal biology remains clean."
    },
    {
      number: 8,
      title: "Chapter 8: Banishing, Psychic Hygiene, and Closing the Temple",
      summary: "Essential safety protocols: performing the Lesser Banishing Ritual of the Pentagram (LBRP) before and after sexual operations to prevent lower astral parasites (incubus, succubus, thoughtforms) from feeding on the generated energy.",
      poseidonLesson: "Intense sexual and spiritual energy acts as a beacon in the astral realm. If you leave your spiritual door open after intimacy, psychic parasites will attach to your energy field. Always seal your space in prayer.",
      howToAct: "After intimate communion, close the session in prayer: express gratitude to God, wash your body with water, and seal your sanctuary in peace."
    },
    {
      number: 9,
      title: "Chapter 9: Overcoming Sexual Guilt, Shame, and Religious Neurosis",
      summary: "How puritanical religious conditioning and societal shame distort human sexuality into pornography, sexual perversion, and neurosis. Healing the psyche by restoring sexual vitality as a holy, divine gift of the Creator.",
      poseidonLesson: "God created sex, not the devil. The shame and guilt forced upon you by hypocritical religious institutions were designed to disconnect you from your vital power. Walk in holy, clean, sovereign masculinity.",
      howToAct: "Release all childhood guilt and shame surrounding your masculine sexuality. Stand clean and tall before the Father as an upright, healthy man."
    },
    {
      number: 10,
      title: "Chapter 10: The Sovereign King: Integrating Love, Will, and Royal Authority",
      summary: "Culling concludes with the ultimate objective: the harmonious synthesis of Love (Agape / feminine receptivity) and Will (Thelema / masculine purpose) under the authority of the Almighty, producing an unconquerable sovereign individual.",
      poseidonLesson: "A true king possesses both ferocious masculine will and profound tender capacity for love. When your heart and your spear are aligned under God, your kingdom stands unshakable forever.",
      howToAct: "Lead with strength and love: be fierce with your enemies, fair with your workers, and deeply loyal to those who love you in truth."
    }
  ],

  // 4. The Sexual Teachings of the White Tigress by Hsi Lai (136 pages, 10 Masterclasses)
  book_white_tigress: [
    {
      number: 1,
      title: "Chapter 1: The Lineage of the White Tigress and the Jade Dragon",
      summary: "Hsi Lai details the ancient Taoist secret society of the White Tigress, dating back 3,000 years in China. Female masters (Tigresses) and male adepts (Jade Dragons) practiced sacred Taoist alchemy to restore youth, reverse biological aging, and cultivate spiritual immortality through sexual energy cultivation.",
      poseidonLesson: "Ancient wisdom understands that youth and vitality can be maintained indefinitely when the vital fluids are guarded and circulated. Do not accept rapid aging and physical decay as inevitable.",
      howToAct: "Adopt the Taoist mindset of longevity: treat your body as a fine jade vessel that must be polished and preserved daily."
    },
    {
      number: 2,
      title: "Chapter 2: The Three Treasures: Jing (Essence), Qi (Breath), and Shen (Spirit)",
      summary: "The definitive Taoist physiological framework: Jing is the raw physical fuel stored in the kidneys and sexual glands; Qi is the circulating life-force; Shen is spiritual awareness. How sexual dissipation drains Jing, causing gray hair, brittle bones, and brain fatigue.",
      poseidonLesson: "Your Jing is your biological bank account. Every careless ejaculation is an unearned withdrawal from your lifespan and cognitive fire. Keep your Jing bank balance full to overflowing.",
      howToAct: "Track your vitality: notice the difference in your mental sharpness and physical strength after two weeks of strict vital retention."
    },
    {
      number: 3,
      title: "Chapter 3: The Golden Throat: Breathing and Energy Circulation Techniques",
      summary: "Techniques for drawing sexual energy from the perineum (Huiyin) up through the spinal channel (Governing Vessel) to the brain (Niwan palace), then down through the tongue pressed to the roof of the mouth into the heart and lower Dantian (Microcosmic Orbit).",
      poseidonLesson: "The Microcosmic Orbit is the circular energetic highway of the body. When you connect your tongue to the roof of your mouth, you close the circuit, allowing your sexual energy to nourish your brain and heart.",
      howToAct: "Keep your tongue lightly touching the roof of your mouth during meditation and physical labor to maintain continuous internal energy circulation."
    },
    {
      number: 4,
      title: "Chapter 4: The Art of the Jade Dragon: Restoring the Kidney Fire",
      summary: "Specific Taoist internal exercises for men (Jade Dragons): kidney massage, pelvic floor contractions (Deer Exercise), and solar breathing to reignite the internal biological furnace without burning out the nervous system.",
      poseidonLesson: "Your kidneys are your internal batteries. When working in the harsh heat of Zimbabwe, keep your lower back warm and energized. Rub your kidneys with warm palms every morning.",
      howToAct: "Perform the kidney rub: vigorously rub the palms of your hands together until hot, then place them firmly over your kidneys, breathing warmth into the adrenal glands for two minutes."
    },
    {
      number: 5,
      title: "Chapter 5: Harvesting the External Yin and the Internal Yang",
      summary: "The sophisticated alchemy of balancing male Yang fire with female Yin water: how prolonged non-ejaculatory intercourse absorbs the cooling, restorative Yin essence of the woman, soothing inflammation and expanding longevity.",
      poseidonLesson: "A healthy, loving woman is a deep well of cooling Yin water that balances your fiery masculine Yang ambition. Value a good woman: her peaceful energy restores your exhausted nerves.",
      howToAct: "Treat your partner with deep gentleness and reverence. Let her soothing feminine energy calm the fires of your daily business battles."
    },
    {
      number: 6,
      title: "Chapter 6: Herbal Pharmacopeia for Kidney Jing and Marrow Nourishment",
      summary: "Taoist tonic botanicals specifically prescribed for sexual alchemy: He Shou Wu, Epimedium (Horny Goat Weed), Deer Antler velvet, Schisandra berries, and Eucommia bark to reinforce bones, ligaments, and sexual fluids.",
      poseidonLesson: "Complement your internal cultivation with the earth's tonic herbs. Schisandra and He Shou Wu lock the Jing into the kidneys, preventing nocturnal leakage and physical exhaustion.",
      howToAct: "Incorporate Schisandra berry tea or He Shou Wu extract into your daily wellness routine to strengthen your lower back, knees, and vital fluids."
    },
    {
      number: 7,
      title: "Chapter 7: The Psychology of the Tigress: Discernment and Emotional Mastery",
      summary: "The White Tigress must master her emotions: eliminating anger, jealousy, greed, and despair, because emotional turbulence scatters the refined Qi. Developing iron emotional composure, mystery, and dignified sovereign presence.",
      poseidonLesson: "Emotional drama is an energy leak. If you allow petty arguments with women or associates to send you into emotional rants, you waste hours of concentrated power. Maintain the calm, smiling silence of the master.",
      howToAct: "When someone tries to provoke you into an argument today, smile serenely, say nothing, and let their emotional bait drop harmlessly to the floor."
    },
    {
      number: 8,
      title: "Chapter 8: The Celestial Senses and Lucid Dream Cultivation",
      summary: "How the preservation of vital fluids decalcifies the pineal gland, opens the Third Eye (Yin Tang), stimulates clairvoyant perception of auras, and enables conscious lucidity and out-of-body navigation during sleep.",
      poseidonLesson: "When your sexual energy rises to the brain, your dream life becomes intensely vivid and prophetic. The Third Eye awakens, allowing you to see through people's masks and sense impending danger.",
      howToAct: "Record your dreams immediately upon waking: notice how retaining your vital force makes your dreams clearer, more colorful, and deeply prophetic."
    },
    {
      number: 9,
      title: "Chapter 9: The Immortal Pearl: Condensing the Golden Fetus (Shengtai)",
      summary: "The ultimate goal of Taoist internal alchemy (Neidan): gathering the refined Jing, Qi, and Shen into the lower Dantian to crystallize the 'Immortal Pearl' (Golden Fetus), the indestructible spiritual vehicle that survives physical death.",
      poseidonLesson: "You are forging an immortal spiritual body. Your daily discipline, prayer, and vital conservation are not just for winning worldly contracts: they are weaving your eternal garment of light.",
      howToAct: "Visualize a warm, glowing golden sphere resting in your lower abdomen (two inches below the navel). Breathe into that center of gravity throughout the day."
    },
    {
      number: 10,
      title: "Chapter 10: Harmonizing with the Cosmos: The Way of Simplicity and Sovereign Peace",
      summary: "The concluding doctrine of the White Tigress: returning to the source, living in unpretentious simplicity, loving the natural world, and walking the earth with sovereign peace, unbound by worldly ambition or mortal fear.",
      poseidonLesson: "True power is simple and quiet. You do not need to boast, shout, or wear loud displays of wealth. Walk with the quiet, smiling grace of a master who holds the secrets of life and death.",
      howToAct: "Move through your day with quiet majesty: speak less, smile more, breathe deeply, and radiate sovereign peace wherever you go."
    }
  ]
};

// Update books array
let updatedCount = 0;
let newChaptersCount = 0;

books.forEach((b) => {
  if (UPGRADES_PHASE3[b.id]) {
    const prev = (b.chapters || []).length;
    b.chapters = UPGRADES_PHASE3[b.id];
    updatedCount++;
    newChaptersCount += (b.chapters.length - prev);
    console.log(`[UPGRADE P3] ${b.title}: ${prev} -> ${b.chapters.length} chapters`);
  }
});

// Update brain.books
if (Array.isArray(brain.books)) {
  brain.books.forEach((b) => {
    if (UPGRADES_PHASE3[b.id]) {
      b.chapters = UPGRADES_PHASE3[b.id];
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

console.log(`SUCCESS: Phase 3 upgraded ${updatedCount} ancient books with ${newChaptersCount} new masterclasses.`);
let totalCh = 0;
books.forEach(b => totalCh += (b.chapters || []).length);
console.log(`Total chapters across all ${books.length} books is now: ${totalCh}`);

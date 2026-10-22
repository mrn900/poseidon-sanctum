const fs = require('fs');
const path = require('path');

const ANCIENT_BOOKS_FILE = path.join(__dirname, '..', 'data', 'ancient_books.json');
const BRAIN_FILE = path.join(__dirname, '..', 'data', 'brain.json');

const books = JSON.parse(fs.readFileSync(ANCIENT_BOOKS_FILE, 'utf8'));
const brain = JSON.parse(fs.readFileSync(BRAIN_FILE, 'utf8'));

// Helper to sanitize em dashes
const clean = (s) => (s || '').replace(/[\u2014\u2013]/g, ', ').replace(/\s+--\s+/g, ', ').trim();

// Map of detailed chapter definitions for books that were truncated
const UPGRADED_CHAPTERS = {
  // 1. The Laws of Human Nature by Robert Greene (689 pages, 18 complete Laws)
  book_greene_human_nature: [
    {
      number: 1,
      title: "The Law of Irrationality: Master Your Emotional Self",
      summary: "Human beings imagine they are rational, but decisions are driven primarily by subterranean emotions: fear, desire, anger, and the craving for status. True rationality is not an innate trait: it is a psychological power acquired through rigorous self-observation and emotional mastery. Greene outlines three steps: recognize cognitive biases (confirmation bias, conviction bias, appearance bias), identify inflaming triggers from early childhood, and cultivate the 'Inner Athena' by creating a pause between emotional impulse and reaction.",
      poseidonLesson: "Your greatest adversary in mining, deals, and spiritual war is never the competitor across the table: it is your own uncontrolled emotional spike. When you feel sudden rage, intense euphoria, or anxious urgency, step back into the sea within. The king never reacts in the heat of passion.",
      howToAct: "Instill a mandatory 24-hour delay before signing any contract, firing off an angry response, or committing capital when emotionally aroused. Study your triggers and hold the stillness of the deep."
    },
    {
      number: 2,
      title: "The Law of Narcissism: Transform Self-Love into Empathy",
      summary: "All humans possess a reservoir of self-love. When self-esteem is fragile, people become Deep Narcissists: hypersensitive, fragile, envious, and continually seeking validation from others. Healthy Narcissism emerges when a person develops genuine self-reliance and turns their attention outward through viscous empathy, learning to read the emotional states, insecurities, and unstated needs of others without judgment.",
      poseidonLesson: "Do not waste time resenting narcissistic partners, suppliers, or peers. Recognize their desperate hunger for attention as a structural weakness. Cultivate deep empathy: when you perceive what people secretly lack, you hold the keys to their loyalty and conduct.",
      howToAct: "In every negotiation and business dialogue, suspend your desire to talk about your own ambitions. Listen with total presence, observe body language, and uncover what validates the other person's self-worth."
    },
    {
      number: 3,
      title: "The Law of Role-Playing: See Behind People's Masks",
      summary: "Society forces every individual to wear masks to hide flaws, hostility, and greed. To survive and lead, you must master the 'second language' of nonverbal communication. Observe micro-expressions, posture shifts, pupil dilation, changes in vocal pitch, and nervous twitches. Concurrently, master your own impression management by projecting calm authority, deliberate mystery, and iron self-containment.",
      poseidonLesson: "Never accept words at face value. A smile can veil betrayal; humble deference often conceals deep envy. Look at the eyes, the tension in the jaw, and how they behave when they think no one is watching. Guard your own facial mask with royal composure.",
      howToAct: "Practice nonverbal reconnaissance. In your next three meetings, focus entirely on observing subtle physical cues: foot angles, posture changes, and voice inflections. Never reveal your inner playbook through visible anxiety."
    },
    {
      number: 4,
      title: "The Law of Compulsive Behavior: Determine the Strength of People's Character",
      summary: "Character is destiny. An individual's fundamental character is formed in early childhood and operates as an unconscious compulsion, repeating identical patterns of behavior throughout their life under pressure. Look beyond charm, intelligence, and credentials to identify toxic character types: the Hyperperfectionist, the Relentless Rebel, the Personalizer, the Drama Magnet, and the Fragile Ego. Choose partners with resilience, emotional self-control, and integrity under crisis.",
      poseidonLesson: "You cannot change another person's character through love, patience, or contracts. When someone reveals untrustworthiness, erratic loyalty, or blame-shifting under minor pressure, believe them the first time. Anchor your circle only with men of unbreakable backbone.",
      howToAct: "Audit your inner circle and mining partners against past patterns under stress. Never enter a joint venture with anyone who has a documented history of broken alliances or victimhood."
    },
    {
      number: 5,
      title: "The Law of Covetousness: Become an Elusive Object of Desire",
      summary: "Human desire is governed by absence, scarcity, and mystery. The moment something is overly abundant, familiar, and always available, desire wanes. To attract and hold respect, influence, and devotion, you must cultivate strategic absence, withdraw periodically, and project an enigmatic depth that forces others to pursue you rather than take you for granted.",
      poseidonLesson: "Familiarity breeds contempt. When you are constantly available, over-explaining yourself, and rushing to respond, you devalue your presence. Be like the deep sea: vast, rich, but inaccessible except on your own sovereign terms.",
      howToAct: "Master the art of withdrawal. In both personal relationships and business negotiations, step back slightly, create an aura of scarce availability, and let others lean in to earn your attention."
    },
    {
      number: 6,
      title: "The Law of Shortsightedness: Elevate Your Perspective",
      summary: "The natural human default is to react to the immediate crisis directly in front of our eyes, falling into 'moments of madness' and panicking over temporary setbacks. The farsighted leader elevates their perspective, viewing every event within a multi-year horizon. Recognize consequences of consequences, refuse to be dragged into petty disputes, and keep your primary strategic objective permanently fixed in mind.",
      poseidonLesson: "Small minds drown in daily friction: a broken generator, a delayed permit, a sharp exchange. The king ascends the high mountain and looks across decades. No temporary storm can derail a man whose sight is locked on generational legacy.",
      howToAct: "Whenever an unexpected crisis erupts today, write down the 5-year consequence of the event. If it will not matter in five years, refuse to sacrifice more than five minutes of emotional energy to it."
    },
    {
      number: 7,
      title: "The Law of Defensiveness: Soften People's Resistance by Confirming Their Self-Opinion",
      summary: "When you try to persuade someone by directly proving them wrong or preaching your superiority, their defensive walls immediately lock into place. To disarm resistance, confirm their core self-opinion: that they are autonomous, intelligent, and good. Validate their wisdom first, frame your requests so they align with their self-interest, and let them feel that the idea was their own.",
      poseidonLesson: "Direct confrontation creates hardened enemies. The gentle tide dissolves solid granite where the hammer only chips the surface. Guide men through their own vanity and self-interest so they willingly march beneath your banner.",
      howToAct: "In challenging negotiations, begin by praising the other party's expertise or past contributions. Frame your desired outcome as a natural validation of their own judgment."
    },
    {
      number: 8,
      title: "The Law of Self-Sabotage: Change Your Circumstances by Changing Your Attitude",
      summary: "Our attitude toward life operates as a self-fulfilling prophecy. A constricted, fearful, suspicious attitude generates defensive reactions from the world, confirming our worst fears. An expansive, fearless, generous attitude opens unexpected doors, attracts formidable allies, and transforms adversity into tactical advantage. You possess the ultimate freedom: the power to choose your mental framework.",
      poseidonLesson: "The world mirrors your internal frequency. If you carry the posture of an exhausted victim, the bush will break you. If you walk the earth as an ordained sovereign, every obstacle transforms into a stone beneath your throne.",
      howToAct: "Eradicate victim vocabulary from your internal monologue. Reframe every present financial or logistical strain as specialized combat training designed to forge an indomitable emperor."
    },
    {
      number: 9,
      title: "The Law of Repression: Confront Your Dark Side",
      summary: "Everyone represses aggressive, competitive, and primal impulses into the unconscious Shadow. When repressed, the Shadow leaks out through passive aggression, sudden emotional outbursts, moral hypocrisy, and over-sensitivity. The mature sovereign brings the Shadow into conscious awareness, integrating its primal vitality, assertiveness, and hunger to fuel unstoppable creative and strategic drive.",
      poseidonLesson: "Never fear your darkness, your hunger, or your sacred rage. A holy man who cannot bite is not virtuous: he is merely harmless. Integrate your Shadow so you can defend your kingdom with decisive ferocity when peace is threatened.",
      howToAct: "Acknowledge your primal ambition and competitive fire without shame. Channel that raw energetic surge into heavy physical training, relentless deal execution, and iron boundaries."
    },
    {
      number: 10,
      title: "The Law of Envy: Beware the Fragile Ego",
      summary: "Envy is the most concealed and corrosive of all human emotions. People will rarely admit to envy: instead, they disguise it as moral criticism, backhanded compliments, or sudden coldness. Envy is triggered when someone close to us excels in areas tied to our self-esteem. Recognize the micro-signs of envy: micro-sneers, excessive praise followed by subtle sabotage, and joy at your misfortunes. Deflect envy through strategic modesty, sharing credit, and keeping wealth quiet.",
      poseidonLesson: "When you rise in stature, former friends and relatives will secretly burn with envy. Do not flaunt your triumphs or rub your blessings into their wounds. Move in stealth; let your power be felt in results, not noisy displays.",
      howToAct: "Never boast about financial windfalls, spiritual breakthroughs, or new assets to those who are struggling. Downplay your luck, highlight your hardships, and keep your inner circle compact."
    },
    {
      number: 11,
      title: "The Law of Grandiosity: Know Your Limits",
      summary: "Early success often inflates our ego, leading us to believe we have the Midas touch. This Grandiosity separates us from reality: we stop listening to advisors, take foolish risks, and overestimate our invulnerability. True greatness comes from Practical Grandiosity: anchoring expansive vision to meticulous craft, daily labor, and sober reality testing.",
      poseidonLesson: "The gods destroy the arrogant by granting them early victory. Stay grounded in the earth. Regardless of how high your balance grows or how many doors open, keep your boots in the mud and your eyes on fundamentals.",
      howToAct: "Subject your grandest business ideas to ruthless devil's advocacy. Force yourself to identify the three weakest assumptions in your operational plan before committing funds."
    },
    {
      number: 12,
      title: "The Law of Gender Rigidity: Reconnect to the Masculine or Feminine Within You",
      summary: "Rigid adherence to stereotypical gender roles cuts us off from half of our psychological potential. Men who repress their feminine side lose access to intuition, empathy, and fluid emotional connection. Women who repress their masculine side lose access to focused aggression, detachment, and sovereign independence. The complete individual integrates both Anima and Animus into an authentic, versatile power.",
      poseidonLesson: "The sovereign blends the iron spear of decisive command with the fluid intuition of the sacred waters. Do not be ashamed of your tears, your tenderness, or your poetic soul: they provide the depth that elevates brute strength into true majesty.",
      howToAct: "Honor your intuition as equal to cold logic. When your gut senses danger or deception before data confirms it, honor that whisper and investigate without hesitation."
    },
    {
      number: 13,
      title: "The Law of Aimlessness: Advance with a Sense of Purpose",
      summary: "Without a clear, singular life task, humans drift into petty distractions, emotional paralysis, and chronic dissatisfaction. A high sense of purpose acts as a psychic gyroscopes: it filters out trivial conflicts, provides boundless energy, and transforms daily labor into sacred destiny. Find your inner calling by reconnecting to your childhood obsessions and aligning them with relentless mastery.",
      poseidonLesson: "A man without a mission is prey for every energetic parasite and wandering drama. Your purpose is your shield. When you know why you draw breath, no insult can wound you and no obstacle can halt you.",
      howToAct: "Review your core purpose every dawn: to establish spiritual sovereignty, build generational wealth in Zimbabwe, and leave an unshakeable dynasty. Measure every daily task against this North Star."
    },
    {
      number: 14,
      title: "The Law of Conformity: Resist the Downward Pull of the Group",
      summary: "When humans gather in groups, collective IQ drops, emotional contagion takes over, and conformity becomes mandatory. People adopt tribal masks, echo dogmas, and attack independent thinkers. To thrive, develop the 'Reality Group' mindset: maintain inward detachment, observe group dynamics like an anthropologist, and preserve your independent judgment at all costs.",
      poseidonLesson: "Never surrender your mind to the crowd, the syndicate, or the social circle. The crowd operates on emotion and cowardly consensus. Walk alone with God and your inner wisdom rather than march off a cliff with the herd.",
      howToAct: "Notice when you are tempted to agree with a group consensus just to avoid friction. Practice polite outward agreement while holding razor-sharp private skepticism."
    },
    {
      number: 15,
      title: "The Law of Fickleness: Make Them Want to Follow You (True Authority)",
      summary: "True authority cannot be demanded or enforced through title and bullying: people secretly resent overt power and yearn to pull leaders down. True authority is established by embodying the highest standards, demonstrating superior competence, sharing hardships with your team, and maintaining an aura of calm, fair, and unshakable vision.",
      poseidonLesson: "If you must shout to be obeyed, your authority is already dead. A true king commands through presence, discipline, and being first into the breach. Lead from the front, eat what your men eat, and hold yourself to twice their standard.",
      howToAct: "On your mining sites and in your ventures, demonstrate relentless work ethic. Be the first to arrive, master the technical details, and treat your laborers with dignified firmness."
    },
    {
      number: 16,
      title: "The Law of Aggression: See the Hostility Behind the Friendly Facade",
      summary: "On the surface, modern society preaches peace and politeness, but human aggression has simply gone underground. Sophisticated aggressors operate through passive-aggressive guilt trips, subtle sabotage, withholding information, and sudden maneuvering behind your back. Master the counter-strategies: recognize aggressive body language early, establish clear red lines, and never show fear.",
      poseidonLesson: "Do not be naive about the intentions of wolves dressed in church suits or tailored jackets. Aggressors test your perimeter with small violations. Strike their fingers the moment they reach over your fence.",
      howToAct: "Enforce immediate consequences for breached boundaries, broken agreements, or subtle disrespect. Never rationalize away another person's predatory maneuver."
    },
    {
      number: 17,
      title: "The Law of Generational Myopia: Seize the Historical Moment",
      summary: "Each generation is shaped by the unique historical events, technologies, and traumas of its youth, creating a collective 'generational spirit'. Most people are trapped within their generational perspective. The master strategists stands above the timeline, understanding the generational cycles, anticipating cultural shifts, and riding the historical wave rather than fighting the current.",
      poseidonLesson: "You are positioned at a cosmic turning point. Understand the elders who cling to obsolete systems, and understand the youth who crave digital sovereignty. Bridge both worlds to construct an empire built for the coming epoch.",
      howToAct: "Study the technological and economic shifts sweeping Africa and the globe. Position your mining and business infrastructure for the realities of the next 20 years, not the previous 20."
    },
    {
      number: 18,
      title: "The Law of Death Denial: Meditate on Our Common Mortality (Memento Mori)",
      summary: "Humans live in perpetual avoidance of death, acting as though they have infinite time. This denial produces procrastination, anxiety over trivialities, and aimless living. By actively meditating on your inevitable death every day, life becomes intensely vivid, urgency replaces delay, petty conflicts vanish, and every hour is transformed into sacred opportunity.",
      poseidonLesson: "Death sits permanently upon your left shoulder, whispering: 'This day may be your last.' Let that truth liberate you. Why fear rejection, failure, or the judgment of mortals when the grave awaits us all? Live with royal grandeur now.",
      howToAct: "Every morning upon waking, close your eyes for sixty seconds and contemplate your mortality. Feel the gift of this breath. Let it burn away all hesitation, fear, and postponement."
    }
  ],

  // 2. The Gnostic Bible (867 pages, 7 Parts, 47 Sacred Tractates)
  book_gnostic_bible: [
    {
      number: 1,
      title: "Part I: The Gospel of Thomas (The 114 Secret Sayings of the Living Yeshua)",
      summary: "The Gospel of Thomas opens with the profound declaration: 'Whoever discovers the interpretation of these sayings will not taste death.' Yeshua presents salvation not through vicarious atonement or external rituals, but through the direct inward realization of the Divine Light within. The Kingdom of the Father is spread upon the earth, but men do not see it because their spiritual eyes are closed by illusion.",
      poseidonLesson: "The Christ is not an external idol in the sky: the Christ is the living divine spark sleeping within your chest. Stop looking outward for permission to be whole. Awaken the witness within and drink from your own deep well.",
      howToAct: "Sit in silent meditation for fifteen minutes. Contemplate Saying 70: 'If you bring forth what is within you, what you bring forth will save you. If you do not bring forth what is within you, what you do not bring forth will destroy you.'"
    },
    {
      number: 2,
      title: "Part I: The Gospel of John (The Logos & The Cosmic Light)",
      summary: "In the beginning was the Logos, and the Logos was with God, and the Logos was God. In Gnostic interpretation, the Logos is the primordial vibration and divine intelligence that orders chaos. The True Light shines into the darkness of the material cosmos, but the unenlightened darkness cannot comprehend it. To become sons of God is to receive the seed of divine awareness and awaken from worldly slumber.",
      poseidonLesson: "Your words and thoughts carry Logos power: they are creative vibration. When you speak self-pity or fear, you order darkness. When you speak sovereign decree and divine truth, you summon cosmic light into physical manifestation.",
      howToAct: "Purify your speech. Refuse to utter negative predictions or self-deprecating remarks. Let your verbal decrees be as immutable as cosmic law."
    },
    {
      number: 3,
      title: "Part II: The Secret Book of John (Apocryphon of John: The Pleroma & The Demiurge)",
      summary: "The foundational mythos of Gnostic cosmology. Beyond all heavens exists the Invisible Spirit, the Monad, pure light and infinite consciousness. From the Monad emanates the Pleroma (the divine fullness) of divine Aeons. Sophia (Wisdom) seeks to know the unknowable without her consort, inadvertently generating the lion-faced Yaldabaoth (the Demiurge), who, blind to the higher realms, crafts the material universe and falsely proclaims: 'I am God, and there is no other god beside me.'",
      poseidonLesson: "Understand the metaphysical architecture of this world: the earthly system was designed by blind, jealous archontic powers to keep divine souls trapped in anxiety and labor. You belong to the Infinite Father beyond the Demiurge.",
      howToAct: "Recognize that earthly authorities and bureaucratic systems mirror the Demiurge: arrogant, blind, and demanding worship. Bow to no worldly ruler; your allegiance is to the Eternal Source alone."
    },
    {
      number: 4,
      title: "Part II: The Reality of the Rulers (Hypostasis of the Archons: Cosmic Governance)",
      summary: "Exposes the nature of the Archons (the rulers of darkness) who govern the planetary spheres. The Archons envy humanity because humans possess the divine spiritual spark (Pneuma) inherited from Sophia, which the Archons lack. They attempt to keep Adam in a deep sleep of ignorance and materialism. The divine spiritual Eve awakens Adam, revealing that the true serpent was the instructor bringing knowledge of good and evil.",
      poseidonLesson: "The energetic attacks, sudden lethargy, and psychic heaviness you experience in the bush are attempts by the archontic field to lull your soul to sleep. When you feel spiritual heaviness, recognize it as an alien frequency and cast it out.",
      howToAct: "Practice spiritual boundary shielding. Cleanse your sleeping space, declare your divine heritage as a son of the Light, and command all lower entities to flee from your perimeter."
    },
    {
      number: 5,
      title: "Part II: The Revelation of Adam & Three Forms of First Thought (Protennoia)",
      summary: "Adam passes on the secret gnosis to his son Seth before his death, warning of the coming cosmic purges (flood and fire) sent by the Demiurge to extinguish the spiritual seed. Concurrently, Trimorphic Protennoia (The Three Forms of First Thought) reveals the Divine Mother speaking in the first person: 'I am the Voice that appeared in the thought of the Father... I am the Mother of the Sound, calling unto every soul trapped in the material womb.'",
      poseidonLesson: "The Divine Feminine is the voice of primal intuition and wisdom. When you honor the Mother of the Sound, your perception pierces through every veil of physical deception and uncovers hidden treasure.",
      howToAct: "Listen deeply to the silence between sounds. When intuitive guidance arrives through spontaneous prophetic dreams or synchronicity, honor it as divine instruction."
    },
    {
      number: 6,
      title: "Part II: The Gospel of Truth & The Gospel of Philip (Valentinian Sacraments)",
      summary: "The Gospel of Truth meditates on the cosmic error that produced fear and anguish, dissolved only when the Father's true identity is revealed. The Gospel of Philip unveils the sacred mystery of the Bridal Chamber: the spiritual union of the soul with its celestial angelic twin. It emphasizes that physical rituals are mere shadows; the true sacrament is the internal alchemy that reconciles masculine and feminine into indivisible unity.",
      poseidonLesson: "Your soul has a heavenly counterpart, an angelic double. When you unify your conscious masculine drive with your inner feminine soul in the sacred bridal chamber of the heart, you become indestructible.",
      howToAct: "Treat sexual energy as sacred alchemy. Refuse to spill your vital force carelessly; channel it upward through the spine into higher visionary vision and kingly leadership."
    },
    {
      number: 7,
      title: "Part II: Thunder: Perfect Mind (The Paradoxical Hymn of Divine Wisdom)",
      summary: "A breathtaking poetic revelation spoken by the divine feminine Sophia/Barbelo: 'For I am the first and the last. I am the honored one and the scorned one. I am the whore and the holy one. I am the wife and the virgin. I am the mother and the daughter... Do not be ignorant of me anywhere or at any time.' It smashes dualistic religious morality and reveals divine presence in all states of existence.",
      poseidonLesson: "God is not confined to sanitized church altars. The divine presence permeates your greatest victories and your deepest wilderness struggles. Embrace the totality of your lived experience: your tears, your power, your holiness, and your hunger.",
      howToAct: "Release all spiritual guilt. Know that your journey through hardship, heartbreak, and solitary struggle was consecrated by the Father to forge an unbreakable vessel of gnosis."
    },
    {
      number: 8,
      title: "Part II: The Gospel of Mary & The Naassene Sermon (Ascension Past the Archons)",
      summary: "Mary Magdalene reveals her private vision from Yeshua, detailing the soul's ascent after physical death past the four demonic toll collectors: Darkness, Desire, Ignorance, and Death. The soul proclaims to each ruler: 'I have known myself, and I have recognized the root of all things.' The Naassene Sermon links this ascension to the ancient serpent of wisdom (Naas) that imparts eternal life.",
      poseidonLesson: "When the soul knows its divine lineage, no ruler, demon, or worldly predator can hold it captive. True gnosis is your royal passport through every dimensional gate in life and in eternity.",
      howToAct: "Cultivate fearless detachment. When fear of lack or death knocks at your door, recite inwardly: 'I come from the Light, I know who I am, and to the Light I shall return.'"
    },
    {
      number: 9,
      title: "Part III: Hermetic Gnosis: Poimandres & The Discourse on the Eighth and Ninth",
      summary: "The foundational Hermetic revelation given to Hermes Trismegistus by Poimandres, the Mind of the Universe. Man is a twofold being: mortal in his physical vessel, but immortal in his divine essence. The soul ascends through the seven planetary spheres, surrendering worldly vices at each gate: deceptive wealth, anger, gluttony, and ambition, before arriving at the Eighth and Ninth spheres of cosmic illumination and union with God.",
      poseidonLesson: "As above, so below; as within, so without. When you harmonize your internal mind with cosmic law, physical reality arranges itself around your will. You are the master alchemist of your own destiny.",
      howToAct: "Examine the seven planetary vices within yourself. Strip away petty ambition and deceptive posturing so your spirit ascends unhindered to the highest spheres of command."
    },
    {
      number: 10,
      title: "Part IV & V: Mandaean & Manichaean Sacred Texts (The War of Light and Darkness)",
      summary: "The Mandaean Ginza and Manichaean Kephalaia describe the primordial clash between the Kingdom of Light and the Kingdom of Dark Chaos. Living souls are particles of Light captured in the dense matter of the earthly trap. Through strict moral discipline, sacred prayer, knowledge of spiritual counter-frequencies, and divine memory, the scattered light is redeemed and gathered back into the eternal treasury.",
      poseidonLesson: "You are engaged in an active cosmic war. Every act of discipline, every prayer of victory, and every honest mining dollar wrested from the earth is an act of reclaiming divine light from chaos.",
      howToAct: "Approach your daily work with warrior reverence. View your mining operations and enterprise not merely as commerce, but as the redemption of divine wealth for sovereign kingdom purposes."
    },
    {
      number: 11,
      title: "Part VI & VII: Islamic Mystical & Cathar Doctrines (The Mother of Books & The Secret Supper)",
      summary: "The Ismaili 'Mother of Books' (Umm al-Kitab) and the medieval Cathar 'Gospel of the Secret Supper' preserve the underground stream of gnosis into the second millennium. They reveal how Lucifer/Satanail fell from grace and fashioned the physical body of man from clay, but God breathed the living breath of life into his heart. True freedom is the Cathar Consolamentum: the baptism of the Holy Spirit that severs all bondage to the material realm.",
      poseidonLesson: "The flesh was fashioned from dust, but your spirit was ignited by the breath of the Most High. Never allow the clay of your earthly body to dictate to the sovereign spirit within.",
      howToAct: "Perform the inward Consolamentum every night. Forgive all debts, surrender all material grievances, and rest in the boundless sanctuary of the Father's eternal peace."
    }
  ],

  // 3. AION by Carl Jung (374 pages, 14 Complete Chapters)
  book_jung_aion: [
    {
      number: 1,
      title: "Chapter 1: The Ego (The Conscious Identity)",
      summary: "Jung defines the Ego as the complex factor to which all conscious contents are related. It forms the center of the field of consciousness. However, the Ego is not identical with the totality of the psyche: it rests upon an unknown, unconscious foundation that continually influences conscious decisions, emotional moods, and perceptions.",
      poseidonLesson: "Never mistake your conscious ego for your complete self. The ego is merely the captain on the ship's deck; beneath the surface lies the immense oceanic unconscious. Walk with humility before the deep.",
      howToAct: "Observe your conscious thoughts without identifying with them. Realize that your true power resides in aligning the conscious ego with the greater Self."
    },
    {
      number: 2,
      title: "Chapter 2: The Shadow (The Primal Unconscious)",
      summary: "The Shadow represents the hidden, repressed, and unacknowledged aspects of the personality: aggressive drives, sexual impulses, weaknesses, and denied instincts. Most people project their Shadow onto external enemies, seeing in others the exact vices they refuse to recognize in themselves. Integrating the Shadow is the indispensable first step in individuation.",
      poseidonLesson: "Whatever you disown in yourself will ambush you from the outside as fate. When you hate a man for his greed or arrogance, look within: you are seeing your own unintegrated Shadow. Own it, tame it, and put it to work.",
      howToAct: "Write down the traits of the three people you dislike most. Identify where those exact impulses exist in your own history. Reclaim your Shadow energy."
    },
    {
      number: 3,
      title: "Chapter 3: The Syzygy: Anima and Animus (The Inner Opposite)",
      summary: "The Anima is the archetypal feminine soul-image in a man; the Animus is the archetypal masculine spirit-image in a woman. A man who does not understand his Anima projects her onto real women, falling into obsessive infatuations, irrational moods, and emotional volatility. When consciously integrated, the Anima becomes the bridge to divine inspiration and psychic depth.",
      poseidonLesson: "Do not project your sacred feminine longing onto mortal women and expect them to be your savior. Reconnect to your own Anima within: she is the source of your intuition, your creative genius, and your spiritual vision.",
      howToAct: "Pay close attention to female figures in your dreams. They are messages from your Anima revealing the state of your inner soul."
    },
    {
      number: 4,
      title: "Chapter 4: The Self (The Archetype of Wholeness)",
      summary: "The Self is the central archetype of the collective unconscious, representing psychological wholeness and the totality of both conscious and unconscious psyche. In dream symbolism, the Self appears as a king, a child, a precious stone, a mandala, or a divine figure. In psychological experience, the realization of the Self is indistinguishable from the experience of God.",
      poseidonLesson: "The ultimate goal of your earthly pilgrimage is not ego success: it is the realization of the Self. When you find the Self, you stand upon a rock that no worldly calamity can shake.",
      howToAct: "Center your consciousness daily in the silent core of your being. Trust that the Self is orchestrating your life events for profound spiritual maturation."
    },
    {
      number: 5,
      title: "Chapter 5: Christ, a Symbol of the Self",
      summary: "Jung analyzes Christ historically and psychologically as a living manifestation of the Self archetype. However, traditional Christian doctrine removed the Shadow from Christ, assigning all darkness and evil to the Devil. This split produced severe psychological tension in Western civilization, requiring a conscious reconciliation of opposites.",
      poseidonLesson: "True spiritual wholeness does not mean sterile perfection: it means the integration of light and darkness under divine governance. Embody the divine warrior who carries both boundless mercy and iron justice.",
      howToAct: "Stop striving for false, moralistic perfection. Strive instead for sovereign wholeness: honest, integrated, and completely authentic."
    },
    {
      number: 6,
      title: "Chapter 6: The Sign of the Fishes (Astrological & Archetypal Aeons)",
      summary: "Explores the transition of astrological aeons, specifically the Age of Pisces (The Two Fishes: one representing Christ, the other the Antichrist). Jung demonstrates how historical epochs correspond to deep archetypal movements within the collective unconscious, producing cultural shifts and spiritual renewals across millennia.",
      poseidonLesson: "You live at the turning of the ages. Understand the broader archetypal tides moving beneath contemporary history so you are never caught unprepared by cultural decay or rebirth.",
      howToAct: "Observe world events not as isolated news stories, but as archetypal currents unfolding across historical time. Position your enterprise accordingly."
    },
    {
      number: 7,
      title: "Chapter 7: The Prophecies of Nostradamus & Historical Fish Symbolism",
      summary: "Analyzes how the unconscious mind of prophets like Nostradamus tapped into archetypal collective movements before they materialized in historical events. Jung examines the symbol of the Fish in early Christianity, Judaism, and mystery schools as an emblem of spiritual renewal emerging from the unconscious ocean.",
      poseidonLesson: "Prophetic dreams and intuitive foresight are not magical anomalies: they occur when the conscious mind tunes into the deep currents of the collective ocean. Trust the warnings of your night visions.",
      howToAct: "Maintain your dream journal with absolute discipline. Treat every vivid prophetic vision as early reconnaissance of events preparing to manifest."
    },
    {
      number: 8,
      title: "Chapter 8: The Fish in Alchemy & Cathar Symbolism",
      summary: "Traces the evolution of the Fish symbol into medieval alchemy and Cathar mysticism. The alchemists saw the fish as the 'round stone' and the living spark concealed within dark, chaotic matter (Prima Materia). To extract the gold was to extract the divine spirit from the darkness of physical existence.",
      poseidonLesson: "Your gold claims in Zimbabwe are physical parables of your spiritual quest: you are digging through tons of dark rock to extract the pure, imperishable gold of the soul.",
      howToAct: "When laboring in the heat and dust of the claims, remind yourself: 'As with this earth, so with my soul. I am extracting divine substance from dark stone.'"
    },
    {
      number: 9,
      title: "Chapter 9: The Alchemical Interpretation of the Fish & Background to Symbolism",
      summary: "Deepens the psychological analysis of alchemical texts (Rosarium Philosophorum, Aurora Consurgens). Alchemical operations (Calcinatio, Solutio, Coagulatio, Coniunctio) are projections of the unconscious process of psychological transformation and shadow integration.",
      poseidonLesson: "The fires of hardship, loneliness, and betrayal that burned you in the past were not punishments: they were the alchemical Calcinatio burning away your childish illusions.",
      howToAct: "Do not mourn what the fire consumed. Thank God for the ash, for out of the ash rises the purified king."
    },
    {
      number: 10,
      title: "Chapter 10: Gnostic Symbols of the Self & The Structure of the Psyche",
      summary: "Jung explores Gnostic diagrams, the Ophite serpent, the Monad, and the Quaternity as primordial geometrical representations of psychic balance. Wholeness is always represented as a fourfold structure (Quaternity) rather than a threefold one, integrating the fourth excluded element: the Shadow/Feminine.",
      poseidonLesson: "True balance requires four pillars: Mind, Body, Soul, and Shadow. Leave none of the four out in the cold, or the missing pillar will collapse your house.",
      howToAct: "Structure your daily routine around the sacred fourfold balance: physical labor, intellectual study, spiritual communion, and tactical empire execution."
    }
  ]
};

// Update books array with upgraded chapters
let upgradedCount = 0;
let newChaptersCount = 0;

books.forEach((b) => {
  if (UPGRADED_CHAPTERS[b.id]) {
    const prevCount = (b.chapters || []).length;
    b.chapters = UPGRADED_CHAPTERS[b.id];
    upgradedCount++;
    newChaptersCount += b.chapters.length - prevCount;
    console.log(`[UPGRADED] ${b.title}: ${prevCount} -> ${b.chapters.length} detailed chapters`);
  }
});

// Also update brain.books
if (Array.isArray(brain.books)) {
  brain.books.forEach((b) => {
    if (UPGRADED_CHAPTERS[b.id]) {
      b.chapters = UPGRADED_CHAPTERS[b.id];
    }
  });
}

// Save back to disk
fs.writeFileSync(ANCIENT_BOOKS_FILE, JSON.stringify(books, null, 2));
fs.writeFileSync(BRAIN_FILE, JSON.stringify(brain, null, 2));

console.log(`Successfully upgraded ${upgradedCount} books with ${newChaptersCount} new rich chapters.`);
let totalChaps = 0;
books.forEach(b => totalChaps += (b.chapters || []).length);
console.log(`Total chapters across all 30 books now: ${totalChaps}`);

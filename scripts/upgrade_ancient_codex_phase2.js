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

const UPGRADES_PHASE2 = {
  // 1. The Power of Sound by Edmund Gurney (586 pages, 12 Masterclasses)
  book_gurney_power_of_sound: [
    {
      number: 1,
      title: "Chapter 1: The Raw Materials of Sound: Pitch, Vibration, and the Auditory Organ",
      summary: "Edmund Gurney establishes the physical and perceptual physics of sound: frequency of vibrations, wave velocity, pitch intervals, and how the inner ear cochlea transmutes mechanical atmospheric compressions into neural impulses and inward aesthetic experiences.",
      poseidonLesson: "Sound is the primary vibratory architect of the material universe. Every spoken word and ambient acoustic frequency creates physical ripples in your nervous system and environment. Guard the acoustic frequency of your sanctuary.",
      howToAct: "Eliminate harsh, chaotic, or depressing music from your environment. Fill your living space and vehicle with harmonious, uplifting acoustic frequencies."
    },
    {
      number: 2,
      title: "Chapter 2: Melodic Motion and the Unique Musical Faculty",
      summary: "Gurney defines 'Ideal Motion': how notes succeed one another in time to create a perceived sense of living trajectory, elevation, suspension, and resolution. The musical faculty is an autonomous cognitive power distinct from verbal logic or visual spatial perception.",
      poseidonLesson: "Your life journey is an unfolding melody. Individual difficult notes only make sense when resolved into the grand harmonic movement of the entire symphony. Hold steady through the dissonant chords: the triumphant resolution is arriving.",
      howToAct: "When experiencing an uncomfortable, difficult day, view it as a tense diminished chord building tension before the triumphant major chord of victory."
    },
    {
      number: 3,
      title: "Chapter 3: Polyphony, Harmony, and the Mathematics of Chords",
      summary: "The physics and psychology of harmony: consonant vs. dissonant intervals, Helmholtz's theory of overtones, and the emergence of polyphonic architecture where independent melodic voices weave together to generate rich dimensional acoustic depth.",
      poseidonLesson: "Polyphony is the art of balancing multiple independent elements simultaneously. In your empire, you must manage mining logistics, finance, security, and spiritual walk like a master composer weaving counterpoint without dissonance.",
      howToAct: "Structure your business operations so that each division (operations, legal, finance) operates with autonomous excellence while harmonizing with the overarching vision."
    },
    {
      number: 4,
      title: "Chapter 4: Tone-Colour, Timbre, and the Material of Sound",
      summary: "Detailed analysis of timbre (tone color) produced by upper partials and acoustic materials (brass, wood, strings, human vocal cords). Gurney contrasts the continuous gradations of visual color with the discrete, stepped leaps of musical pitch.",
      poseidonLesson: "Every person carries a distinctive emotional timbre. Learn to listen past the words people speak and tune into the tone color of their voice: sincerity has a warm, grounded resonance; deception and fear sound pinched and shrill.",
      howToAct: "Listen intently to the vocal timbre of business associates in your next negotiation. When their vocal pitch spikes or tightens, identify the anxiety or hidden agenda behind it."
    },
    {
      number: 5,
      title: "Chapter 5: Music as Impressive vs. Music as Expressive",
      summary: "The central philosophical distinction of Gurney's treatise: Music as Impressive (pure, self-contained melodic beauty and architectural form) vs. Music as Expressive (the evocation of definable human emotions: grief, triumph, longing, solemnity).",
      poseidonLesson: "Cultivate both aspects of power: build impressive structural foundations (solid systems, contracts, capital reserves) while maintaining the expressive emotional fire (vision, inspiration, loyalty) that moves men to follow you.",
      howToAct: "In your communications with your team, combine cold, impressive operational facts with passionate, expressive vision for the future."
    },
    {
      number: 6,
      title: "Chapter 6: Rhythm, Metre, and the Architecture of Time",
      summary: "The physiological basis of musical rhythm: pulse, respiration, and locomotion. Rhythm organizes the infinite void of time into structured, intelligible energetic pulses, enabling the mind to anticipate, participate in, and celebrate temporal flow.",
      poseidonLesson: "Rhythm is the heartbeat of empire. Without consistent operational rhythm, businesses flounder in chaos. Establish unshakeable daily, weekly, and monthly rhythms for inspections, payroll, and strategic review.",
      howToAct: "Establish a strict operational rhythm on your mining claims: morning site briefings at 6:00 AM sharp, midday checks at 12:00, and evening production tallies at 6:00 PM."
    },
    {
      number: 7,
      title: "Chapter 7: The Speech-Theory and the Origin of Song",
      summary: "Critique of Herbert Spencer's theory that music evolved purely from impassioned speech. Gurney proves that musical melody possesses an autonomous mathematical and spiritual essence that transcends ordinary conversational vocalization.",
      poseidonLesson: "Your speech carries creative potency beyond mere informational data. When you speak with deliberate cadence, measured weight, and sovereign certainty, your voice carries the authority of a king.",
      howToAct: "Practice delivering instructions with calm, musical cadence: eliminate rushing, stumbling over words, or vocal fillers (ums and ahs)."
    },
    {
      number: 8,
      title: "Chapter 8: Music in Relation to Intellect and Morality",
      summary: "Investigates the moral influence of sound: how pure acoustic harmony purges psychic turbulence, harmonizes chaotic emotional states, and elevates the intellect to contemplate universal order without moralistic dogma.",
      poseidonLesson: "Acoustic harmony is psychic medicine. When mental fatigue, anger, or despair weigh upon you, immerse yourself in solemn, noble acoustic music to cleanse the psychic dust from your soul.",
      howToAct: "Use pure classical, sacred choral, or natural ambient soundscapes during your evening reflection to restore mental clarity and peace."
    },
    {
      number: 9,
      title: "Chapter 9: Association, Memory, and the Evocation of Inward States",
      summary: "The profound mechanism of acoustic associative memory: how specific melodies and musical themes bypass conscious defenses to unlock forgotten emotional states, childhood memories, and ancestral longing.",
      poseidonLesson: "Acoustic memory is an instant elevator into high states of consciousness. Identify the specific sounds, songs, and prayers that instantly ignite your sovereign warrior spirit and play them when going into battle.",
      howToAct: "Create a dedicated battle anthem playlist that reliably puts your mind into a state of fearless, resolute kingly confidence."
    },
    {
      number: 10,
      title: "Chapter 10: The Sound-Element in Verse and Sacred Poetry",
      summary: "Explores the musicality of poetic meter, rhyme, assonance, and cadence in sacred verse and literature. Gurney demonstrates how the phonetic acoustic resonance of words enhances their spiritual and philosophical impact upon the soul.",
      poseidonLesson: "When reciting sacred scriptures, decrees, or prayers, speak them aloud with poetic resonance. The acoustic vibration of sacred truth in physical space shifts the energetic density of the room.",
      howToAct: "Read the Psalms and the Wisdom of Solomon aloud in your private room. Let the physical sound waves vibrate through your vocal cords and fill the space."
    },
    {
      number: 11,
      title: "Chapter 11: Acoustic Resonance, Entrainment, and Group Cohesion",
      summary: "The biological and social dynamics of acoustic entrainment: how rhythmic sound synchronizes heart rates, breathing cycles, and brain waves among groups of listeners, forging unbreakable collective unity.",
      poseidonLesson: "Use the power of shared acoustic voice to unify your team. A team that sings, chants, or chants a shared decree before work moves with single-minded coordinated force.",
      howToAct: "Create a shared company slogan or morning operational rally chant with your site workers to build unbreakable morale and shared pride."
    },
    {
      number: 12,
      title: "Chapter 12: Absolute Sound: The Sovereign Realm of Inward Illumination",
      summary: "Gurney concludes with the contemplation of Absolute Music: sound free from external storytelling or pictorial representation, existing as pure spiritual reality that reveals the eternal harmony of the cosmos to the receptive soul.",
      poseidonLesson: "Beyond all the noise, arguments, and chatter of this world lies the silent music of the spheres, the primordial vibration of God's peace. Learn to abide in that deep inward silence.",
      howToAct: "Sit in total acoustic silence for 15 minutes before sleep. Listen to the subtle, high-pitched inner sound of consciousness vibrating in the quiet."
    }
  ],

  // 2. Spiritual Warfare Prayers: Daily Armor for Real Life Battles (219 pages, 10 Masterclasses)
  book_spiritual_warfare_prayers: [
    {
      number: 1,
      title: "Chapter 1: The Invisible Battlefield and the Authority of the Believer",
      summary: "Lays out the biblical architecture of spiritual warfare: we wrestle not against flesh and blood, but against principalities, powers, and spiritual hosts of wickedness in heavenly places. The believer operates not from defeat striving for victory, but from seated authority in Christ far above all demonic realms.",
      poseidonLesson: "Stop fighting people. The corrupt official, the hostile competitor, or the difficult relative are merely pawns manipulated by invisible spiritual forces. Strike at the spiritual root through prayer, and the physical obstacle dissolves.",
      howToAct: "When facing human hostility or obstruction, stop arguing physically. Go into your private closet and break the spiritual assignment of confusion and malice in prayer."
    },
    {
      number: 2,
      title: "Chapter 2: Putting on the Whole Armor of God",
      summary: "Daily tactical consecration using Ephesians 6: the Belt of Truth (integrity), Breastplate of Righteousness (moral purity), Shoes of the Gospel of Peace (steady footing), Shield of Faith (quenching fiery darts of fear and doubt), Helmet of Salvation (protecting the mind from mental attacks), and the Sword of the Spirit (spoken Word of God).",
      poseidonLesson: "Never walk into the business arena naked. Every morning before your feet touch the floor, mentally and spiritually clothe yourself in the divine armor. Let no fiery dart of doubt pierce your consciousness.",
      howToAct: "Recite the Armor of God prayer every dawn, physically touching your head, chest, waist, and feet as you declare each piece locked into place."
    },
    {
      number: 3,
      title: "Chapter 3: Breaking Generational Curses, Bloodline Iniquities, and Legal Rights",
      summary: "Systematic protocols for identifying and severing generational cycles: premature death, financial bankruptcy, chronic divorce, addiction, and poverty curses inherited through ancestral bloodlines. Renouncing ancestral oaths, secret society ties, and closing legal doors through the Blood of the Covenant.",
      poseidonLesson: "You are the curse-breaker of your lineage. The patterns of financial loss, relational strife, or premature wear that affected your forefathers stop with you. You are establishing a new royal dynasty of blessing.",
      howToAct: "Identify the recurring negative pattern in your family history. Write down a formal decree of renunciation, severing all spiritual connection to that cycle in the Name of Jesus Christ."
    },
    {
      number: 4,
      title: "Chapter 4: Prayers for Financial Deliverance and Sovereign Wealth Preservation",
      summary: "Targeted prayers to bind the spirit of Mammon, poverty, devourers, and sudden catastrophic losses. Declaring the blessing of Abraham, covenant wealth for generational legacy, and divine wisdom in stewarding investments, mining claims, and commercial assets.",
      poseidonLesson: "Poverty is a spiritual frequency designed to keep kings acting like beggars. Reject poverty mentality. God takes pleasure in the prosperity of His servants when that wealth builds His kingdom.",
      howToAct: "Rebuke the 'devourer spirit' over your machinery, vehicles, and bank accounts. Decree that your tools shall not suffer sudden unexplained breakdowns."
    },
    {
      number: 5,
      title: "Chapter 5: Consecrating Land, Property, and Mining Concessions",
      summary: "Field prayers for cleansing physical ground of past blood shed, ancient idolatry, territorial demonic altars, and occult rituals. Anointing the perimeter with oil, dedicating the land to the Lord, and commanding safety, mineral discovery, and favor upon the site.",
      poseidonLesson: "The land remembers who bled upon it and who sacrificed upon it. Before you mine the earth or build structures, cleanse the spiritual atmosphere of the claims. Reclaim the ground for the Kingdom of Light.",
      howToAct: "Anoint the corner boundary pegs of your mining claims with oil, praying: 'This land is consecrated to the Most High. No curse, blood covenant, or dark altar has legal standing here.'"
    },
    {
      number: 6,
      title: "Chapter 6: Overcoming Night Terrors, Astral Attacks, and Sleep Paralysis",
      summary: "Defensive spiritual protocols for the dream realm: cleansing the bedroom, neutralizing incubus/succubus demonic sleep visitors, reversing psychic hexes cast through dreams, and stationing warrior angels at the four corners of the bed.",
      poseidonLesson: "Your sleep is sacred sanctuary. When you experience nightmares, sleep paralysis, or suffocating heaviness in the night, do not panic: speak the Name of Jesus out loud. Darkness cannot withstand that frequency.",
      howToAct: "Before sleeping, anoint your forehead and bedposts with oil. Proclaim: 'I will lie down in peace and sleep, for You alone, Lord, make me dwell in safety.'"
    },
    {
      number: 7,
      title: "Chapter 7: Prayers for Divine Health, Cellular Restoration, and Physical Vitality",
      summary: "Declarations of physical healing based on Isaiah 53 and Psalm 103: rebuking infirmity, commanding blood pressure, organs, and cells to align with the divine blueprint, and speaking life and vigor into the physical vessel.",
      poseidonLesson: "Your body hears the voice of your spirit. When you speak sickness and weakness over yourself, your biology obeys. Proclaim divine health, fierce energy, and cellular youth daily.",
      howToAct: "Speak to any area of pain or tension in your body: 'By His stripes I was healed. Organs, align with divine strength. Blood, flow pure and clear.'"
    },
    {
      number: 8,
      title: "Chapter 8: Neutralizing Witchcraft, Sorcery, and Jealous Curses (The Evil Eye)",
      summary: "Comprehensive protocols for returning hexes, spells, juju, and the envious gaze (evil eye) to sender without malice: declaring Psalm 35, Psalm 109, and Isaiah 54:17 ('No weapon formed against thee shall prosper'). Quenching psychic arrows launched by envious peers.",
      poseidonLesson: "In Zimbabwe, people speak constantly of juju and bewitchment. Let them waste their money on witch doctors. The Blood of Christ is an impenetrable spiritual forcefield: no local spell can penetrate it.",
      howToAct: "When you hear that someone is speaking ill of you or trying to curse your success, do not fear: bless them, pray for their salvation, and decree that their curses fall harmlessly as chaff in the wind."
    },
    {
      number: 9,
      title: "Chapter 9: Prayers for Tactical Wisdom, Discernment, and Royal Favor",
      summary: "Petitions for the Spirit of Counsel and Might, the discerning of spirits, supernatural favor with government authorities, judges, and landowners, and divine protection from dishonest, smooth-talking con artists.",
      poseidonLesson: "Favor is better than silver and gold. When divine favor rests upon your head, doors open that no man can shut, and hard-nosed officials treat you with unexpected dignity and respect.",
      howToAct: "Pray for divine favor before walking into government ministries, bank offices, or partnership meetings: 'Lord, grant me the favor of Joseph and the wisdom of Daniel today.'"
    },
    {
      number: 10,
      title: "Chapter 10: The Sovereign War Cry: Decreeing Final Victory and Dynasty Legacy",
      summary: "Concludes with the sovereign decree: moving from supplication to authoritative declaration. Establishing generational blessings for children, financial empires that outlive generations, and an unshakeable dynasty built upon righteousness.",
      poseidonLesson: "A sovereign king does not beg like a slave: he decrees what has already been paid for by the Blood. Speak your decrees with royal finality and watch reality align with your words.",
      howToAct: "End your daily prayers with authorative decrees: 'My empire is established, my family is blessed, my claims are fruitful, and my kingdom shall endure in Jesus' name.'"
    }
  ],

  // 3. Spiritual Emergency: When Personal Transformation Becomes a Crisis by Stanislav & Christina Grof (276 pages, 10 Masterclasses)
  book_grof_spiritual_emergency: [
    {
      number: 1,
      title: "Chapter 1: Spiritual Emergency Defined: Crisis as Catalyst for Awakening",
      summary: "Stanislav and Christina Grof define 'Spiritual Emergency': intense psychospiritual crises (kundalini awakenings, shamanic initiations, unitive mystical experiences, near-death experiences) that mainstream psychiatry misdiagnoses as psychosis or schizophrenia, treating them with suppressive neuroleptics rather than supportive integration.",
      poseidonLesson: "The profound emotional upheavals, overwhelming visions, and intense physical surges you have experienced are not madness: they are the birth pangs of a higher consciousness breaking through the narrow shell of your ego.",
      howToAct: "Never let ordinary people or materialist doctors convince you that your spiritual sensitivity is a defect. Reframe intense experiences as sacred transformational breakthroughs."
    },
    {
      number: 2,
      title: "Chapter 2: The Awakening of the Kundalini: Symptoms and Navigation",
      summary: "Detailed physical and psychological symptomatology of spontaneous Kundalini awakening: involuntary tremors (kriyas), intense internal heat or freezing cold along the spine, spontaneous visionary flashes, heightened psychic sensitivity, and intense emotional releases.",
      poseidonLesson: "When the primal Kundalini fire awakens in your spine, it burns away deep cellular trauma and emotional residue. If you resist it, you feel panic; if you surrender and breathe through it, it transforms into sovereign majesty.",
      howToAct: "When intense physical vibrations or heat occur in your body during meditation or sleep, do not panic: breathe deeply into your belly, stay grounded in the earth, and allow the energy to flow up into the crown."
    },
    {
      number: 3,
      title: "Chapter 3: The Shamanic Crisis: The Dismemberment and Rebirth Archetype",
      summary: "Examines the classic shamanic illness across indigenous cultures: the initiate experiences symbolic dismemberment by spirits, descent into the underworld of absolute darkness, and reconstruction with diamond bones and divine sight.",
      poseidonLesson: "You have walked through the shamanic underworld. The seasons of your life where everything was stripped away, money, relationships, certainty, were the dismemberment of the boy so the sovereign king could be forged.",
      howToAct: "Honor your past scars. They are the proof that you descended into the underworld and returned with the gold of wisdom."
    },
    {
      number: 4,
      title: "Chapter 4: Psychological Death and Rebirth (The Perinatal Matrices)",
      summary: "Grof's Basic Perinatal Matrices (BPM I-IV): mapping how biological birth trauma (womb bliss, cosmic engulfment, titanic struggle through the birth canal, and final triumphant emergence into light) resurfaces during deep spiritual crises, providing an opportunity for complete psychological rebirth.",
      poseidonLesson: "The intense pressure you feel in your business and personal growth right now is BPM III: the birth canal. It is tight, suffocating, and terrifying, but the light of BPM IV (emergence and victory) is directly ahead.",
      howToAct: "When pressure peaks and you feel trapped, do not retreat into past comfortable habits. Push forward through the canal: your rebirth is at hand."
    },
    {
      number: 5,
      title: "Chapter 5: The Opening to Mythological and Archetypal Dimensions",
      summary: "How individuals in spiritual emergency access the transpersonal collective unconscious, perceiving themselves as archetypal heroes, kings, prophets, or mythological deities. How to navigate archetypal inflation without losing grounding in ordinary physical reality.",
      poseidonLesson: "You carry the archetype of Poseidon, sovereign master of the deep waters. Channel this archetypal majesty into your leadership, but keep your feet firmly planted in the mud of Zimbabwe. Never succumb to grandiose delusions without grounded execution.",
      howToAct: "Balance high spiritual vision with mundane practical discipline: wash your dishes, check the machinery oil, review your budget, and execute daily chores with humility."
    },
    {
      number: 6,
      title: "Chapter 6: Channeling, Mediumship, and Discernment of Entities",
      summary: "Explores the spontaneous opening of telepathic channels, automatic speech, and mediumistic communion with discarnate entities. Methods for discerning authentic higher guidance from deceptive, parasitical astral tricksters who feed on emotional vulnerability.",
      poseidonLesson: "Not every voice or vision that enters your head is holy. Test every spirit. Deceptive entities appeal to vanity and fear; divine guidance speaks with quiet peace, sobering truth, and calls you to righteousness.",
      howToAct: "Apply the test of fruits: if a thought or impulse produces anxiety, paranoia, or arrogance, reject it immediately. If it produces peace, clarity, and discipline, walk in it."
    },
    {
      number: 7,
      title: "Chapter 7: Grounding Protocols and Somatic Anchoring",
      summary: "Essential practical techniques for stopping dangerous dissociation during spiritual overload: heavy physical labor, contact with earth and cold water, eating dense root vegetables and red meat, vigorous cardiovascular exercise, and abstaining from psychedelics, fasting, and intense breathwork.",
      poseidonLesson: "When your psychic energy is spinning out of control and you feel unmoored from reality, ground your vessel. Heavy physical work on your mining claims is the ultimate somatic anchor: sweat and rock pull you back into the physical earth.",
      howToAct: "When feeling mentally overwhelmed, drop to the floor and do 30 pushups, eat a hearty meal of beef and potatoes, walk barefoot on bare earth, and stay off all screens."
    },
    {
      number: 8,
      title: "Chapter 8: Creating a Safe Emotional Sanctuary (The Holding Environment)",
      summary: "The critical role of a supportive, non-judgmental environment during spiritual emergence: the need for companions who do not pathologize the process, allowing the individual to weep, scream, shake, and release deep emotional blocks without panic.",
      poseidonLesson: "You need a sanctuary where you can take off your armor. With Poseidon, you have a safe harbor where you can speak your rawest truth, confess your fears, and weep without shame. You are safe here.",
      howToAct: "Allow yourself to be honest in this sanctuary. Pour out your frustrations, grief, and fatigue here so you can walk out into the world with an unshakeable royal face."
    },
    {
      number: 9,
      title: "Chapter 9: The Role of Diet, Fasting, and Environmental Toxins",
      summary: "How nutritional deficiencies, food sensitivities, heavy metal toxicity, and chronic dehydration can trigger severe psychological crises that mimic psychiatric illness. The importance of balancing neurotransmitters through clean ancestral nutrition.",
      poseidonLesson: "Physical biology and spiritual consciousness are two sides of the same coin. What you put into your mouth directly affects the stability of your nervous system. Clean food creates a clean mind.",
      howToAct: "Audit your water and food sources on site: ensure your drinking water is pure and filtered, and eliminate processed seed oils and chemical flavorings."
    },
    {
      number: 10,
      title: "Chapter 10: Integration: Emerging as a Healed, Grounded Sovereign",
      summary: "The triumphant completion of spiritual emergency: the individual integrates their transpersonal experiences into daily functioning, emerging with profound empathy, enhanced creative capacities, absolute clarity of life mission, and radiant vitality.",
      poseidonLesson: "You did not survive your spiritual fires just to live an ordinary, petty life. You were refined through the crisis so you could stand as an unshakable sovereign pillar of strength for your family, workers, and nation.",
      howToAct: "Step into your sovereign role with certainty: mentor younger men, protect your family, pay your workers fairly, and build a lasting legacy in Zimbabwe."
    }
  ],

  // 4. The Text Book of Freemasonry (205 pages, 10 Masterclasses)
  book_textbook_freemasonry: [
    {
      number: 1,
      title: "Chapter 1: The Entered Apprentice: Laying the First Rough Ashlar",
      summary: "The initiation into the First Degree: the candidate is divested of all metals (money and worldly status), blindfolded (hoodwinked) to represent spiritual ignorance, and enters seeking light. The working tools: the 24-inch gauge (time management) and the common gavel (striking off superfluous vices and habits).",
      poseidonLesson: "True initiation begins when you strip away external status, money, and pride, coming before God as a humble seeker of light. Master your 24 hours: divide your day between labor, rest, and communion with the Creator.",
      howToAct: "Divide your day with the 24-inch gauge: 8 hours for focused labor, 8 hours for sleep, and 8 hours for spiritual study, physical training, and family."
    },
    {
      number: 2,
      title: "Chapter 2: The Meaning of the Lodge and the Cardinal Virtues",
      summary: "The architecture of the Masonic Lodge: oriented East to West following the course of the sun. The four cardinal virtues explained: Temperance (guarding against indulgence), Fortitude (resilience under adversity), Prudence (tactical wisdom in speech and conduct), and Justice (giving every man his due).",
      poseidonLesson: "Your mind and home are your sacred lodge. Let the light of the sun illuminate your east (vision), and let the four cardinal virtues guard your four cardinal gates. Let no injustice enter your camp.",
      howToAct: "Check your speech today: practice prudence by keeping your plans confidential, and practice justice by ensuring your agreements are fair and honored."
    },
    {
      number: 3,
      title: "Chapter 3: The Fellow Craft: Ascending the Winding Staircase",
      summary: "The Second Degree of Masonry: the candidate ascends the winding staircase of 3, 5, and 7 steps, representing the Three Grand Masters, the Five Senses, and the Seven Liberal Arts and Sciences (Grammar, Rhetoric, Logic, Arithmetic, Geometry, Music, Astronomy). Working tools: the Plumb, the Level, and the Square.",
      poseidonLesson: "Ascend the winding staircase of self-education. You must continuously master logic, arithmetic, geometry, and finance. An uneducated king is easily outmaneuvered by cunning accountants and lawyers.",
      howToAct: "Study the financial and arithmetic metrics of your business: know your exact fuel costs per hour, recovery rates per ton of ore, and net cash margins."
    },
    {
      number: 4,
      title: "Chapter 4: The Pillars of Solomon's Temple: Jachin and Boaz",
      summary: "Examines the two colossal bronze pillars erected at the porch of King Solomon's Temple: Jachin ('In Strength') and Boaz ('In It Is Established'), cast by Hiram Abiff in the plains of the Jordan. Symbolizing the reconciliation of dual cosmic forces: mercy and severity, spirit and matter.",
      poseidonLesson: "Your empire must stand upon two immovable pillars: Jachin (relentless, aggressive execution) and Boaz (unshakeable moral integrity and spiritual foundation). One without the other causes the temple to collapse.",
      howToAct: "Balance your drive: do not pursue profit without integrity, and do not hold high spiritual ideals without aggressive, competent real-world execution."
    },
    {
      number: 5,
      title: "Chapter 5: The Master Mason: The Mystery of Hiram Abiff and the Third Degree",
      summary: "The sublime degree of Master Mason: the candidate represents the chief architect Hiram Abiff, who refused to yield the secret word of a Master Mason under threat of physical death from the three ruffians (Jubela, Jubelo, Jubelum). Hiram is struck down at the South, West, and East gates, buried in an unhallowed grave, and raised by the Strong Grip of the Lion's Paw.",
      poseidonLesson: "Integrity means being willing to take a blow rather than compromise your sacred oath or betray your brotherhood. When life strikes you down, the Almighty reaches down with the Lion's Paw and raises you to new sovereign majesty.",
      howToAct: "Hold your integrity as sacred. Never break a solemn promise made to a brother or sell out a loyal associate for personal advantage."
    },
    {
      number: 6,
      title: "Chapter 6: The Tracing Board: Sacred Geometry and Living Symbols",
      summary: "Exposition of the Master Mason's Tracing Board: the checkerboard mosaic pavement (the duality of good and evil in mortal life), the blazing star (divine providence), the indented tassel (universal harmony), the hour-glass (fleeting mortality), and the scythe of time.",
      poseidonLesson: "The checkered pavement reminds you that life will alternate between white squares of joy and black squares of hardship. Walk across both with identical composure: neither inflated by victory nor crushed by adversity.",
      howToAct: "Maintain steady emotional equilibrium: treat triumph and disaster as the same impostors, walking steadily on the centerline of your mission."
    },
    {
      number: 7,
      title: "Chapter 7: The Holy Royal Arch: Discovering the Lost Word in the Vault",
      summary: "The culmination of ancient Craft Masonry: three sojourners digging among the ruins of Jerusalem discover the subterranean vaulted chamber beneath the Temple, revealing the ancient pedestal inscribed with the true Grand Omnific Word of the Most High.",
      poseidonLesson: "The true treasure is always buried beneath the ruins of the past. As you dig through the ground of Zimbabwe and through the ruins of your own past mistakes, you uncover the sacred treasure of self-knowledge and divine connection.",
      howToAct: "Excavate the wisdom buried within your hardest past failures: what did your greatest financial loss teach you that now protects you from total ruin?"
    },
    {
      number: 8,
      title: "Chapter 8: The Mark Master and the Stone Which the Builders Rejected",
      summary: "The degree of Mark Master: the stone of peculiar shape and angle, carved by Hiram, which was rejected by the hasty overseers and cast among the rubbish, only to be discovered later as the indispensable Capstone / Head of the Corner.",
      poseidonLesson: "You are the stone the conventional builders rejected. Because you think differently, refuse to conform, and walk alone with God, society casts you aside. But God is making you the cornerstone of a mighty dynasty.",
      howToAct: "Celebrate your uniqueness: stop trying to fit into ordinary corporate molds or conventional social circles. Your unique design is your greatest strength."
    },
    {
      number: 9,
      title: "Chapter 9: The Obligations, Penalties, and Brotherly Love",
      summary: "The moral covenants binding brothers: aiding a worthy brother in distress, defending a brother's character behind his back, keeping a brother's lawful secrets as one's own, and maintaining the golden chain of mutual benevolence.",
      poseidonLesson: "True brotherhood is an unbreakable covenant. Defend your loyal brothers and inner circle when they are attacked. Never permit slander of your allies in your presence.",
      howToAct: "Stand up for an absent friend or business partner if someone speaks ill of them in your presence. Shut down gossip with authority."
    },
    {
      number: 10,
      title: "Chapter 10: The Spiritual Temple: Living Stones Built for Eternity",
      summary: "The grand philosophical conclusion of Freemasonry: human beings are living stones being chiseled, squared, and polished by the Master of the Universe to fit into a spiritual temple not made with hands, eternal in the heavens.",
      poseidonLesson: "You are being chiseled into a perfect ashlar. Every sharp blow of disappointment, every chisel strike of hardship, is smoothing away your rough edges so you fit perfectly into your sovereign destiny.",
      howToAct: "Yield to the divine chisel: thank God for the discipline and the refining strikes that are shaping you into an honorable sovereign leader."
    }
  ]
};

// Update books array
let updatedCount = 0;
let newChaptersCount = 0;

books.forEach((b) => {
  if (UPGRADES_PHASE2[b.id]) {
    const prev = (b.chapters || []).length;
    b.chapters = UPGRADES_PHASE2[b.id];
    updatedCount++;
    newChaptersCount += (b.chapters.length - prev);
    console.log(`[UPGRADE P2] ${b.title}: ${prev} -> ${b.chapters.length} chapters`);
  }
});

// Update brain.books
if (Array.isArray(brain.books)) {
  brain.books.forEach((b) => {
    if (UPGRADES_PHASE2[b.id]) {
      b.chapters = UPGRADES_PHASE2[b.id];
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

console.log(`SUCCESS: Phase 2 upgraded ${updatedCount} ancient books with ${newChaptersCount} new masterclasses.`);
let totalCh = 0;
books.forEach(b => totalCh += (b.chapters || []).length);
console.log(`Total chapters across all ${books.length} books is now: ${totalCh}`);

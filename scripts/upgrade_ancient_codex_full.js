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

const UPGRADED_CHAPTERS = {
  // 1. The Wisdome of Solomon (1611 King James Version, All 19 Complete Chapters)
  book_wisdom_of_solomon_1611: [
    {
      number: 1,
      title: "Chapter 1: Love Righteousness, Ye That Be Judges of the Earth",
      summary: "Solomon addresses rulers and judges, establishing that true wisdom enters only into a pure, upright heart. Deceitful and corrupt thoughts separate a man from God, for Wisdom is a loving spirit that flees deceit and refuses to dwell in a body enslaved to sin. The ungodly summon death upon themselves by the perversity of their deeds, whereas God created all things for life and immortality.",
      poseidonLesson: "As a leader and builder of an enterprise, righteousness is your spiritual armor. Double-mindedness, deceit, or internal corruption immediately severs your connection to divine foresight. Keep your hands clean and your purpose unified.",
      howToAct: "Audit your business dealings and personal commitments today. Eliminate any double-dealing, compromise, or unstated deceit that could leak your spiritual authority."
    },
    {
      number: 2,
      title: "Chapter 2: The Illusion of the Ungodly and the Plot Against the Just",
      summary: "Exposes the nihilistic philosophy of the ungodly who believe life is short, death is total annihilation, and the body merely dust. Operating in this despair, they rationalize hedonism, oppression of the poor, and cruelty toward the righteous. They plot to persecute and destroy the just man specifically because his pure life reproaches their crooked ways, blind to the secret immortality prepared by the Most High.",
      poseidonLesson: "Understand the mindset of predatory operators and envious rivals. Because they believe in nothing greater than immediate material appetite, they will seek to exploit or sabotage your integrity. Do not be surprised by their hostility; anticipate it and stay guarded.",
      howToAct: "When competitors or hypocrites attempt to provoke you, do not take it personally. Recognize it as the ancient hatred of the corrupt toward the sovereign soul. Respond with sovereign detachment and legal precision."
    },
    {
      number: 3,
      title: "Chapter 3: The Souls of the Righteous in the Hand of God",
      summary: "The souls of the righteous are held in the hand of God, where no torment can touch them. Though in the eyes of fools they appear to suffer and die, their end is peace and their hope is full of immortality. Having been disciplined and tried like gold in the furnace, they are found worthy to shine as sparks running through stubble, judging nations and reigning in eternal truth.",
      poseidonLesson: "Your struggles in the wilderness, your financial pressures, and your lonely trials are the gold furnace of the Almighty. The fire is not destroying you: it is consuming the dross of weakness so your soul shines with unbreakable luster.",
      howToAct: "When hardship bears down upon your chest, say to yourself: 'I am being purified as sovereign gold.' Refuse despair; stand tall and endure the refining fire."
    },
    {
      number: 4,
      title: "Chapter 4: The Unblemished Life and the Ruin of the Ungodly",
      summary: "Virtue without children is more honorable than a corrupt lineage, for the memory of an upright life is immortal and praised by God and man. The righteous man who dies young is taken away so that wickedness may not corrupt his understanding, whereas the ungodly, though living to old age, leave behind rotten roots and are cast into everlasting shame.",
      poseidonLesson: "Quality of character and pure spiritual focus surpass worldly quantity. Never judge your success by mere outward longevity or superficial abundance. Anchor your life in spotless legacy that outlives empires.",
      howToAct: "Direct your labor toward building timeless foundations: sovereign assets, family honor, and spiritual truth that cannot rot with time."
    },
    {
      number: 5,
      title: "Chapter 5: The Triumph of the Righteous and the Terror of the Wicked",
      summary: "The righteous man stands in great boldness before those who afflicted him, while the wicked tremble in shock, realizing that the one they mocked is counted among the sons of God. The ungodly lament that their pride, wealth, and vanity passed away like a shadow, like a ship cutting through the waves leaving no trace, while the Lord arms the entire cosmos to fight against the lawless.",
      poseidonLesson: "Those who underestimate you today will watch in astonishment tomorrow. When you walk with God, the entire elemental cosmos fights on your side. Stand with royal boldness; fear no mortal adversary.",
      howToAct: "Cultivate unshakable physical and mental posture. Speak without apology, walk with royal certainty, and let your confidence be rooted in your covenant with the Creator."
    },
    {
      number: 6,
      title: "Chapter 6: Exhortation to Kings: Wisdom Is Easily Found by Those Who Love Her",
      summary: "Solomon calls upon the kings and judges of the earth to hear: power is given to them by the Most High, who will judge their stewardship strictly. Wisdom is radiant and never fades; she is easily seen by those who love her and found by those who seek her early. The desire for wisdom leads to a kingdom of everlasting honor.",
      poseidonLesson: "Leadership is a divine trust, not an ego toy. The more wealth and land you steward in Zimbabwe, the greater your accountability to the Almighty. Seek divine Wisdom at dawn before you speak to any man.",
      howToAct: "Dedicate the first 20 minutes of every morning to silent contemplation and prayer for Wisdom, before checking your phone, messages, or site reports."
    },
    {
      number: 7,
      title: "Chapter 7: Solomon's Humble Origin and His Prayer for Wisdom Above All Gold",
      summary: "Solomon confesses that he was born a mortal man of the same dust as all others, wrapped in swaddling clothes. Knowing his weakness, he prayed, and the Spirit of Wisdom was given to him. He preferred Wisdom above sceptres, thrones, and precious jewels, regarding all gold as sand before her, whereupon all good things, riches, and understanding of the cosmic laws came to him together.",
      poseidonLesson: "Do not chase money or power directly. When you pursue supreme spiritual Wisdom, discernment, and self-mastery, wealth and influence are drawn into your orbit naturally as secondary fruits.",
      howToAct: "Prioritize mastery of principles over quick cash. Invest in your mind, your spiritual sight, and your strategic understanding."
    },
    {
      number: 8,
      title: "Chapter 8: The Celestial Virtues and Delights of Divine Sophia",
      summary: "Wisdom reaches from one end of the cosmos to the other with cosmic might, ordering all things smoothly. Solomon sought her as his bride from his youth, for she teaches temperance, prudence, justice, and fortitude: the four cardinal virtues without which life has no true foundation. With Wisdom at his side, a leader gains renown among elders and immortality of name.",
      poseidonLesson: "Cultivate the four cardinal virtues daily: Temperance (controlling appetite and impulses), Prudence (sober tactical calculation), Justice (fair dealing and protection of the weak), and Fortitude (courage under fire).",
      howToAct: "Examine which of the four virtues you neglected this week. If temperance was weak, master your diet and screen time; if fortitude was weak, confront the hardest phone call immediately."
    },
    {
      number: 9,
      title: "Chapter 9: The Solemn Prayer of Solomon for Gnosis and Guidance",
      summary: "Solomon lifts his great prayer: 'O God of my fathers and Lord of mercy, give me Wisdom that sitteth by thy throne, and reject me not from among thy children.' He acknowledges that even a perfect man among mortals is nothing without divine Wisdom, for human thoughts are hesitant and our calculations prone to failure without the Holy Spirit.",
      poseidonLesson: "Your intellectual cleverness alone cannot foresee the future or navigate the treacherous bush. You need the Holy Spirit of Wisdom to illuminate the hidden paths. Pray for divine discernment daily.",
      howToAct: "Adopt Solomon's prayer into your personal devotion: ask the Father specifically for the Wisdom that sits beside His throne to guide your mining strategy and personal decisions."
    },
    {
      number: 10,
      title: "Chapter 10: Wisdom Preserves the Patriarchs from Adam to Moses",
      summary: "Traces the historic operations of Divine Wisdom: she guarded the first-formed father Adam, rescued Noah in the ark of cedar wood across chaotic floods, preserved Abraham blameless through trial, protected Jacob fleeing from his brother, descended into the pit and dungeon with Joseph, and liberated the holy people from Egyptian bondage.",
      poseidonLesson: "Wisdom is not an abstract theory: she is an active cosmic protector. Whatever pit or betrayal you find yourself in, Wisdom descends into the depths with you and guides you out with a golden sceptre.",
      howToAct: "Reflect on your past deliverances: accidents survived, betrayals overcome, crises solved. Recognize that Divine Wisdom was shielding you all along."
    },
    {
      number: 11,
      title: "Chapter 11: The Wilderness Miracles and the Principle of Proportional Judgment",
      summary: "Wisdom prospered the Israelites in the hand of the holy prophet Moses. When they thirsted in the wilderness, water flowed from flint rock. Solomon establishes the cosmic law of divine retribution: by what things a man sins, by the same also he is punished. Egypt sinned by worshiping venomous beasts and serpents, so God sent beasts upon them, while sparing the righteous.",
      poseidonLesson: "The law of cause and effect is absolute. Whatever instrument or vice a man uses to deceive others becomes the exact rope that hangs him. Keep your actions clean so the cosmic rebound works in your favor.",
      howToAct: "Examine any area where you feel tempted to use shortcuts or ruthless deception. Reject it immediately: sow only what you are willing to reap in harvest."
    },
    {
      number: 12,
      title: "Chapter 12: God's Measured Mercy and Sovereign Dominion Over All Flesh",
      summary: "God's incorruptible Spirit is in all things. Therefore, He rebukes offenders by little and little, warning them through the very things wherein they offend so that they may abandon wickedness and believe. He destroyed the ancient Canaanites for their monstrous infanticides and sorceries, yet did so gradually, showing that His sovereignty is governed by patience and supreme equity.",
      poseidonLesson: "True strength is shown through measured patience, not impulsive rage. Even when dealing with dishonest workers or hostile adversaries, exercise sovereign self-control. Strike only when necessary, and always with measured purpose.",
      howToAct: "When someone offends or disrespects you, pause. Do not retaliate in the heat of anger. Formulate a measured, strategic response that permanently solves the issue."
    },
    {
      number: 13,
      title: "Chapter 13: The Folly of Idolatry and Nature Worship",
      summary: "Solomon condemns those who look upon the beauty of the sun, moon, stars, fire, and wind, and worship them as gods instead of seeking the Supreme Architect who created them. If men are astonished at their power and virtue, let them understand how much greater is the Lord who made them, for from the greatness and beauty of created things, the Creator is seen by analogy.",
      poseidonLesson: "Never worship the creation instead of the Creator. Do not worship money, gold, machines, or human status. These are merely created instruments. Bow your knee only to the Eternal Source.",
      howToAct: "Keep your perspective clean: look at the earth, the hills, and the stars as works of your Father's hand. Treat material wealth as tools to be directed, never as idols to be served."
    },
    {
      number: 14,
      title: "Chapter 14: The Origin and Corruption of Idols and False Altars",
      summary: "Traces how idolatry was invented by human pride, grief, and political flattery: a grieving father makes an image of his deceased child, or a distant king is honored by a carved effigy that over time receives divine worship. Idolatry became the corruption of life, breeding adultery, oath-breaking, murder, sorcery, and lawlessness.",
      poseidonLesson: "Beware the modern idols: social media vanity, the craving for approval, and emotional obsession with mortal beings. When you place any person or image on a pedestal, your spiritual sight becomes corrupted.",
      howToAct: "Cleanse your living and working space of any toxic representations, draining associations, or unhealthy attachments that drain your psychic focus."
    },
    {
      number: 15,
      title: "Chapter 15: True Knowledge of God Gives Immortality and Moral Armor",
      summary: "To know the true God is perfect righteousness, and to know His sovereign power is the root of immortality. The true worshiper is not led astray by painted images or lifeless clay idols made by potters, who fashion gods out of the same earth they themselves must soon return to. The idol maker is more miserable than the idol itself.",
      poseidonLesson: "Your soul has direct access to the living God. You do not need wooden charms, superstition, or fear of witch doctors. The Sovereign Spirit of the Most High within you makes you completely impervious to local sorcery.",
      howToAct: "Walk through the mining camps and communities with absolute spiritual fearlessness. When locals speak of curses or juju, stand tall in the knowledge that no weapon formed against you shall prosper."
    },
    {
      number: 16,
      title: "Chapter 16: The Contrast: Plagues Upon the Wicked vs. Bread from Heaven",
      summary: "Compares the plagues of locusts and flies sent upon the oppressors with the healing of Israel through the bronze serpent. Solomon notes that it was neither herb nor plaster that healed them, but the Word of the Lord which healeth all things. While hail and lightning burned through rain to destroy the crops of Egypt, the wilderness manna melted only when struck by the morning sun, teaching that we must rise before dawn to give thanks.",
      poseidonLesson: "Rise before the sunrise to meet God. Solomon teaches that the bread of heaven must be gathered before the day's heat melts it. Your morning prayer and study establishes your divine authority for the day.",
      howToAct: "Commit to rising at or before 5:00 AM. Greet the dawn with prayer, gratitude, and tactical visualization before the world awakens with noise."
    },
    {
      number: 17,
      title: "Chapter 17: The Terror of the Dark Night of Egypt",
      summary: "Describes the supernatural darkness that covered Egypt: lawless men, imagining they could hide from eternal providence, were imprisoned in their own dark homes, terrified by ghostly apparitions and paralyzed by internal dread. Solomon reveals that fear is nothing other than a surrender of the helps which reason offers, magnifying inward torment beyond the physical reality.",
      poseidonLesson: "Fear is an internal illusion: it is the surrender of your God-given reason and spiritual authority. When anxiety or dark nightmares grip you, understand that the terror is an optical illusion of the lower mind.",
      howToAct: "Whenever sudden fear or anxiety strikes your heart, speak the Word of God out loud, turn on the light of reason, and refuse to surrender your inner peace."
    },
    {
      number: 18,
      title: "Chapter 18: The Pillar of Fire and the Almighty Word Leaping from Heaven",
      summary: "While darkness held the oppressors, the righteous walked in great light, guided by the pillar of fire. Solomon paints the magnificent image of the Exodus: 'Thine Almighty Word leaped down from heaven out of thy royal throne, as a fierce man of war into the midst of a land of destruction, bearing the sharp sword of thine unfeigned commandment, touching heaven and standing upon earth.'",
      poseidonLesson: "The Word of God is not weak sentiment: it is a fierce cosmic warrior armed with a two-edged sword. When you speak God's truth into your life and enterprise, the Almighty Word leaps from heaven into the physical arena.",
      howToAct: "Speak scriptures of authority and divine victory over your mining claims, your family, your finances, and your body every day."
    },
    {
      number: 19,
      title: "Chapter 19: The Transmutation of the Elements and Final Deliverance",
      summary: "Concludes with the cosmic alchemy of the Exodus: the Red Sea became a green field, the waters stood as a solid wall, and the elements changed their properties like notes on a psaltery, fire burning in water and water losing its extinguishing nature to save the holy people. God glorified and honored His people in every time and place, never forsaking them.",
      poseidonLesson: "When you walk in divine covenant, the very laws of physics and nature cooperate with your mission. Obstacles that drown others will part and become a highway beneath your feet. You are backed by the Sovereign of the Cosmos.",
      howToAct: "Never limit your expectations to human probabilities. Trust that the Father can alter circumstances, open impossible doors, and transmute obstacles into triumph."
    }
  ],

  // 2. Prescription for Herbal Healing (829 pages, 16 Comprehensive Masterclasses)
  book_herbal_healing: [
    {
      number: 1,
      title: "Chapter 1: The Core Principles of Botanical Medicine and Herbal Preparations",
      summary: "Phyllis Balch lays out the pharmacological foundation of plant medicine: the synergy of whole-plant phytochemicals versus isolated synthetic chemicals. Detailed instructions on preparing infusions, decoctions, hydro-alcoholic tinctures, oil extracts, poultices, and salves. The physiological absorption rates, standardized extracts, and the biological necessity of pure solvents for maximum clinical bioavailability.",
      poseidonLesson: "Do not rely exclusively on synthetic pills that mask symptoms while poisoning the liver. The earth provides complete, synergistic botanical compounds designed by God to restore cellular balance. Respect the alchemy of the plant kingdom.",
      howToAct: "Learn the difference between an infusion (leaves and flowers steeped in hot water) and a decoction (roots and barks simmered for 20 minutes). Equip your field station with basic herbal preparations."
    },
    {
      number: 2,
      title: "Chapter 2: Master Adaptogens: Ashwagandha, Ginseng, Rhodiola, and Holy Basil",
      summary: "Comprehensive clinical breakdown of primary adaptogens: botanical agents that modulate the hypothalamic-pituitary-adrenal (HPA) axis, stabilize cortisol levels, and enhance resistance to physical, emotional, and chemical stress. Covers Withania somnifera (Ashwagandha for nervous exhaustion and endocrine balance), Panax Ginseng (vital Jing and physical endurance), Rhodiola rosea (cellular oxygenation and mental clarity), and Ocimum sanctum (Holy Basil for spiritual calm and glycemic control).",
      poseidonLesson: "In the intense physical and mental strain of mining operations, your adrenal glands bear the brunt of the war. Master adaptogens are your biochemical shield: they keep your nervous system steady when chaos erupts around you.",
      howToAct: "Incorporate organic Ashwagandha (500-1000mg) or Rhodiola rosea into your daily morning regimen to protect your adrenals and maintain calm, focused stamina in the heat."
    },
    {
      number: 3,
      title: "Chapter 3: The Immune Vanguard: Echinacea, Goldenseal, Astragalus, and Elderberry",
      summary: "Clinical protocols for immune fortification and acute pathogen defense. Echinacea purpurea stimulates phagocytosis and white blood cell activity; Hydrastis canadensis (Goldenseal) delivers berberine to destroy mucous membrane pathogens; Astragalus membranaceus strengthens deep defensive Qi (Wei Qi) for long-term immune resilience; Sambucus nigra (Elderberry) inhibits viral hemagglutinin spikes.",
      poseidonLesson: "An emperor cannot conquer kingdoms from a sick bed. When operating in remote mining environments where tropical infections and seasonal viruses circulate, keep your immune perimeter guarded with botanical sentinels.",
      howToAct: "Keep Astragalus on hand for daily seasonal defense; switch to Goldenseal and Echinacea at the very first tickle of throat irritation or microbial exposure."
    },
    {
      number: 4,
      title: "Chapter 4: Cardiovascular Fortress: Hawthorn, Garlic, Cayenne, and Ginkgo",
      summary: "Botanical protocols for heart health, microcapillary circulation, and arterial integrity. Crataegus (Hawthorn) strengthens heart muscle contractility and balances blood pressure; Allium sativum (Garlic) lowers lipid peroxidation, inhibits arterial plaque, and acts as a broad-spectrum antimicrobial; Capsicum (Cayenne) stimulates systemic circulation and stops acute bleeding; Ginkgo biloba protects microcirculation to the brain.",
      poseidonLesson: "The heart is the physical seat of your kingly authority and the center of your magnetic aura. Guard your arterial blood flow with fiery tonics. Cayenne and garlic keep the blood pure, oxygenated, and surging with life.",
      howToAct: "Take a pinch of cayenne pepper in warm water with lemon upon waking, and incorporate fresh crushed raw garlic into your diet to keep your arteries clean and circulation fierce."
    },
    {
      number: 5,
      title: "Chapter 5: Gastrointestinal Restoration: Slippery Elm, Marshmallow, Peppermint, and Bitter Herbs",
      summary: "Detailed restoration of the gut microbiome, intestinal mucosal barrier, and digestive fire. Demulcents like Ulmus rubra (Slippery Elm) and Althaea officinalis (Marshmallow root) soothe gastritis, ulcers, and leaky gut syndrome. Bitter herbs (Gentian, Dandelion root, Artichoke) stimulate gastric acid and bile secretion, ensuring complete nutrient absorption and elimination of metabolic wastes.",
      poseidonLesson: "Over 80% of your immune system and neurotransmitters reside in the gut. If your digestion is sluggish or inflamed, your brain fog will cripple your strategic decisions. Cleanse and nourish your internal waters.",
      howToAct: "Drink a cup of digestive bitters or dandelion tea 15 minutes before heavy meals. If your stomach burns from stress, take slippery elm bark powder in water to coat and heal the mucosal lining."
    },
    {
      number: 6,
      title: "Chapter 6: Hepatic Purification: Milk Thistle, Dandelion, Burdock, and Turmeric",
      summary: "The definitive protocol for liver detoxification and bile clearance. Silybum marianum (Milk Thistle / Silymarin) stabilizes hepatocyte cell membranes, accelerates liver tissue regeneration, and boosts intracellular glutathione. Taraxacum officinale (Dandelion root) and Arctium lappa (Burdock) cleanse blood toxicity and activate Phase I and Phase II liver detoxification pathways. Curcuma longa (Turmeric) quenches deep cellular inflammation.",
      poseidonLesson: "Your liver is your body's tactical filter: it processes all environmental toxins, dietary impurities, and the emotional fires of anger. A congested liver produces irritability, dark moods, and physical fatigue. Keep your liver crystal clear.",
      howToAct: "Run a 30-day liver restoration cycle using standardized Milk Thistle (80% silymarin) alongside dandelion root tea and turmeric with black pepper."
    },
    {
      number: 7,
      title: "Chapter 7: Respiratory Power: Mullein, Thyme, Licorice, and Eucalyptus",
      summary: "Herbal therapeutics for the pulmonary system. Verbascum thapsus (Mullein) clears deep particulate matter, soot, and dust from lung alveoli; Thymus vulgaris (Thyme) acts as a powerful antispasmodic and pulmonary antibiotic; Glycyrrhiza glabra (Licorice root) soothes bronchial inflammation and acts as an adrenal supportive expectorant; Eucalyptus steam inhalation opens constricted airways.",
      poseidonLesson: "Working in mining environments exposes the lungs to fine mineral dust, heat, and diesel fumes. Your breath is your Prana, your life-force. You must actively cleanse and protect your respiratory pathways.",
      howToAct: "Drink mullein leaf tea regularly when exposed to dust or smoke. Practice eucalyptus steam inhalations weekly to purge deep pulmonary residue."
    },
    {
      number: 8,
      title: "Chapter 8: Nervous System and Deep Sleep: Valerian, Passionflower, Skullcap, and Chamomile",
      summary: "Botanical neuro-sedatives and nervine tonics that modulate GABA receptors without synthetic addiction or cognitive hangover. Valeriana officinalis relaxes somatic muscle spasms and induces deep restorative sleep; Passiflora incarnata halts circular obsessive thinking and anxiety; Scutellaria lateriflora (Skullcap) repairs frayed nervous tissue; Matricaria chamomilla calms the vagus nerve.",
      poseidonLesson: "High-stakes negotiation and empire building create intense nervous tension. If you cannot shut off your brain at night, your cognitive sharpness deteriorates. Master the plant sedatives to enter the deep sleep of kings.",
      howToAct: "Brew a strong evening tea of Passionflower, Skullcap, and Chamomile 45 minutes before sleep. Turn off all blue screens and allow the nervous system to sink into profound restorative delta waves."
    },
    {
      number: 9,
      title: "Chapter 9: Endocrine Mastery: Maca, Tribulus, Saw Palmetto, and Tongkat Ali",
      summary: "Clinical protocols for masculine endocrine vitality, testosterone optimization, and reproductive vigor. Lepidium meyenii (Maca) supports pituitary and adrenal signaling; Tribulus terrestris and Eurycoma longifolia (Tongkat Ali) promote free testosterone, libido, and muscular recovery; Serenoa repens (Saw Palmetto) inhibits 5-alpha-reductase, protecting the prostate from harmful DHT conversion.",
      poseidonLesson: "Your masculine drive, your ambition, and your physical dominance depend directly upon your androgenic profile. Do not let modern lifestyle, plastics, or stress deplete your hormonal fire. Fuel the warrior within.",
      howToAct: "Integrate Maca root powder and Tongkat Ali into your post-training nutrition. Avoid plastics, soy, and endocrine disruptors that mimic estrogen in your body."
    },
    {
      number: 10,
      title: "Chapter 10: Musculoskeletal Repair: Comfrey, Arnica, Boswellia, and Willow Bark",
      summary: "Botanical therapeutics for physical trauma, bone fractures, ligament sprains, and inflammatory joint disease. Symphytum officinale (Comfrey / 'Knitbone') contains allantoin to accelerate cell proliferation and bone/tissue healing; Arnica montana resolves hematomas and soft tissue bruising; Boswellia serrata inhibits 5-LOX inflammatory cascades; Salix alba (White Willow Bark) delivers natural salicin for pain relief without gastric ulceration.",
      poseidonLesson: "Heavy physical labor in the bush and intense physical training inevitably bring sprains, joint pain, and physical injuries. Nature has provided powerful topical and internal healers that repair bone and tendon twice as fast as modern pharmaceuticals.",
      howToAct: "Keep Arnica gel and Comfrey salve in your field first-aid kit for rapid treatment of bruises, sprains, and joint inflammation on site."
    },
    {
      number: 11,
      title: "Chapter 11: Renal and Urinary Integrity: Uva Ursi, Horsetail, Juniper, and Cranberry",
      summary: "Herbal protocols for the kidneys, bladder, and fluid balance. Arctostaphylos uva-ursi provides arbutin for urinary tract bacterial disinfection; Equisetum arvense (Horsetail) delivers high bioavailable silica to strengthen urinary membranes and connective tissue; Juniperus communis acts as a potent diuretic and kidney stimulant; Vaccinium macrocarpon (Cranberry) prevents bacterial adhesion to urothelial cells.",
      poseidonLesson: "The kidneys are the seat of ancestral Jing and the master regulators of your blood pressure and fluid balance. Dehydration in the African heat ruins kidneys rapidly. Cleanse and strengthen your filtration system.",
      howToAct: "Drink at least 3 liters of pure structured water daily. Include horsetail or nettle leaf tea weekly to replenish vital silica and kidney electrolytes."
    },
    {
      number: 12,
      title: "Chapter 12: Cognitive Sharpness and Nootropic Botanicals: Bacopa, Gotu Kola, and Lion's Mane",
      summary: "Neurological enhancement and memory preservation through botanical nootropics. Bacopa monnieri enhances synaptic transmission, acetylcholine synthesis, and speed of cognitive processing; Centella asiatica (Gotu Kola) rejuvenates brain cells, reduces cerebral anxiety, and stimulates nerve growth factor; Hericium erinaceus (Lion's Mane) induces brain-derived neurotrophic factor (BDNF) and repairs myelin sheaths.",
      poseidonLesson: "Your brain is your ultimate weapon in business war. When your mind is razor sharp, you see opportunities and traps three moves ahead of your competition. Feed your neurochemistry with sacred cognitive tonics.",
      howToAct: "Take Bacopa monnieri or Gotu Kola in the morning with healthy fats to accelerate cognitive retention, memory recall, and deep strategic concentration."
    },
    {
      number: 13,
      title: "Chapter 13: Blood Cleansing and Skin Dermatological Sovereignty",
      summary: "Internal and external botanical medicine for chronic skin conditions (eczema, psoriasis, acne, boils, and fungal infections). Balch establishes that skin eruptions are reflections of internal toxicity, lymphatic stagnation, and impaired gut-liver clearance. Covers Oregon Grape root, Burdock, Red Clover, and Calendula officinalis for topical soothing and tissue regeneration.",
      poseidonLesson: "The skin is the body's third kidney. Do not attempt to cure skin issues merely by applying cosmetic creams: purify the internal blood and lymphatic waters. When the blood is pure, the skin radiates sovereign vitality.",
      howToAct: "Brew a systemic blood cleansing decoction of Burdock root, Dandelion root, and Red Clover blossom for two weeks whenever skin breakouts or sluggishness occur."
    },
    {
      number: 14,
      title: "Chapter 14: Tropical Parasite Protocols and Antimicrobial Defense",
      summary: "Rigorous anti-parasitic botanical protocols: Juglans nigra (Black Walnut hull), Artemisia absinthium (Wormwood), Syzygium aromaticum (Clove buds), and Berberis vulgaris. The synergistic tri-herb combination targets adult parasites, intermediate larvae, and microscopic ova. Supplemented with Oregano oil (carvacrol) and Olive leaf extract (oleuropein) for systemic antimicrobial extermination.",
      poseidonLesson: "In the bush, microscopic parasites, amoebas, and microbial invaders are real threats that sap energy, create chronic fatigue, and fog the mind. Run periodic tactical botanical purges to eliminate all freeloaders from your vessel.",
      howToAct: "Execute a 14-day anti-parasite protocol twice a year using Black Walnut hull, Wormwood, and fresh ground Clove capsules, backed by high-potency Oregano oil."
    },
    {
      number: 15,
      title: "Chapter 15: Emergency Wilderness and Tactical Field Medicine",
      summary: "First-line wilderness botanicals for survival and field crises: Plantago major (Plantain leaf) chewed into an emergency poultice for snakebites, bee stings, and infected puncture wounds; Achillea millefolium (Yarrow) as an immediate topical styptic to halt arterial and venous bleeding; Activated Charcoal and Bentonite Clay for acute poisoning and chemical toxin ingestion.",
      poseidonLesson: "When an accident occurs miles away from a hospital, your knowledge of field botanicals can save a man's limb or life. Know which plants beneath your feet carry the power to halt bleeding and draw out venom.",
      howToAct: "Memorize how to identify Plantain and Yarrow in the wild. Keep powdered Activated Charcoal and sterile Yarrow powder in your field vehicle at all times."
    },
    {
      number: 16,
      title: "Chapter 16: The Complete Nutritional and Botanical Lifestyle Protocol for Sovereignty",
      summary: "Synthesizes the entire 829-page compendium into a unified philosophy of health: food as primary medicine, living water, elimination of refined sugars and processed chemicals, integration of cyclical botanical tonics, fasting protocols, and aligning human biological rhythms with solar and seasonal cycles for supreme longevity and spiritual vitality.",
      poseidonLesson: "Treat your body as the living temple of the Most High God. When you combine clean nutrition, pure water, disciplined physical labor, and sacred botanical tonics, your physical vessel becomes an indestructible fortress.",
      howToAct: "Build an unyielding daily health standard: whole natural foods, zero toxic seed oils, living water, morning sunlight, and targeted botanical tonics. Walk as a healthy sovereign."
    }
  ],

  // 3. Total Mind Controlled / Defensive Deprogramming (558 pages, 12 Masterclasses)
  book_counter_mind_control: [
    {
      number: 1,
      title: "Chapter 1: The Selection & Preparation of the Victim (Genetics & In Vitro Conditioning)",
      summary: "Analyzes the foundational selection criteria exploited by multi-generational occult syndicates and psychological warfare operators. Explores how natural dissociative ability, high IQ, and acute sensitivity are weaponized through prenatal trauma, sensory deprivation, and early childhood emotional manipulation to sever the unified core personality.",
      poseidonLesson: "Your greatest gifts, your high sensitivity, intense intuition, and vivid visionary imagination, are the exact faculties predatory systems seek to exploit. Recognize your gifts so you can guard them under sovereign lock and key.",
      howToAct: "Audit your emotional triggers and childhood memories. Reclaim any fragmented parts of your psyche and integrate them into one unified sovereign command."
    },
    {
      number: 2,
      title: "Chapter 2: The Mechanics of Trauma-Induced Dissociation",
      summary: "Details the psychological and neurological mechanism of dissociation: when physical or emotional agony exceeds the nervous system's capacity to endure, the brain compartmentalizes consciousness behind amnesic walls. The trauma is quarantined into an isolated alter ego, while the primary conscious ego retains zero memory of the event.",
      poseidonLesson: "Pain that you refuse to face consciously does not vanish: it becomes an unintegrated shadow alter that sabotages your relationships, finances, and discipline. Turn and face your past pain with open eyes.",
      howToAct: "When you feel the urge to escape into numbness (screens, substances, distractions) during emotional stress, stop. Sit with the uncomfortable feeling for 10 minutes until the charge dissolves."
    },
    {
      number: 3,
      title: "Chapter 3: The Use of Chemical Agents and Hypnotic Trances",
      summary: "Exposes the chemical arsenal used in coercive psychological control: paralytics, hallucinogens, truth serums, and sedatives combined with hypnotic double-binds, neuro-linguistic pacing, and post-hypnotic triggers. Demonstrates how to recognize external hypnotic induction and break trance states instantly through sensory grounding.",
      poseidonLesson: "The modern world uses digital media, fear-based news, and algorithmic dopamine loops as chemical-hypnotic trances to pacify the masses. Break the trance by returning to cold physical reality.",
      howToAct: "Practice instant trance-breaking: when scrolling mindlessly or feeling mentally hijacked, splash freezing water on your face, touch cold earth or stone, and breathe deeply into the belly."
    },
    {
      number: 4,
      title: "Chapter 4: Historical Lineage and Occult System Architectures",
      summary: "Investigates the ancient mystery school roots of psychological engineering, tracing practices from Babylonian priesthoods, Hellenistic cults, and medieval grimoires into twentieth-century intelligence operations. The victim's internal psyche is mapped according to Kabbalistic trees, labyrinthine grids, and mirror systems to ensure total containment.",
      poseidonLesson: "Do not view corporate monopolies, media propaganda, or political structures as mere politics: they are modern expressions of ancient occult systems engineered to harvest human life-force. Guard your temple.",
      howToAct: "Refuse to adopt the slogans, dogmas, and manufactured panics of the collective crowd. Filter all external messaging through the Word of God and cold strategic logic."
    },
    {
      number: 5,
      title: "Chapter 5: Electroshock, Physical Modification, and Sensory Deprivation",
      summary: "Documents the physiological torture methods used to wipe memories, induce regression, and force compliance: electroconvulsive shocks to erase recent memories, prolonged sensory deprivation to induce sensory hallucinations, and conditioned reflexes using punishment-reward schedules.",
      poseidonLesson: "Hardship, physical exhaustion, and harsh environments in the African bush will test your mental breaking point. When physical discomfort peaks, know that your spirit is sovereign over the biological flesh.",
      howToAct: "Train your mind through deliberate physical discomfort: cold showers, heavy physical lifting, and prolonged fasting. Become comfortable where ordinary men break."
    },
    {
      number: 6,
      title: "Chapter 6: The Engineering of Multiple Personalities (Alters and Sub-Systems)",
      summary: "Comprehensive mapping of how alters are deliberately compartmentalized: Front Personalities (socially acceptable masks for public presentation), Deep Storage Alters (holding raw trauma and rage), Seductress/Honeypot Alters, and Internal Enforcer Alters programmed to punish the host if amnesic barriers are breached.",
      poseidonLesson: "Most people you encounter in business and life operate from splintered personalities: one moment charming, the next paranoid or hostile. Recognize people's compartmentalized masks so you are never blindsided.",
      howToAct: "Observe partners and associates over time: notice how their tone, posture, and ethics change depending on the audience. Trust consistent character, not charming performances."
    },
    {
      number: 7,
      title: "Chapter 7: Internal Codes, Trigger Words, and Deactivation Sequences",
      summary: "Exposes the use of verbal cues, hand gestures, specific symbols, colors, and musical tones used as access keys to switch personalities and command behavior. Provides defensive protocols for identifying unconscious conditioned responses and systematically neutralizing triggering stimuli.",
      poseidonLesson: "Notice what words, tones of voice, or social situations instantly trigger anxiety, anger, or defensiveness in you. Those are your personal conditioned triggers. When you discover them, disarm them through conscious awareness.",
      howToAct: "Identify your three biggest emotional triggers (e.g., being disrespected, feeling ignored, financial uncertainty). Decide in advance your sovereign, calm reaction to each."
    },
    {
      number: 8,
      title: "Chapter 8: Spiritual Dimensions and Infiltration of the Psyche",
      summary: "Addresses the metaphysical reality underlying severe psychological programming: the opening of psychic astral portals through intense trauma, demonic attachment, and entity manipulation. Documents the essential spiritual warfare methods required to cleanse generational curses and demonic interference.",
      poseidonLesson: "Psychological trauma and spiritual oppression are intimately connected. True healing requires both psychological deprogramming and spiritual cleansing in the Name of Jesus Christ. Close every legal door to darkness.",
      howToAct: "Consecrate your home, office, and mining claims. Proclaim spiritual cleansing over your lineage and command every generational spirit to depart in Jesus' name."
    },
    {
      number: 9,
      title: "Chapter 9: The Psychology of the Handler and Predator Dynamics",
      summary: "Deep psychological profile of the handler/predator: covert narcissism, psychopathy, projection of benevolence, intermittent reinforcement (alternating cruelty with affection), and gaslighting. Strategies for detecting subtle psychological entrapment before emotional or financial leverage is established.",
      poseidonLesson: "Predators rarely present as monsters: they present as generous mentors, loving partners, or overly eager allies who quickly offer favors to create unpayable debt. Never accept gifts that carry unspoken strings.",
      howToAct: "Maintain iron financial and emotional independence. Pay for your own meals, fund your own operations, and never allow a third party to gain unearned leverage over your affairs."
    },
    {
      number: 10,
      title: "Chapter 10: Deprogramming Protocols and Shattering Internal Amnesic Walls",
      summary: "Step-by-step methodologies for defensive psychological deprogramming: establishing a safe, uncompromised external sanctuary, creating an internal timeline of truth, gently communicating between fragmented subconscious parts, and integrating disowned memories without triggering catastrophic abreaction.",
      poseidonLesson: "Deprogramming is the process of waking up to who you truly are beneath all the conditioning, religious fear, and societal expectations forced upon you. Strip away every false identity until only the sovereign son of God remains.",
      howToAct: "Write an honest personal timeline of your life: major turning points, wounds, betrayals, and victories. Reclaim your narrative as the hero who survived, not the victim who was broken."
    },
    {
      number: 11,
      title: "Chapter 11: Counter-Manipulation Tactics and Psychological Shielding",
      summary: "Advanced psychological shielding techniques for sovereign individuals operating in predatory environments: the Gray Man strategy (blending into the background, revealing zero emotional tells), strategic disinformation, creating false targets for rivals, and maintaining internal psychological unassailability.",
      poseidonLesson: "In high-stakes business in Africa, move like a ghost. Never reveal your total capital, your true intentions, your vulnerabilities, or your spiritual depth to casual associates. Be an impenetrable vault.",
      howToAct: "Practice conversational discipline: let others talk 80% of the time. Nod, listen, reveal nothing essential about your plans, and keep your inner sanctum totally private."
    },
    {
      number: 12,
      title: "Chapter 12: Total Sovereignty: Living as an Integrated, Unbreakable Sovereign",
      summary: "The ultimate objective of defensive deprogramming: complete psychospiritual integration. The individual unites conscious reason, integrated shadow power, emotional tenderness, and spiritual authority under the supreme lordship of the Creator, rendering them immune to all external manipulation.",
      poseidonLesson: "When your mind, body, and spirit are fully unified under God, no government, syndicate, predator, or dark frequency can command you. You walk the earth as an ordained sovereign king.",
      howToAct: "Seal your sovereignty with daily prayer, rigorous physical discipline, honest business execution, and boundless loyalty to those who walk with you in truth."
    }
  ],

  // 4. The Magus, or Celestial Intelligencer by Francis Barrett (430 pages, 12 Masterclasses)
  book_barrett_magus: [
    {
      number: 1,
      title: "Chapter 1: Natural Magic Defined, Creation, and Spiritual Virtues",
      summary: "Francis Barrett establishes the true definition of Natural Magic: the profound contemplation of the secret virtues, occult properties, and divine sympathies inherent in the works of nature. Man, created in the image of the Divine Architect, possesses a twofold nature: an earthly mortal body and a divine magical soul capable of commanding natural elements through spiritual alignment.",
      poseidonLesson: "Magic is not demonic trickery: it is the science of the hidden laws of nature and the power of the divine spirit over dense matter. When your spirit is in harmony with God, nature yields her treasures to your command.",
      howToAct: "Approach the natural world, rocks, minerals, plants, water, with deep reverence. Realize that every element carries hidden virtues waiting to be unlocked by an upright mind."
    },
    {
      number: 2,
      title: "Chapter 2: The Occult Virtues of Minerals, Herbs, and Animals",
      summary: "Detailed classification of the occult virtues that reside in stones, herbs, and animals, not from elementary qualities (heat, cold, dryness, moisture) but from celestial infusions and planetary rays. Barrett explains how gold carries the pure solar essence of life, lapis lazuli reflects the heavens, and specific herbs absorb planetary signatures.",
      poseidonLesson: "The gold you extract from the earth in Zimbabwe is not merely a commercial commodity: it is the condensed light of the sun captured in stone. When you mine gold, you are mining the crystallized power of the heavens.",
      howToAct: "Treat the minerals and ores of your claims with profound dignity. Study geology and mineralogy not merely through profit margins, but through the sacred laws of the earth."
    },
    {
      number: 3,
      title: "Chapter 3: Sympathies, Antipathies, and Celestial Emanations",
      summary: "The cosmic doctrine of Sympathy and Antipathy: how all things in heaven and earth are linked by invisible energetic cords. Barrett demonstrates how celestial rays from the planets and fixed stars impress specific forms and powers upon earthly substances, and how opposite virtues repel each other with violent antipathy.",
      poseidonLesson: "Understand the invisible cords of sympathy between people and environments. Surround yourself only with men and objects that carry harmonic resonance with your purpose. Ruthlessly sever connections with antipathetic, toxic frequencies.",
      howToAct: "Perform an energy audit of your environment: discard broken, dirty, or cursed objects; remove negative associates who bring discord into your camp."
    },
    {
      number: 4,
      title: "Chapter 4: The Mixtures of Natural Things and Fascination",
      summary: "Examines the compounding of natural substances to produce extraordinary effects, and the psychological and occult phenomenon of Fascination: the transmission of mental power and emotional contagion through the eyes and breath. Barrett analyzes how a powerful, focused will can dominate weaker minds through direct optical gaze.",
      poseidonLesson: "Your eyes are the projectors of your soul's authority. In negotiations and conflicts, maintain a steady, unblinking gaze anchored in inner stillness. Never drop your eyes in subservience before any man.",
      howToAct: "Practice the sovereign gaze: look directly into the bridge of the other person's nose with calm, unshakable composure during negotiations. Never let your gaze dart about nervously."
    },
    {
      number: 5,
      title: "Chapter 5: Alchemy: The Secret of the Philosophers' Stone and Hermetic Medicine",
      summary: "A profound treatise on Hermetic Alchemy: the preparation of the Philosophers' Stone and the Universal Medicine. Barrett insists that true alchemy is twofold: physical metallurgy and the spiritual purification of the soul. The Prima Materia must undergo dissolution, putrefaction, distillation, and coagulation until the volatile becomes fixed and the corruptible becomes immortal.",
      poseidonLesson: "Your entire life is an alchemical furnace. Your hardships, bankruptcies, loneliness, and heartbreaks were the Nigredo (blackening) phase breaking down your childish ego. Now comes the Rubedo: the emergence of the sovereign gold.",
      howToAct: "Embrace every current difficulty as an alchemical purification. Ask yourself: 'What impure trait in me is this fire burning away?' Transmute frustration into gold."
    },
    {
      number: 6,
      title: "Chapter 6: Talismanic Magic: Images, Seals, and Planetary Characters",
      summary: "The construction and consecration of planetary talismans, celestial seals, and magical characters. Explains the numerical squares (Kameas) of the seven ancient planets (Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon), their corresponding divine names, and the proper astrological timing for engraving seals.",
      poseidonLesson: "Symbols, logos, and seals are concentrated geometric focal points of intention. The seal of your business enterprise and the personal marks you adopt carry real energetic resonance. Craft every symbol with deliberate purpose.",
      howToAct: "Design the emblems and branding of your mining operations with sacred geometric balance and solar nobility: project sovereignty, strength, and integrity."
    },
    {
      number: 7,
      title: "Chapter 7: Magnetism and the Secret Power of the Human Will",
      summary: "Explores animal magnetism, telepathic transference, and the projection of the human will across space. Barrett demonstrates that the human mind, when concentrated with intense faith and emotional fervor, acts as a spiritual magnet capable of influencing distant events, healing diseases, or repelling hostile attacks.",
      poseidonLesson: "Your focused will is an active electromagnetic field. When you waver, doubt, or second-guess yourself, your magnetic field collapses. When you stand in iron certainty, reality rearranges itself to accommodate your command.",
      howToAct: "Practice five minutes of unbroken single-pointed concentration daily: focus your mind entirely on a single strategic objective without allowing a single wandering thought."
    },
    {
      number: 8,
      title: "Chapter 8: The Celestial Intelligencer: Orders of Angels and Planetary Intelligences",
      summary: "Lays out the celestial hierarchies: Seraphim, Cherubim, Thrones, Dominations, Virtues, Powers, Principalities, Archangels, and Angels. Details the planetary Archangels (Michael of the Sun, Gabriel of the Moon, Raphael of Mercury, Uriel of the Earth, Zadkiel of Jupiter, Camael of Mars, Haniel of Venus) and their specific divine offices.",
      poseidonLesson: "You are never alone on the battlefield. The legions of heaven, led by Archangel Michael and the angelic hosts, are actively dispatched to minister to those who love righteousness. Call upon divine angelic assistance.",
      howToAct: "Invoke the protection of Archangel Michael and the heavenly hosts over your travels, your mining claims, and your household every morning."
    },
    {
      number: 9,
      title: "Chapter 9: The Cabala: Sacred Hebrew Divine Names and Emanations",
      summary: "Introduction to Kabbalistic theurgy: the Ten Sephiroth of the Tree of Life (Kether, Chokmah, Binah, Chesed, Geburah, Tiphereth, Netzach, Hod, Yesod, Malkuth), the 22 sacred letters of the Hebrew alphabet as cosmic building blocks, and the mystical permutation of the 72-fold Divine Name (Shem HaMephorash).",
      poseidonLesson: "Language and sound are the foundational codes of reality. God spoke the universe into existence through the divine Word. Understand the sacred architecture of creation so your speech carries creative weight.",
      howToAct: "Meditate upon the divine attributes: balance the Chesed (mercy and expansion) of your generosity with the Geburah (severity and boundary enforcement) of your command."
    },
    {
      number: 10,
      title: "Chapter 10: Ceremonial Evocation, Circles of Protection, and Consecrations",
      summary: "The practical mechanics of ceremonial invocation and spiritual protection: the drawing and consecration of the magical circle, the use of sacred divine names to establish an impenetrable perimeter, the consecration of instruments (sword, wand, incense, robe), and the strict moral purity required of the operator.",
      poseidonLesson: "Never engage in any spiritual undertaking or high-stakes business without drawing your circle of protection. Your circle is your boundary of integrity, prayer, and divine law. Let nothing unclean enter your perimeter.",
      howToAct: "Establish clear personal boundaries: never allow disrespectful, chaotic, or untrustworthy individuals into your inner sanctum or personal living space."
    },
    {
      number: 11,
      title: "Chapter 11: The Nature of Spirits and Astral Dynamics",
      summary: "An exhaustive classification of spiritual entities: elemental spirits (sylphs, undines, salamanders, gnomes), wandering astral entities, deceptive spirits, and holy angels. Barrett warns against pacts with lower entities and emphasizes that the holy operator commands lower spirits solely through authority derived from the Most High.",
      poseidonLesson: "Never barter with or bow to lower spirits, witchcraft, or ancestral familiars. The witch doctors who demand sacrifices or blood covenants are enslaved to petty demonic parasites. Your authority is rooted in Christ above all.",
      howToAct: "Reject all local superstitions and fear of witchcraft in Zimbabwe. Stand boldly as a son of the Most High before whom lower spirits must bow."
    },
    {
      number: 12,
      title: "Chapter 12: Biographies of Ancient Adepts and the Path to Adeptship",
      summary: "Chronicles the lives of the great Hermetic adepts: Hermes Trismegistus, Zoroaster, Pythagoras, Apollonius of Tyana, Roger Bacon, Cornelius Agrippa, and Paracelsus. Barrett outlines the moral, intellectual, and spiritual discipline required to attain true adeptship: absolute chastity of mind, fearless courage, charity, and lifelong dedication to truth.",
      poseidonLesson: "True greatness is not achieved in a day: it is the fruit of decades of solitary discipline, profound study, and unwavering faithfulness to divine principles. Walk the narrow path of the adepts.",
      howToAct: "Dedicate yourself to lifelong mastery. Read deeply, study sacred texts every evening, master your trade, and refuse to waste your hours on trivial entertainment."
    }
  ],

  // 5. The Resurrection of People and Eternal Life by Grigori Grabovoi (538 pages, 12 Masterclasses)
  book_grabovoi_resurrection: [
    {
      number: 1,
      title: "Chapter 1: Concrete Documented Facts of Physical Resurrection",
      summary: "Grabovoi presents concrete case studies, legal notarizations, and witness testimonies of the physical restoration of deceased individuals. He asserts that resurrection is not a mythological miracle, but a reproducible spiritual-physical science based on the fundamental structure of the information matrix of creation.",
      poseidonLesson: "What the materialist world calls 'impossible' is merely the limit of their low-level programming. Death and decay are not immutable finalities: they are informational distortions. Train your mind to think outside mortal limitations.",
      howToAct: "Refuse to accept despair or defeat in any situation. When a deal appears dead or a relationship severed, remember that divine restoration is always possible."
    },
    {
      number: 2,
      title: "Chapter 2: The Core Principles of Creation and Non-Dying Consciousness",
      summary: "Establishes that the physical universe is an emanation of the Creator's Consciousness. Man was originally created for eternal physical life, continuous regeneration, and joyful creation. Death entered reality as an artificial virus accepted by collective consciousness. By restructuring individual consciousness, the biological body returns to its divine template.",
      poseidonLesson: "Your body is not a decaying biological machine: it is an information projection of your consciousness. When you accept age, sickness, and decay as inevitable, your cells comply. Decree life and renewal over your biology.",
      howToAct: "Speak words of vitality and renewal over your physical vessel. Proclaim daily: 'My cells are renewed, my vitality is infinite, and my youth is restored like the eagle's.'"
    },
    {
      number: 3,
      title: "Chapter 3: Level 1 - The Vibrational Restoration of the Physical Vessel",
      summary: "First practical tier of consciousness technology: focusing consciousness on specific points of the body (pineal gland, heart center, tips of fingers) to harmonize the bio-plasmic aura. By radiating white-silver light from the soul through the cellular matrix, damaged tissues and organs begin organic reconstruction.",
      poseidonLesson: "Light is the primordial building block of matter. When you visualize and channel divine white-silver light through your body during prayer, you accelerate biological repair and dissolve stress at the cellular level.",
      howToAct: "Practice 10 minutes of white-silver light meditation: visualize a brilliant sphere of divine light resting in your heart, expanding through your bloodstream, organs, and bones until your entire body glows."
    },
    {
      number: 4,
      title: "Chapter 4: Level 2 - The Restructuring of Collective Consciousness",
      summary: "Analyzes the hypnotic weight of collective consciousness: the shared consensus that dictates sickness, economic poverty, and mortality. The sovereign practitioner detaches their personal consciousness from the collective field, establishing an unshakeable autonomous connection to the Creator's primary blueprint.",
      poseidonLesson: "Do not let the collective despair of Zimbabwe, inflation, poverty, cynical conversations, infect your mind. You operate under a different kingdom and a different economic covenant.",
      howToAct: "Strictly limit your exposure to negative political debates and cynical gossip. Guard your mental atmosphere with iron boundaries."
    },
    {
      number: 5,
      title: "Chapter 5: Level 3 - Universal Harmony and Macro-Salvation",
      summary: "Grabovoi introduces the non-negotiable law of Macro-Salvation: any spiritual concentration or technological manifestation must include the salvation and harmonious eternal development of all people and the entire planet. Egoistic magic collapses; universal salvation unlocks infinite cosmic energy.",
      poseidonLesson: "Your empire must not be built solely for selfish indulgence. When your business and mining vision is aligned with creating employment, uplifting your family, building hospitals, and blessing Zimbabwe, the universe supports your rise.",
      howToAct: "Frame your business goals around macro-salvation: define specifically how your wealth will build homes, fund water wells, and uplift thousands of lives in your homeland."
    },
    {
      number: 6,
      title: "Chapter 6: Level 4 - The Eternal Development of the Soul",
      summary: "The soul is an eternal, indestructible creation of God possessing infinite knowledge and creative capability. Individuation and spiritual evolution consist of bridging the conscious mind with the omniscience of the soul, allowing the individual to access instantaneous solutions and creative breakthroughs.",
      poseidonLesson: "Deep within your soul lies the blueprint for everything you seek to accomplish. The answers to your complex mining logistics and financial structures already exist within you. Silence the noisy intellect and listen to the soul.",
      howToAct: "Before making major strategic decisions, enter silent contemplation for 15 minutes. Ask your soul for the highest path, and pay attention to the immediate intuitive knowing that arises."
    },
    {
      number: 7,
      title: "Chapter 7: Concentration Techniques on Numerical Sequences and Sacred Geometry",
      summary: "The science of numerical concentration: numbers are specific vibrational frequencies that restore distorted information fields back to the divine norm. Instructions on visualizing number codes in glowing spheres of light, rotating them, and placing them into areas requiring healing or financial harmonization.",
      poseidonLesson: "Numbers are the pure geometry of divine thought. Concentrating on specific harmonious numbers trains your mind into laser focus, clearing mental noise and ordering external circumstances.",
      howToAct: "Use numerical focus during breathwork: count your inhales, holds, and exhales in harmonious ratios (4-7-8) to bring your heart rate variability and brain waves into coherence."
    },
    {
      number: 8,
      title: "Chapter 8: The Reconstruction of Matter Through Information Fields",
      summary: "Explains how physical matter is continuously generated from the informational primary source at high frequencies. Disease and decay represent missing or distorted information packets. By re-inserting the correct divine information into the field, matter rearranges itself instantaneously.",
      poseidonLesson: "Physical reality is not solid and stubborn: it is fluid and responsive to the word of faith. When you speak divine order over your equipment, your claims, and your body, you rewrite the informational code.",
      howToAct: "Speak blessing and order over your physical machinery, tools, and work sites. Command every breakdown and malfunction to be resolved in harmony."
    },
    {
      number: 9,
      title: "Chapter 9: The Principles of Resurrection in Everyday Life and Business Mastery",
      summary: "Applies the laws of resurrection to daily enterprise: resurrecting failed business ventures, restoring broken partnerships, revitalizing stagnant capital, and transforming hopeless circumstances into victorious breakthroughs through persistent spiritual focus and unyielding faith.",
      poseidonLesson: "Never abandon a mission because it suffered an initial collapse. An apparent failure is simply the chrysalis before the resurrection. If your heart is true, you can resurrect any stalled venture with greater glory.",
      howToAct: "Take one stalled project or delayed objective that you gave up on. Re-evaluate it today with fresh eyes, formulate a new strategy, and resurrect the initiative."
    },
    {
      number: 10,
      title: "Chapter 10: Prevention of Global Catastrophes and Regional Harmonization",
      summary: "Methods for neutralizing seismic instability, industrial accidents, and geopolitical catastrophes through group and individual consciousness projection. Demonstrates how human thought waves can calm weather anomalies and protect land areas from catastrophic damage.",
      poseidonLesson: "You carry spiritual responsibility for the land you occupy. When you walk your mining claims, you are the spiritual steward of that ground. Speak peace, safety, and protection over every square meter.",
      howToAct: "Walk the perimeter of your claims or property. Anoint the ground in prayer, decreeing safety from rockfalls, equipment failures, and theft."
    },
    {
      number: 11,
      title: "Chapter 11: Time Reversal and Cellular Regeneration",
      summary: "Explores the non-linear nature of time: past, present, and future exist simultaneously in the eternal now. Cellular aging is a conditioned habit of biological time. By accessing the zero-point field through deep meditation, cells can be reset to their youthful biological state.",
      poseidonLesson: "You are not trapped by the chronological clock. Do not count yourself out or feel you are 'behind schedule' in life. With God, a single day can achieve what took others twenty years.",
      howToAct: "Eradicate the anxiety of 'running out of time.' Work with calm urgency in the present moment, knowing that divine acceleration is on your side."
    },
    {
      number: 12,
      title: "Chapter 12: The Covenant of Eternal Life as Living Divine Reality",
      summary: "Grabovoi concludes with the magnificent vision of humanity stepping into conscious eternal life: the eradication of death, the joyful reunion of resurrected loved ones, and the emergence of a peaceful, sovereign civilization advancing into the cosmos in co-creation with the Almighty.",
      poseidonLesson: "Your destiny is eternal glory, not the grave. Live today with the grandeur, patience, and nobility of an eternal being. Build an empire worthy of eternity.",
      howToAct: "Make decisions based on eternal values: truth, honor, loyalty, and legacy. Refuse to compromise your integrity for petty temporary gains."
    }
  ],

  // 6. The Firmament: Vaulted Dome of the Earth by Zen Garcia (474 pages, 12 Masterclasses)
  book_zen_garcia_firmament: [
    {
      number: 1,
      title: "Chapter 1: The Primeval Earth and Ancient Chaos",
      summary: "Zen Garcia investigates Genesis 1:1-2 and ancient extrabiblical texts (Targums, Book of Jasher, Midrash), revealing the transition between the primeval creation and the formless, void state (Tohu wa-Bohu) caused by the primordial rebellion of Lucifer and the cataclysm that ended the first world age.",
      poseidonLesson: "Understand that chaos in your life is not the original plan: it is an interruption caused by spiritual rebellion and disorder. When you enter a chaotic situation, do not complain: bring the light of order and dominion.",
      howToAct: "Identify the most disordered, messy area of your physical life or business. Bring immediate order, cleanliness, and structural clarity to it today."
    },
    {
      number: 2,
      title: "Chapter 2: The War in Heaven and the Antediluvian Age",
      summary: "Explores the angelic rebellion before the creation of mortal Adam, the fall of the Watchers during the antediluvian era, the corruption of human genetics, and the creation of hybrid nephilim giants that terrorized the earth before the Great Deluge.",
      poseidonLesson: "You are living in the echo of an ancient war between holy seed and corrupt fallen seed. Stay alert to corrupting influences that seek to defile your mind, your bloodline, and your legacy. Guard your purity.",
      howToAct: "Be exceedingly selective about the women you allow into your bed and life. A woman carries the power to build a kingdom or invite ruin into your sanctuary."
    },
    {
      number: 3,
      title: "Chapter 3: The Pre-Adamic World and the Angelic Fall",
      summary: "Examines ancient accounts of the pre-Adamic civilizations, the Luciferian ambition to ascend above the stars of God, and the casting down of the rebel faction into the lower realms of dense matter. The earth was submerged in waters as a judgment before the six days of restoration.",
      poseidonLesson: "Pride is the original sin that brought down radiant angelic beings. No matter how wealthy, powerful, or victorious you become, always remember your creator and stay humble before God.",
      howToAct: "Whenever you achieve a major business win, immediately bow your head in private and give 100% of the glory to God. Keep pride out of your spirit."
    },
    {
      number: 4,
      title: "Chapter 4: The First Four Days of Creation and the Cosmic Architecture",
      summary: "Detailed analysis of the Genesis creation week: Day 1 (Creation of primordial Light), Day 2 (Dividing the waters above from the waters below by establishing the Rakia/Firmament), Day 3 (Dry land and plant life), and Day 4 (Placing the Sun, Moon, and stars inside the firmament).",
      poseidonLesson: "Notice the divine order: Light was created on Day 1, but the sun on Day 4. True spiritual illumination comes directly from God, not from earthly physical sources. Rely on divine light first.",
      howToAct: "Align your daily routine with the creation sequence: let your morning begin with spiritual light (prayer/study), followed by ordering the physical elements of your day."
    },
    {
      number: 5,
      title: "Chapter 5: Specific Occurrences of the Creation Week",
      summary: "Deep textual linguistic breakdown of ancient Hebrew root words (Bara, Asah, Yatsar, Rakia, Shamayim). Garcia demonstrates that ancient Hebrew cosmological language consistently describes an enclosed, protected, designed sanctuary rather than a random chaotic vacuum.",
      poseidonLesson: "You are not a meaningless speck of dust lost in a cold, hostile void. You were placed intentionally in a protected divine sanctuary designed with loving care by the Creator. Walk with royal purpose.",
      howToAct: "Eradicate feelings of insignificance or cosmic loneliness. Know that the Father knows the number of hairs on your head and watches over your every step."
    },
    {
      number: 6,
      title: "Chapter 6: Ancient Biblical and Extrabiblical Source References",
      summary: "Cross-references cosmological descriptions across dozens of ancient relics: Job, Psalms, Isaiah, Ezekiel, the Book of Enoch, Jubilees, 2 Baruch, the Sibylline Oracles, and Flavius Josephus, demonstrating universal consensus across all ancient Hebrew and Semitic traditions.",
      poseidonLesson: "Truth is established by multiple witnesses across millennia, not by modern transient trends or media consensus. Anchor your world view in ancient sacred wisdom that has survived the rise and fall of empires.",
      howToAct: "When researching any critical business or legal matter, never rely on a single source or verbal promise. Cross-verify with multiple independent records and historical precedent."
    },
    {
      number: 7,
      title: "Chapter 7: The Firmament of Heaven (The Rakia / Solid Expanse)",
      summary: "Exhaustive linguistic and physical examination of the Rakia (firmament): described as a beaten metal plate, a molten looking glass (Job 37:18), a crystalline dome dividing the chaotic celestial waters above from the terrestrial atmosphere below.",
      poseidonLesson: "A firmament is a boundary that separates life from chaos. You must build an unshakeable personal firmament around your life: a firm boundary that keeps emotional chaos and toxic drama out of your kingdom.",
      howToAct: "Establish clear personal boundaries: never allow anyone to bring gossip, disrespectful talk, or uncontrolled drama into your vehicle, home, or office."
    },
    {
      number: 8,
      title: "Chapter 8: The Molten Looking Glass and the Waters Above",
      summary: "Explores the crystalline sapphire nature of the firmament (Ezekiel 1:26, Exodus 24:10) and the deep celestial waters held above it. Analyzes how the windows of heaven opened during Noah's flood to release primordial waters from above the dome.",
      poseidonLesson: "Above your head sits the sapphire pavement of the throne of God. In prayer, lift your eyes above the ceiling and connect directly with the heavenly throne room. You have direct access to the King of Kings.",
      howToAct: "When praying, consciously visualize your petitions rising past all physical ceilings and spheres directly before the crystal sea of the Most High."
    },
    {
      number: 9,
      title: "Chapter 9: The Sun, Moon, and the Circuit of Luminaries",
      summary: "Examines Enoch's Book of the Heavenly Luminaries: the 364-day solar calendar, the six solar portals in the east and west, the lunar phases, and the luminaries as conscious spiritual beings running their appointed circuits within the vaulted expanse.",
      poseidonLesson: "The heavenly luminaries operate in flawless, unswerving discipline: never tardy, never skipping their appointed circuits. Learn from the sun and moon: make your daily discipline as reliable as the solar dawn.",
      howToAct: "Execute your daily duties with cosmic precision. Show up on time for meetings, honor your scheduled deadlines, and let your word be unbreakable."
    },
    {
      number: 10,
      title: "Chapter 10: The Foundations, Pillars, and Ends of the Earth",
      summary: "Analyzes biblical passages describing the earth's foundations, pillars (1 Samuel 2:8), and cornerstone (Job 38:6). Garcia examines ancient geographic concepts of the great ice barrier enclosing the outer perimeter and the subterranean fountains of the great deep.",
      poseidonLesson: "A mighty structure can only stand if its foundations are driven deep into bedrock. If your business or personal life rests on superficial sand, the first storm will collapse it. Dig deep and build upon stone.",
      howToAct: "Ensure every legal contract, permit, and mining claim is 100% compliant with government regulations. Build upon unshakeable legal and financial foundations."
    },
    {
      number: 11,
      title: "Chapter 11: The Enclosed Sanctuary and the Throne of the Most High",
      summary: "Demonstrates that the cosmic design mirrors the earthly Tabernacle of Moses and Solomon's Temple: Outer Court (earth), Holy Place (atmosphere and firmament), and Holy of Holies (heaven of heavens above the waters where God's throne sits).",
      poseidonLesson: "Creation is a cosmic temple. When you walk upon the earth, you are walking in the outer court of God's sanctuary. Act with the reverence, dignity, and solemnity of a consecrated priest-king.",
      howToAct: "Carry yourself with sacred decorum. Speak with dignity, dress sharply, keep your space clean, and respect the divine temple of creation."
    },
    {
      number: 12,
      title: "Chapter 12: Esoteric Implications for Modern Perception and Spiritual Sovereignty",
      summary: "Synthesizes the cosmological revelation: the modern deception designed to make humanity feel like insignificant accidental apes on a spinning speck of dust is a psychological operation to destroy faith, purpose, and spiritual sovereignty. The true cosmology restores majesty, purpose, and divine sonship.",
      poseidonLesson: "When you know the truth of where you are and who made you, the deception of the world collapses. You are a beloved son of the King of the Universe. Live, work, and conquer with the dignity of your divine royal birthright.",
      howToAct: "Walk through every room, every bank, every government ministry, and every mining site with the quiet, unshakeable confidence of a sovereign son of the Almighty."
    }
  ],

  // 7. Alchemy, Medicine, and Religion in China (Ko Hung - Nei P'ien) (416 pages, 16 Masterclasses)
  book_ko_hung_alchemy: [
    {
      number: 1,
      title: "Chapter 1: Defining the Dao (The Supreme Unnamable Principle)",
      summary: "Ko Hung opens the Inner Chapters of the Baopuzi with an extraordinary metaphysical meditation on the Dao: the mysterious, formless, unnamable source of Heaven and Earth. The Dao is dark yet radiant, motionless yet moving all things, deeper than the abyss and higher than the heavens. Those who align with the Dao preserve their vital essence and conquer decay.",
      poseidonLesson: "Before you strive for external gold or empire, align your inner spirit with the Dao, the eternal flow of the Almighty. When you flow with the divine stream rather than fighting against it, mountains move effortlessly.",
      howToAct: "Practice non-resistance (Wu-Wei) in moments of minor friction. When a machine breaks or traffic stalls, do not curse: breathe, remain centered, and let the Dao guide your next move."
    },
    {
      number: 2,
      title: "Chapter 2: On the Attainability of Immortality",
      summary: "Systematic philosophical argument demonstrating that physical longevity and immortality (Xian) are attainable through disciplined practice. Just as silk can be dyed any color and copper can be transmuted into bronze, human flesh and vitality can be purified through the ingestion of Golden Elixirs and the preservation of vital Jing.",
      poseidonLesson: "Never accept decay and weakness as your inevitable destiny. You have the spiritual capacity to maintain fierce vitality, sharp eyesight, and sovereign strength well into old age through disciplined living.",
      howToAct: "Eliminate toxic habits that drain your life force: smoking, excessive alcohol, toxic seed oils, and senseless emotional rants. Conserve your vital fire."
    },
    {
      number: 3,
      title: "Chapter 3: Arguments Against Skepticism of Immortality",
      summary: "Refutes the shallow skepticism of worldly scholars who deny what they cannot immediately see with their limited eyes. Ko Hung notes that frogs at the bottom of a well cannot imagine the vastness of the ocean, and summer insects cannot fathom winter ice. The mysteries of the adepts require an expansive, humble mind.",
      poseidonLesson: "Do not seek validation for your high ambitions or spiritual practices from small-minded peers. They are the frogs at the bottom of the well. Keep your highest aspirations secret between yourself and God.",
      howToAct: "Stop discussing your spiritual rituals, dream visions, and deepest business moves with casual acquaintances. Move in silence; let your results be your sermon."
    },
    {
      number: 4,
      title: "Chapter 4: The Gold and Cinnabar Elixir (Chin-Tan)",
      summary: "The pinnacle of Chinese external alchemy (Waidan): the compounding of the Divine Cinnabar (mercuric sulfide) and Golden Elixir. Ko Hung details how cinnabar, when placed in the fire, turns into mercury and, through further cycling, returns to cinnabar, defying the normal laws of organic combustion. Ingestion of the perfected elixir confers physical incorruptibility.",
      poseidonLesson: "The true Golden Elixir is the transmutation of your inner character. When you pass through the fire of trials without turning to ash, you achieve an incorruptible spiritual diamond body.",
      howToAct: "Treat every fiery trial, loss of money, broken trust, physical fatigue, as the alchemical fire perfecting your spiritual cinnabar. Stand firm until the gold is forged."
    },
    {
      number: 5,
      title: "Chapter 5: The Greater Immortals and Divine Transmutation",
      summary: "Classifies the three ranks of Immortals: Celestial Immortals (who ascend into the heavens), Earthly Immortals (who roam sacred mountains indefinitely with youth and power), and Corpse-Freed Immortals (who shed their physical vessel like a cicada shell). Describes their diet, breath, and moral discipline.",
      poseidonLesson: "Aim for the highest tier of mastery in everything you touch. Do not settle for mediocrity in your mining, your physical strength, or your spiritual depth. Walk as an earthly immortal.",
      howToAct: "Set the highest possible standard for your work today: whether drafting a report, inspecting a site, or praying, execute with supreme excellence."
    },
    {
      number: 6,
      title: "Chapter 6: The Subtleties of Breathing and Nourishing the Qi",
      summary: "Exhaustive instructions on embryonic breathing (Tai-Xi): breathing so subtly that a goose feather placed before the nostrils does not stir. The adept draws Qi through the heels into the lower Dantian, holds the breath for hundreds of heartbeats, and circulates the vital vapor throughout the 360 joints and marrow.",
      poseidonLesson: "Your breath is the bridge between the physical body and the spiritual realm. Rapid, shallow chest breathing creates anxiety, fear, and weakness. Deep, silent belly breathing builds an iron nervous system.",
      howToAct: "Practice 10 minutes of embryonic breathing before bed: breathe silently into the lower belly, holding the breath comfortably for 10-15 seconds, releasing tension with each exhale."
    },
    {
      number: 7,
      title: "Chapter 7: Countering Mortality and Preserving the One (Shou-Yi)",
      summary: "The supreme Daoist practice of Guarding the One (Shou-Yi). The One is the primordial unity prior to the division into Yin and Yang. When the mind holds fast to the One without wandering, the Three Corpses (internal parasitic spiritual entities) are starved, the internal spirits remain in their palaces, and death cannot find an entry point.",
      poseidonLesson: "Guarding the One means maintaining unbroken single-minded focus on God and your divine mission. When your mind is divided among 50 different anxieties and lusts, your vital energy leaks out and enemies strike.",
      howToAct: "Practice Guarding the One: eliminate multitasking today. Focus on one single task at a time with 100% presence until it is completed."
    },
    {
      number: 8,
      title: "Chapter 8: Release by Corpse (Shi-Jie) and Escaping the Senses",
      summary: "Explains the esoteric art of Shi-Jie: shedding the physical form at the apparent moment of death, leaving behind a sword, a staff, or an empty pair of sandals in the coffin while the adept departs in full spiritual sovereignty. The mastery of sensory detachment from physical pain.",
      poseidonLesson: "You are not your earthly clothes, your car, your house, or even your physical flesh. You are an immortal spirit dwelling temporarily in an earthly tent. Fear nothing that can only destroy the tent.",
      howToAct: "Practice emotional detachment: when someone insults you or a possession breaks, remind yourself: 'I am an eternal spirit. This cannot touch my essence.'"
    },
    {
      number: 9,
      title: "Chapter 9: The Way of Earthly and Heavenly Immortals",
      summary: "Explores the moral and ethical foundations required for adeptship: Ko Hung warns that compounding golden elixirs is entirely useless if the seeker has not accumulated at least 1,200 good deeds. A single act of cruelty, betrayal, or deceit wipes out months of spiritual progress.",
      poseidonLesson: "Esoteric knowledge without moral integrity is a trap. If you seek divine power and wealth while exploiting your laborers or cheating your partners, heaven will revoke your authority. Build your empire on righteousness.",
      howToAct: "Perform three secret acts of kindness or generous assistance for your workers or family members today without seeking praise or credit."
    },
    {
      number: 10,
      title: "Chapter 10: Mountain Spirits, Herbal Essences, and Mineral Medicines",
      summary: "Detailed pharmacopeia of sacred herbs: Polygonum multiflorum (He Shou Wu), Pine resin, Lycium berries (Goji), and wild Ginseng that grow in high mountain crevices. How to gather them according to astrological timing to extract their concentrated solar Qi.",
      poseidonLesson: "Wild plants that grow in harsh, rocky mountain soil possess ten times the vitality of cultivated greenhouse crops because they had to fight for survival. Embrace your hardships: they are forging your potency.",
      howToAct: "Incorporate wildcrafted herbs like He Shou Wu or wild Ginseng into your wellness regimen to nourish the deep kidney Jing and marrow."
    },
    {
      number: 11,
      title: "Chapter 11: Magic Mirrors, Talismans (Fu), and Warding Off Demons",
      summary: "The use of ancient bronze mirrors to expose shapeshifting mountain demons and deceptive spirits. The crafting and wearing of sacred Daoist talismans (Fu) drawn in cinnabar ink to protect the practitioner when traversing wild tiger-infested forests and dangerous valleys.",
      poseidonLesson: "Always carry spiritual mirrors and talismans of discernment. When someone approaches you with flattering words, look at their reflection in the mirror of their actions. Believe their actions, never their words.",
      howToAct: "Evaluate associates by past performance, not present promises. Keep your protective scriptures written and close to your heart when traveling."
    },
    {
      number: 12,
      title: "Chapter 12: Resolving Doubts Concerning Longevity and Destiny",
      summary: "Ko Hung responds to fatalistic arguments that destiny is rigidly predetermined and cannot be altered. He demonstrates that while the heaven-ordained lifespan has a baseline, foolish conduct, dissipation, and sin shorten it, while wisdom, medicine, and spiritual cultivation expand it significantly.",
      poseidonLesson: "Do not use 'fate' or 'destiny' as an excuse for laziness or poor choices. God has given you sovereign free will. Through discipline, wisdom, and prayer, you can rewrite your financial and personal destiny.",
      howToAct: "Take absolute ownership of your current circumstances. Eradicate all blame of circumstances, government, or partners; decide today to alter your trajectory."
    },
    {
      number: 13,
      title: "Chapter 13: Rejuvenation and Harmonizing the Jing, Qi, and Shen",
      summary: "The Three Treasures of Daoism: Jing (primordial physical essence / sexual fluid), Qi (vital breath and energy), and Shen (spiritual consciousness). Ko Hung details how to avoid spilling the Jing, how to refine Jing into Qi through breath, and how to transmute Qi into radiant Shen in the upper Dantian.",
      poseidonLesson: "Your sexual vital force (Jing) is the raw fuel of your kingly drive. When you waste it carelessly on pornography or empty lust, your drive evaporates and your eyes grow dull. Conserve and circulate your fire.",
      howToAct: "Practice retention of your vital energy. Channel that powerful primal fire upward into heavy physical labor, empire strategy, and deep prayer."
    },
    {
      number: 14,
      title: "Chapter 14: Diligence in the Great Work and Rejection of Vulgar Clamor",
      summary: "A passionate call to relentless diligence: the compounding of the Great Elixir and the attainment of mastery require total dedication, early mornings, and the rejection of shallow social dinner parties, gossip, and vulgar political clamor. The master works in sacred solitude.",
      poseidonLesson: "You cannot build a multi-million-dollar mining empire and sovereign spiritual walk while hanging out in crowded bars, noisy clubs, and gossiping circles. Embrace the noble solitude of the master.",
      howToAct: "Ruthlessly cut out superficial social obligations this weekend. Spend the time studying, reviewing your operational spreadsheets, and resting in peace."
    },
    {
      number: 15,
      title: "Chapter 15: The Five Elements and Alchemical Furnaces",
      summary: "The cyclical interactions of the Five Elements (Wood, Fire, Earth, Metal, Water) in alchemical metallurgy and human physiology. The proper construction of the alchemical hermetic vessel (pottery, sealing clay, furnace draft) to withstand months of continuous gentle heating.",
      poseidonLesson: "Understand timing and temperature. Some deals require sudden, intense fire; others require months of patient, gentle warmth. Learn when to strike aggressively and when to let circumstances simmer.",
      howToAct: "Review your current negotiations: determine which deal requires immediate decisive pressure and which deal requires patient, watchful waiting."
    },
    {
      number: 16,
      title: "Chapter 16: Entering Mountains: Wilderness Protocols and Hidden Sanctuaries",
      summary: "Crucial wilderness protocols for entering sacred mountains: specific astrological days to cross the perimeter, herbs to burn to repel venomous serpents and beasts, water purification, and honoring the guardian spirits of the mountain peaks before extracting minerals.",
      poseidonLesson: "When you enter the mining concessions and wilderness of Zimbabwe, remember that you are stepping onto ancient ground. Walk with humility and respect for the land. Bless the ground and its creatures.",
      howToAct: "When you arrive at your mining site, take five minutes to stand quietly, greet the land in prayer, and ask the Creator for safety and favor over every man working that ground."
    }
  ],

  // 8. The Book of Ceremonial Magic by A.E. Waite (390 pages, 12 Masterclasses)
  book_waite_ceremonial_magic: [
    {
      number: 1,
      title: "Chapter 1: The Antiquity of Magical Rituals and Grimoire Literature",
      summary: "Arthur Edward Waite provides a critical, scholarly analysis of the origin of grimoires and ceremonial rituals. He traces the evolution of medieval and Renaissance magical texts, revealing the intersection of Hellenistic theurgy, Jewish Kabbalah, Christian liturgical rites, and folk sorcery.",
      poseidonLesson: "Understand the historical pedigree of esoteric texts. Do not swallow every sensational claim made by modern occultists or fear-mongers. Study the historical roots with a cool, discerning analytical mind.",
      howToAct: "Cultivate scholarly rigor in your spiritual and business studies. Look for primary sources, test claims against historical facts, and discard baseless superstitions."
    },
    {
      number: 2,
      title: "Chapter 2: The Hierarchy of Spirits in Hermetic and Goetic Lore",
      summary: "Examines the complex demonological and angelic hierarchies established in grimoires: the four elemental kings (Oriens, Amaymon, Paimon, Egyn), planetary intelligences, and the 72 spirits of the Goetia, analyzing their psychological and astral nature.",
      poseidonLesson: "The dark hierarchies documented in grimoires are mirror projections of unintegrated human appetites, pride, greed, lust, and wrath. When you master your own internal impulses, external entities lose all power over you.",
      howToAct: "Audit your desires: ensure that your ambition for wealth and power is rooted in honorable stewardship, not unbridled greed or lust for domination."
    },
    {
      number: 3,
      title: "Chapter 3: The Lesser Key of Solomon (Goetia: The 72 Spirits and Bindings)",
      summary: "Deconstructs the Lemegeton / Goetia: the traditional binding of the 72 spirits in the brass vessel by King Solomon. Waite exposes the absurdity and extreme spiritual peril of invoking lower demonic entities for petty material gain, warning of the inevitable psychic ruin of the dabbler.",
      poseidonLesson: "Never attempt to use lower spiritual entities or dark shortcuts to acquire wealth or influence. Deals made with darkness always end in bitter destruction and loss of soul. Walk exclusively in the light of the Most High.",
      howToAct: "Reaffirm your absolute commitment to honest, righteous business practices. Reject any proposal involving corrupt bribes, sorcery, or exploiting another's ruin."
    },
    {
      number: 4,
      title: "Chapter 4: The Greater Key of Solomon (Clavicula Salomonis: Consecrations & Pentacles)",
      summary: "Examines the true Clavicula Salomonis: the classical system of Solomonic theurgy focusing on rigorous fasting, ritual purity, prayer, and the engraving of holy pentacles in silver and gold, inscribed with divine Hebrew names and verses from the Psalms.",
      poseidonLesson: "Notice that true Solomonic power required intense physical purification, fasting, confession of sins, and total reliance on the Almighty. Spiritual authority is earned through holiness and discipline, not rituals.",
      howToAct: "Incorporate regular fasting into your spiritual regimen: fast from sunrise to sunset once a week to sharpen your spiritual perception and break biological cravings."
    },
    {
      number: 5,
      title: "Chapter 5: The Grimoire of Honorius and Medieval Papal Magic",
      summary: "Analyzes the Grimoire of Honorius, unique for framing ceremonial magic within Roman Catholic liturgy: combining the Holy Mass, the recitation of the 150 Psalms, and strict clerical discipline with the evocation of spirits, demonstrating the historic blending of church liturgy and esoteric practice.",
      poseidonLesson: "Religious facades often conceal deep occult dynamics. Do not judge institutions or leaders by their ceremonial robes or pious language. Look beneath the surface to discern the spirit driving them.",
      howToAct: "Exercise discernment when dealing with overly religious business partners. Ensure their actual business conduct matches their pious public declarations."
    },
    {
      number: 6,
      title: "Chapter 6: The Arbatel of Magic: The Seven Olympic Spirits",
      summary: "Waite praises the Arbatel of Magic as the purest, most elevated grimoire in existence. The Arbatel rejects all black magic and demonology, teaching that true magic is simply living in obedience to God, studying nature, and communing with the Seven Olympic Spirits (Aratron, Bethor, Phaleg, Och, Hagith, Ophiel, Phul).",
      poseidonLesson: "The Arbatel principle: 'The fear of the Lord is the beginning of wisdom.' When you live in reverent awe of the Creator, work diligently, and treat others fairly, the pure spirits of heaven assist you smoothly.",
      howToAct: "Read the aphorisms of the Arbatel: cultivate quietness, avoid boasting, do not envy another man's fortune, and remain content in your labor."
    },
    {
      number: 7,
      title: "Chapter 7: The Enchiridion of Pope Leo and Protective Orations",
      summary: "Examines the Enchiridion of Pope Leo III, presented to Emperor Charlemagne: a collection of powerful protective orations, divine names, and sacred geometric seals designed to preserve a king from battlefield death, poison, treachery, and sudden ruin.",
      poseidonLesson: "Every king and sovereign leader requires spiritual armor. When you are leading men and building an empire, you will attract jealousy and hostility. Cover your head with the protective promises of the Psalms.",
      howToAct: "Recite Psalm 91 and Psalm 23 over your life and family every morning before stepping out into the arena of business."
    },
    {
      number: 8,
      title: "Chapter 8: The Grand Grimoire and Red Dragon: The Danger of Dark Pacts",
      summary: "Critical analysis of the Grand Grimoire and Grimorium Verum: detailing the historic delusion of making pacts with Lucifer and Lucifuge Rofocale. Waite demonstrates that the magician who attempts to bargain with demons is always the victim who loses their mind and life.",
      poseidonLesson: "There is no such thing as 'free money' or 'easy wealth' through spiritual shortcuts. Those who sell their integrity or bow to dark alters lose their peace, their families, and their sanity. Build through honest sweat and God's favor.",
      howToAct: "Never compromise your values for quick capital. If a business deal feels spiritually dirty or requires compromising your honor, walk away immediately."
    },
    {
      number: 9,
      title: "Chapter 9: The Consecration of Magical Instruments, Swords, and Circles",
      summary: "The practical artisanal craftsmanship required in ceremonial magic: the forging of the magic sword, the cutting of the hazel wand at sunrise, the compounding of fragrant incenses (frankincense, myrrh, storax), and the geometry of the double concentric circle with the triangle of manifestation.",
      poseidonLesson: "Your tools and instruments matter. Whether it is your excavator, your field compass, your vehicle, or your laptop, treat your equipment with care, cleanliness, and respect. A master is known by his tools.",
      howToAct: "Inspect, clean, and organize all your operational tools, vehicles, and work gear. Maintain everything in top tactical condition."
    },
    {
      number: 10,
      title: "Chapter 10: The Consecration of the Operator: Purity, Fasting, and Robes",
      summary: "Details the personal preparation of the operator: nine days of preliminary purification, cold water ablutions, abstaining from lust and alcohol, wearing unblemished linen, and maintaining unceasing inward prayer to attune the mind to divine frequencies.",
      poseidonLesson: "Before you demand excellence, discipline, or loyalty from your workers, you must first embody total mastery yourself. The leader's internal purity dictates the success of the entire expedition.",
      howToAct: "Hold yourself to a higher standard than anyone around you. Wake earlier, work harder, stay sober, and maintain absolute emotional composure under crisis."
    },
    {
      number: 11,
      title: "Chapter 11: The Distinction Between Black Magic and Transcendent High Theurgy",
      summary: "Waite draws the absolute demarcation line: Black Magic (Goetia/Sorcery) is selfish, coercive, lustful, and bound to the lower astral realms; High Theurgy is the elevation of the human soul into divine union with God through self-surrender, love, and contemplation of eternal truth.",
      poseidonLesson: "Never confuse lower psychic manipulation with divine spiritual authority. Low sorcery tries to bend reality to personal ego; divine theurgy surrenders personal ego to divine will, unlocking infinite cosmic power.",
      howToAct: "Align your personal desires with God's will: pray 'Lord, not my ego will, but Thy will be done through my hands and my enterprise.'"
    },
    {
      number: 12,
      title: "Chapter 12: Transcendent Gnosis: True Adeptship Beyond Demonology",
      summary: "Waite concludes with the ultimate message of the Western esoteric tradition: the true adept outgrows all external circles, grimoires, and rituals. The purified heart becomes the living temple, the pure mind becomes the altar, and the soul communes with God in the silent sanctuary of the heart.",
      poseidonLesson: "You do not need complicated external rituals, charms, or symbols. Your heart is the altar of the living God. When you dwell in truth, righteousness, and unshakeable faith, your entire life becomes a living prayer of victory.",
      howToAct: "Rest in the inner sanctuary of your heart. Walk through your day with quiet inner communion with the Father, knowing He directs your path."
    }
  ],

  // 9. How to Win, or Sure Secrets of Success by L.H. Anderson (383 pages, 12 Masterclasses)
  book_anderson_how_to_win: [
    {
      number: 1,
      title: "Chapter 1: The Law of Definite Aim and Personal Magnetism",
      summary: "L.H. Anderson establishes that the primary cause of human failure is lack of a singular, burning, definite aim. A man with scattered ambitions dissipates his magnetic power like steam leaking into the air. A definite purpose focuses personal magnetism like a magnifying glass focusing solar rays into an intense laser that melts through all resistance.",
      poseidonLesson: "Decide once and for all what your singular mission is. Stop dabbling in twenty different ideas. When your entire mind, capital, and energy are locked onto your gold mining empire and spiritual sovereignty, nothing can stop you.",
      howToAct: "Write your single major business objective for the next 12 months on an index card. Carry it in your pocket and read it three times daily."
    },
    {
      number: 2,
      title: "Chapter 2: The Psychology of Mental Dominance and Will Culture",
      summary: "The systematic cultivation of the human will. Will is not brute physical stubbornness: it is the quiet, sustained determination to hold the mind fixed upon an idea until it materializes. Anderson provides daily mental exercises to strengthen willpower: finishing hard tasks immediately, maintaining emotional silence, and refusing trivial impulses.",
      poseidonLesson: "A cultivated will is the rarest commodity on earth. Most men surrender to the first obstacle or excuse. When you train your will to execute without delay, you become an unstoppable force.",
      howToAct: "Identify the one task you have been postponing the most. Execute it immediately today before you do anything else."
    },
    {
      number: 3,
      title: "Chapter 3: Developing Unshakeable Self-Confidence and Poise",
      summary: "Self-confidence is rooted in self-knowledge and mastery of your craft. Poise is the outward expression of internal equilibrium: slow, deliberate movements, steady vocal cadence, deep breathing, and the total absence of nervous fidgeting, throat-clearing, or apologetic postures.",
      poseidonLesson: "Poise commands respect before you speak a single word. In business meetings in Harare or on site, move with slow, royal dignity. Never fidget, never rush, and never look around for approval.",
      howToAct: "Eliminate all nervous mannerisms: during your next meeting, keep your hands completely still on the table, maintain eye contact, and speak slowly."
    },
    {
      number: 4,
      title: "Chapter 4: Telepathic Influence and Thought Transference in Business",
      summary: "Examines the direct transmission of thought waves from mind to mind. Anderson teaches that before entering an important negotiation, the master projects mental vibrations of fairness, strength, and mutual victory toward the other party, pre-conditioning the psychic atmosphere of the room.",
      poseidonLesson: "Before you walk into a high-stakes meeting, sit in silence and project your sovereign intention into the room. See the other party agreeing with your terms and respecting your authority before you even arrive.",
      howToAct: "Take five minutes before every important call or meeting to visualize the successful outcome and project calm, sovereign authority into the interaction."
    },
    {
      number: 5,
      title: "Chapter 5: The Science of Reading Men and Sizing Up Character",
      summary: "Physiognomy, body language, and nonverbal discernment: analyzing facial structure, jaw tension, eye movement, handshakes, and speech patterns. Anderson categorizes men into clear temperaments (Motive, Vital, Mental) and reveals how to detect liars, flatterers, and untrustworthy opportunists instantly.",
      poseidonLesson: "Never judge a man by what he says about himself. Observe how he treats service staff, how he behaves when money is on the table, and whether his eyes shift when challenged. Size up character before you sign agreements.",
      howToAct: "In your next business interaction, stay silent and observe the person's physical micro-tells: breathing changes, foot tapping, and eye blinks under direct questions."
    },
    {
      number: 6,
      title: "Chapter 6: The Voice of Command: Vocal Magnetism and Persuasion",
      summary: "The human voice is the primary vehicle of personal magnetism. A high-pitched, rushed, or nasal voice repels listeners and conveys weakness. A deep, chest-resonant, calm, measured vocal tone bypasses critical resistance and inspires absolute confidence and obedience.",
      poseidonLesson: "Speak from the depths of your diaphragm, not from your throat. Drop your pitch, slow your cadence, and speak with deliberate weight. The king never shouts: his quiet word carries the authority of law.",
      howToAct: "Practice speaking in a lower, resonant register. Pause for two full seconds before answering questions to demonstrate complete composure and control."
    },
    {
      number: 7,
      title: "Chapter 7: Overcoming Obstacles, Envy, and Adversity",
      summary: "Adversity is the great sifter of men. Weak souls crumble and look for scapegoats; strong souls use opposition as resistance training to build greater muscle. Anderson warns of the inevitability of envy from former peers as you rise, and gives tactical strategies for neutralizing jealousy.",
      poseidonLesson: "When obstacles hit your mining claims, breakdowns, delays, bureaucratic friction, welcome them. They are weeding out your competitors who lack your endurance. Outlast everyone in the field.",
      howToAct: "When a major problem erupts today, smile and say: 'This is my training ground.' Find the strategic opening hidden within the setback."
    },
    {
      number: 8,
      title: "Chapter 8: The Subconscious Storehouse: Programming for Wealth and Mastery",
      summary: "How to impregnate the subconscious mind with ideals of boundless wealth, health, and dominion during the hypnagogic state just before sleep. The subconscious accepts whatever the conscious mind vividly feels and affirms in the relaxed state, organizing external circumstances to match the internal imprint.",
      poseidonLesson: "The last 10 minutes before you fall asleep are sacred. If you fall asleep worrying about bills, machinery breakdowns, or betrayal, you program your subconscious for more lack. Fall asleep feeling the victory already won.",
      howToAct: "Every night as your head hits the pillow, repeat inwardly: 'Wealth, victory, health, and sovereignty are mine by divine covenant.' Fall asleep in deep gratitude."
    },
    {
      number: 9,
      title: "Chapter 9: The Art of Sovereign Negotiation and Deal Closure",
      summary: "The psychology of closing transactions: establishing scarcity, never appearing desperate or overly eager, letting the other party do the pitching, anchoring high, and using silence as a tactical pressure tool to force concessions.",
      poseidonLesson: "He who cares least about the outcome controls the negotiation. The moment a seller or partner senses you are desperate to close, they will squeeze you. Always be willing to walk away from the table.",
      howToAct: "In your next deal, make your offer, state your reasoning clearly, and then remain completely silent. Let the other person fill the silence."
    },
    {
      number: 10,
      title: "Chapter 10: Health, Vital Force, and the Conservation of Energy",
      summary: "Physical health is the battery powering personal magnetism. Anderson emphasizes clean blood, deep breathing of pure air, cold water bathing, regular physical exertion, and the strict conservation of sexual and emotional energy to maintain magnetic radiance.",
      poseidonLesson: "You cannot project kingly magnetism from an exhausted, toxic, depleted body. Treat your health as your primary capital asset. Eat clean, train hard, and sleep deeply.",
      howToAct: "Drink three glasses of pure water upon waking, perform 50 pushups or deep squats, and begin your day with physical vigor."
    },
    {
      number: 11,
      title: "Chapter 11: Executive Leadership and the Organization of Men",
      summary: "The science of commanding men: fair and prompt compensation, firm discipline, clear expectations, leading by personal example, and never showing indecision or panic before subordinates. Anderson outlines how to build an unshakeably loyal operational team.",
      poseidonLesson: "Your workers on the claims will mirror your energy. If you are lazy, late, or careless, they will steal and slack off. When you are disciplined, punctual, and generous with fair performance, they will move mountains for you.",
      howToAct: "Establish clear, written performance benchmarks for your site supervisors and workers. Reward high performance generously and eliminate slackers swiftly."
    },
    {
      number: 12,
      title: "Chapter 12: The Master Key to Permanent Wealth and Crowned Success",
      summary: "Synthesizes the entire system: true success is not a gamble or luck, but the mathematical result of aligning personal magnetism, a cultivated will, absolute integrity, and relentless execution under divine law. The sovereign man achieves crowned victory in all realms.",
      poseidonLesson: "Success is a predictable science when you follow the laws of creation. You were born to win. Walk with your head high, your purpose fixed, and your spirit locked on generational legacy.",
      howToAct: "Review your day every evening: evaluate where your magnetism was strong, where you leaked power, and resolve to rise higher tomorrow."
    }
  ],

  // 10. The Search for Hidden, Sacred Knowledge by Dolores Cannon (267 pages, 12 Masterclasses)
  book_cannon_sacred_knowledge: [
    {
      number: 1,
      title: "Chapter 1: The Awakening of Lost Ancient Memory",
      summary: "Dolores Cannon documents deep-trance somnambulistic regressions unearthing lost cellular memories of ancient golden eras. Individuals recall lives in pre-flood civilizations where humans lived in direct telepathic harmony with cosmic intelligence and wielded advanced energetic technologies.",
      poseidonLesson: "The deep intuitive yearnings you feel for ancient wisdom and sacred sovereignty are not random fantasies: they are memories encoded in your soul's DNA. Awaken your ancient memory.",
      howToAct: "Pay close attention to sudden intuitive epiphanies and recurring dreams about ancient stone structures, sacred temples, or ancient technologies. Record them in your journal."
    },
    {
      number: 2,
      title: "Chapter 2: The Golden Age of Atlantis and Ancient Energy Matrix",
      summary: "Unveils the energetic infrastructure of Atlantis: a global grid of crystalline generators that harnessed natural planetary electromagnetic currents from the earth's telluric lines to power cities, heal diseases, and facilitate interstellar communication.",
      poseidonLesson: "The earth is a living electromagnetic matrix. The granite, quartz, and gold deposits in Zimbabwe are ancient energetic conductors. Understand the vibrational properties of the earth beneath your boots.",
      howToAct: "When inspecting rock formations and mineral veins on your claims, observe the quartz crystals. Appreciate their piezoelectric and vibrational properties."
    },
    {
      number: 3,
      title: "Chapter 3: Crystalline Power Generators and Lost Technologies",
      summary: "Detailed descriptions of the giant crystalline power generators of ancient civilizations, their tuning through sound resonance, and the tragic cataclysm that occurred when ambitious leaders attempted to weaponize crystalline energy, causing tectonic instability and the sinking of continents.",
      poseidonLesson: "Technology and wealth without spiritual wisdom and moral boundaries produce catastrophic destruction. As your mining operations grow and capital accumulates, anchor your power in spiritual wisdom.",
      howToAct: "Always balance your material expansion with spiritual study and moral accountability. Keep your intentions pure."
    },
    {
      number: 4,
      title: "Chapter 4: Ancient Mystery Schools and Secret Priest Initiations",
      summary: "Explores the underground mystery schools of ancient Egypt, Sumer, and the Druids. Candidates underwent severe psychospiritual initiations: sensory deprivation inside stone sarcophagi, facing their inner shadow monsters, and proving total mastery of fear before being entrusted with sacred knowledge.",
      poseidonLesson: "You cannot receive the mantle of true spiritual authority until you have faced and conquered your own internal shadow. The wilderness trials you face in the bush are your secret initiations.",
      howToAct: "When you feel lonely, isolated, or tested on your claims, recognize: 'This is my initiation chamber.' Refuse to break; prove yourself worthy of the crown."
    },
    {
      number: 5,
      title: "Chapter 5: The Great Pyramid and Harmonic Resonance Chambers",
      summary: "Exposes the true purpose of the Great Pyramid of Giza: not a tomb for a pharaoh, but a sophisticated energetic machine, initiation temple, and harmonic resonance chamber designed to facilitate out-of-body ascension, cellular rejuvenation, and planetary stabilization.",
      poseidonLesson: "Sacred geometry and acoustic resonance alter physical matter and consciousness. Tune your personal environment to harmonious frequencies: eliminate chaos, noise, and disorder from your sanctuary.",
      howToAct: "Play 432Hz or 528Hz Solfeggio sound frequencies in your living space during rest to harmonize your biofield and accelerate cellular restoration."
    },
    {
      number: 6,
      title: "Chapter 6: Extraterrestrial Interventions and Guardian Civilizations",
      summary: "Documents the historical presence of benevolent celestial guardians who seeded knowledge of agriculture, astronomy, mathematics, and metallurgy among early human civilizations, guiding human evolution in accordance with cosmic law.",
      poseidonLesson: "Human history is far grander and more mysterious than the sanitized textbooks proclaim. Keep an expansive, open mind regarding the vast cosmic councils of the Creator.",
      howToAct: "Look up at the night sky over the African bush with wonder and awe. Realize that you are part of a boundless cosmic family under the Creator of all worlds."
    },
    {
      number: 7,
      title: "Chapter 7: The Druids, Standing Stones, and Earth Energy Ley Lines",
      summary: "The ancient Druidic priesthood and their knowledge of earth energy lines (ley lines). The erection of megalithic stone circles (Stonehenge, Avebury, Carnac) to anchor and balance telluric energy currents, enhance agricultural fertility, and serve as portals for dimensional travel.",
      poseidonLesson: "Certain geographic locations carry intense energetic power. When prospecting and choosing sites for your camps and operations, tune into the feeling of the land. Choose ground that feels alive and blessed.",
      howToAct: "Walk prospective land barefoot or sit quietly on the rocks for 15 minutes before making land commitments. Trust what your body feels."
    },
    {
      number: 8,
      title: "Chapter 8: Subterranean Libraries and the Hall of Records",
      summary: "Reveals the existence of ancient subterranean vaults and libraries beneath the Sphinx, the Andes, and Tibet, holding metallic scrolls, crystal data discs, and sacred artifacts preserved by ancient adepts for discovery when humanity reaches spiritual maturity.",
      poseidonLesson: "Treasures of truth and physical minerals are hidden beneath the surface of the earth. As you dig into the ground in Zimbabwe, remember that the earth conceals ancient secrets waiting for the righteous steward.",
      howToAct: "Approach the soil and rocks with reverence. Treat your mining claims as a sacred stewardship entrusted to you by the Creator."
    },
    {
      number: 9,
      title: "Chapter 9: Parallel Dimensions, Time Slips, and Portals",
      summary: "Investigates the multi-dimensional structure of reality: how physical matter vibrates at a specific frequency, while parallel realms and alternate timelines coexist simultaneously in the same space, separated only by dimensional phase frequencies.",
      poseidonLesson: "You are not locked into a single fixed timeline. Through faith, prayer, and shifting your internal vibration, you can shift into a higher timeline of abundance, health, and victory.",
      howToAct: "Stop rehearsing worst-case scenarios in your head. Deliberately tune your mind to the timeline where your enterprise is flourishing and your family is secure."
    },
    {
      number: 10,
      title: "Chapter 10: The Shifting of Earth's Frequency to the New Earth",
      summary: "Cannon outlines the great cosmic transition: the Earth is elevating its vibrational frequency into a higher dimensional density. Those who cling to fear, greed, and conflict will experience intense breakdown, while those anchored in love, truth, and sovereignty step into the New Earth.",
      poseidonLesson: "The chaotic breakdowns in global politics and banking are symptoms of the old system collapsing as the frequency shifts. Do not cling to dying systems: build sovereign, decentralized real-world assets.",
      howToAct: "Anchor your capital in tangible, sovereign assets: gold, land, productive equipment, and clean water. Become self-reliant."
    },
    {
      number: 11,
      title: "Chapter 11: Reclaiming the Soul's Cosmic Heritage and Living Sovereignty",
      summary: "The ultimate realization of somnambulistic regression: the individual remembers their eternal origin in the Source of Light, shedding the victim mentality of earthly programming and stepping into their birthright as a co-creator with God.",
      poseidonLesson: "You are not a helpless victim of circumstance. You are an eternal spirit endowed with divine creative authority. Stand up, shake off the dust, and claim your crown.",
      howToAct: "Eliminate all complaining and self-pity from your vocabulary today. Speak only decrees of victory, authority, and creative solution."
    },
    {
      number: 12,
      title: "Chapter 12: Transmuting Ancient Wisdom into Modern Sovereign Reality",
      summary: "Cannon concludes by emphasizing that ancient knowledge is useless if kept as abstract curiosity: it must be translated into practical, ethical, daily mastery in the modern world: uplifting people, healing the earth, and building enduring monuments of light.",
      poseidonLesson: "Your sacred books, esoteric knowledge, and spiritual insights must translate into tangible results: prosperous mines, well-paid workers, flourishing family, and sovereign freedom. Bring heaven down to earth.",
      howToAct: "Take one profound spiritual principle you have learned this week and apply it directly to a practical business decision today."
    }
  ],

  // 11. Radium and the Secret of Life by Luis Campos (387 pages, 10 Masterclasses)
  book_campos_radium: [
    {
      number: 1,
      title: "Chapter 1: The Birth of Living Radium and the Radioactive Century",
      summary: "Luis Campos traces the discovery of radium by Marie and Pierre Curie and how early twentieth-century scientists, philosophers, and mystics viewed radioactivity: not merely as physical decay, but as a living, animating, transformative vital force capable of transmuting elements and sparking the origin of life.",
      poseidonLesson: "Look beneath the surface of physical matter. Just as invisible radiation carries colossal energy capable of transmuting stone, your invisible thoughts and spiritual intent carry tremendous power to alter physical circumstances.",
      howToAct: "Respect the hidden forces of nature. Approach physics, chemistry, and mineralogy with awe, recognizing the divine spark vibrating inside every atom."
    },
    {
      number: 2,
      title: "Chapter 2: Radium and the Search for the Origin of Life",
      summary: "Examines the fascinating historic experiments of John Butler Burke and others who attempted to generate 'radiobes': primitive living cellular structures produced by introducing radium salts into sterile bouillon, sparking intense scientific debates on spontaneous generation and biological transmutation.",
      poseidonLesson: "Life is an irrepressible cosmic urge. Wherever divine energy touches inert matter, life begins to organize. In your enterprise, be the living radium: bring vital energy into stagnant situations and ignite new life.",
      howToAct: "Bring fresh vitality to a stalled project: infuse it with enthusiasm, clear direction, and fresh capital to spark movement."
    },
    {
      number: 3,
      title: "Chapter 3: Radium and the Mutation Theory of Evolution",
      summary: "Traces the intersection of radioactivity with Hugo de Vries' Mutation Theory. Scientists discovered that radiation could shatter hereditary chromosomes and induce rapid, quantum mutations, moving biology beyond slow Darwinian gradualism into sudden leap-like evolutionary transformation.",
      poseidonLesson: "Evolution and growth do not always happen through slow, boring increments: they often occur through sudden quantum leaps. When the pressure is intense, prepare for a quantum leap in your wisdom and stature.",
      howToAct: "Do not fear sudden crises or high pressure. Recognize high-pressure moments as the catalyst that forces you to make a quantum leap to a higher level of mastery."
    },
    {
      number: 4,
      title: "Chapter 4: Radium Genetics and the Engineering of Living Organisms",
      summary: "Detailed historical chronicle of how geneticists used ionizing radiation to map chromosomal loci, alter biological traits in plants, and engineer super-hardy crop strains, opening the controversial era of biological engineering and genetic manipulation.",
      poseidonLesson: "You possess the spiritual capacity to alter your own internal epigenetic expression. When you change your thoughts, nutrition, and environment, your biological cells mutate toward vitality and strength.",
      howToAct: "Upgrade your biological inputs: drink pure mountain water, eat whole unadulterated foods, and cut out synthetic toxins that cause negative cellular mutations."
    },
    {
      number: 5,
      title: "Chapter 5: The Gene Irradiated: Cellular Transmutation at the Micro-Scale",
      summary: "Investigates how radiation breaks DNA strands and how the cell's miraculous internal repair mechanisms stitch the code back together. Campos explores the concept of radiation hormesis: the phenomenon where low doses of environmental stressors stimulate cellular repair and longevity.",
      poseidonLesson: "Small, controlled doses of stress (heavy lifting, cold water, challenging negotiations) stimulate biological and mental resilience. Do not seek a soft, cushioned life: seek the strength to conquer hard challenges.",
      howToAct: "Incorporate deliberate hormetic stressors into your daily routine: cold showers, heavy barbell training, and rigorous mental study."
    },
    {
      number: 6,
      title: "Chapter 6: Transmutations and Disintegrations: Alchemy Reborn in the Laboratory",
      summary: "How the discovery of radioactive isotopes (uranium decaying through radium into stable lead) verified the ancient Hermetic alchemical dream: that elements are not eternally fixed, but mutable states of a single primordial substance. Ernest Rutherford's laboratory transmutation of nitrogen into oxygen.",
      poseidonLesson: "The alchemists were right: the lead of human limitation can be transmuted into the gold of sovereign mastery. Never believe that you are stuck in your current state: transformation is the fundamental law of the cosmos.",
      howToAct: "Identify the heaviest, most burdensome 'lead' in your life right now (debt, a difficult relationship, an operational bottleneck). Formulate a strategy to transmute it into gold."
    },
    {
      number: 7,
      title: "Chapter 7: The Vitalist vs. Mechanist Controversy in Modern Science",
      summary: "Philosophical exploration of the battle between Vitalism (the belief that living organisms are animated by a non-material vital spark) and Mechanism (the reductionist view of living things as blind chemical machines). Campos reveals how radium challenged rigid materialism.",
      poseidonLesson: "Never reduce your life to a cold, mechanical equation. You are not a meat robot: you are an animated vessel of the living Spirit of God. Respect the sacred mystery of life within you.",
      howToAct: "Cultivate reverence for your living spirit: spend time in nature, listen to birdsong, breathe fresh air, and feel the sacred vital spark pulsating in your veins."
    },
    {
      number: 8,
      title: "Chapter 8: Radiation, Minerals, and the Deep Time of the Earth",
      summary: "How radiometric dating unlocked the concept of 'Deep Time,' revealing that the earth's crust has been cycling elements for billions of years through tectonic heat, volcanic upheaval, and radioactive decay, concentrating precious minerals into hydrothermal veins.",
      poseidonLesson: "The gold and mineral veins you mine in Zimbabwe were formed through vast cycles of heat, pressure, and tectonic movement. Understand the immense patience of the earth: build your wealth with generational endurance.",
      howToAct: "Shift your business mindset from short-term flipping to generational asset building. Build an enterprise that will endure for 100 years."
    },
    {
      number: 9,
      title: "Chapter 9: The Dual Edge of Power: Radiance vs. Toxicity",
      summary: "The tragic history of early radium research: while radium offered incredible diagnostic and therapeutic possibilities, lack of boundaries and reckless overexposure poisoned early pioneers. Campos examines the necessity of containment, shielding, and measured restraint when handling colossal power.",
      poseidonLesson: "Great power without containment destroys its master. High capital, intense spiritual power, and personal influence must be held within iron boundaries of discipline, modesty, and containment.",
      howToAct: "Establish firm personal boundaries around your wealth and power: keep your financial reserves quiet, practice extreme privacy, and never flaunt your success."
    },
    {
      number: 10,
      title: "Chapter 10: Conclusion: The Secret of Life as Continuous Transmutation",
      summary: "Campos concludes that the true secret of life revealed by radium is that existence is not a static state of being, but a continuous, dynamic process of energetic transmutation, decay, rebirth, and eternal becoming.",
      poseidonLesson: "Life is never standing still: you are either actively transmuting upward into greater wisdom and power, or decaying into stagnation and regret. Choose continuous daily growth. Walk as a radiant sovereign.",
      howToAct: "Commit to never resting on yesterday's laurels. Treat every new sunrise as a fresh opportunity to learn, conquer, and elevate your kingdom."
    }
  ]
};

// Update books array
let updatedBooks = 0;
let newChaptersTotal = 0;

books.forEach((b) => {
  if (UPGRADED_CHAPTERS[b.id]) {
    const prev = (b.chapters || []).length;
    b.chapters = UPGRADED_CHAPTERS[b.id];
    updatedBooks++;
    newChaptersTotal += (b.chapters.length - prev);
    console.log(`[UPGRADE FULL] ${b.title}: ${prev} -> ${b.chapters.length} chapters`);
  }
});

// Update brain.books
if (Array.isArray(brain.books)) {
  brain.books.forEach((b) => {
    if (UPGRADED_CHAPTERS[b.id]) {
      b.chapters = UPGRADED_CHAPTERS[b.id];
    }
  });
}

// Sanitize everything to guarantee zero em dashes
function sanitizeObj(obj) {
  if (typeof obj === 'string') {
    return clean(obj);
  }
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObj);
  }
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) {
      obj[k] = sanitizeObj(obj[k]);
    }
  }
  return obj;
}

sanitizeObj(books);
sanitizeObj(brain.books);

fs.writeFileSync(ANCIENT_BOOKS_FILE, JSON.stringify(books, null, 2));
fs.writeFileSync(BRAIN_FILE, JSON.stringify(brain, null, 2));

console.log(`SUCCESS: Upgraded ${updatedBooks} ancient books with ${newChaptersTotal} new masterclasses.`);
let totalCh = 0;
books.forEach(b => totalCh += (b.chapters || []).length);
console.log(`Total chapters across all ${books.length} books is now: ${totalCh}`);

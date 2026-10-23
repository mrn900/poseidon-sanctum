import json, re

def clean(s):
    if not s:
        return ""
    s = s.replace("\u2014", ", ").replace("\u2013", ", ").replace("--", ", ")
    return s.strip()

books_part3 = []

# Book 5: The History of the Jews (Volume I) - Dean Henry Hart Milman (11 chapters / books)
milman_history_jews_chs = [
  (1, "Book 1: The Patriarchal Age: Abraham, Isaac, and Jacob in Canaan",
   "Dean Henry Hart Milman opens his monumental historical investigation with the origin of the Hebrew race. He examines Abraham's departure from Ur of the Chaldees, entering Canaan as an independent pastoral emir possessing immense herds, armed retainers, and an unshakeable monotheistic covenant. Milman analyzes the sacrifice of Isaac, Jacob's flight to Mesopotamia, the tribal confederacy of the twelve sons, and Joseph's elevation in Egypt.",
   "Abraham was not a primitive wanderer, but a powerful nomadic prince capable of routing four allied kings to rescue Lot. The patriarchal economy combined patriarchal judicial authority with pastoral mobility. By isolating themselves from the idolatrous urban vices of Canaan and Egypt, the patriarchs forged a distinct racial and theological identity that formed the foundation for national survival.",
   "Independence begins with the courage to abandon decaying imperial metropolises and pitch your tents in the wilderness under divine covenant. Cultivate personal sovereignty, build your own loyal retinue, and never sell your birthright for immediate gratification.",
   "1. Stand ready to walk away from comfortable corrupt systems to establish independent sovereign foundations.\n2. Maintain personal and familial discipline across generations through clear ethical codes and shared purpose.\n3. Build your internal capacity so that you negotiate with world leaders from a position of economic strength."),

  (2, "Book 2: Israel in Egypt: Bondage, Moses, and the Ten Plagues",
   "The four-century Egyptian sojourn, the rise of a new dynasty that 'knew not Joseph,' and the systematic enslavement of the Hebrews. Milman details the birth, adoption, and royal Egyptian education of Moses, his flight to the Midian desert, the revelation at the burning bush, and the cosmic legal confrontation with Pharaoh through the ten devastating plagues.",
   "The plagues of Egypt were not random disasters, but targeted strikes against the specific animal and elemental deities of the Egyptian pantheon. The Nile turned to blood, darkness covered the sun god Ra, and the death of the firstborn shattered Pharaoh's divine pretensions. Moses combined supreme prophetic authority with rigorous administrative skill to extract a nation of slaves.",
   "When institutions enslave and exploit your labor, do not assimilate into their corruption. Forty years in the quiet desert of Midian will forge your resolve until you can stand fearless before imperial tyrants and command your total release.",
   "1. Utilize periods of obscurity and exile to acquire the strategic skills needed to overthrow systemic oppression.\n2. Attack the psychological and ideological foundations of corrupt power structures rather than merely surface symptoms.\n3. Demand total, unconditional liberation for your enterprise and family; make zero compromises with Pharaoh."),

  (3, "Book 3: The Exodus and the Wilderness: Sinai, the Law, and the Tabernacle",
   "The military and logistical triumph of the Exodus through the Red Sea, followed by the giving of the Mosaic Law at Mount Sinai. Milman presents an exhaustive constitutional analysis of the Mosaic theocracy: the moral decalogue, the civil and criminal statutes, the hygienic and dietary laws, the agricultural land-release Sabbaths, and the architectural construction of the portable Tabernacle.",
   "Moses established a unique constitutional republic where God was the supreme sovereign, eliminating hereditary aristocracy while distributing land equally among every family. The sanitary and dietary codes prevented infectious pestilence in desert camps, while the cyclical Sabbath and Jubilee years prevented permanent debt servitude and monopolistic land concentration.",
   "An enduring civilization requires an unbreakable legal and ethical constitution. Equal land distribution, mandatory rest cycles, debt jubilees, and strict hygiene are the biological and economic prerequisites of long-term freedom.",
   "1. Establish foundational rules and operational governance that prevent internal corruption and permanent debt enslavement.\n2. Enforce strict hygiene, mental diet, and regular rest periods to maintain maximum group vitality in harsh environments.\n3. Construct portable, highly adaptable institutional structures (like the Tabernacle) that function anywhere on earth."),

  (4, "Book 4: The Conquest of Canaan: Joshua and the Partition of the Land",
   "The transition of military leadership to Joshua following the death of Moses on Mount Nebo. Milman details the tactical campaign of the conquest: the crossing of the Jordan, the psychological warfare and collapse of Jericho, the battle of Ai, the strategic deception of the Gibeonites, the catastrophic route of the Amorite kings at Beth-horon, and the territorial partition among the twelve tribes.",
   "Joshua conducted a brilliant military campaign using rapid interior line movements to split northern and southern Canaanite confederacies before they could unite. The miraculous hailstorm and the sun standing still over Gibeon cemented the theological lesson that cosmic forces fight alongside those who execute divine judgment with absolute obedience.",
   "Divide and conquer your adversaries before they form an overwhelming united front. Move with decisive speed, execute your plans with ruthless discipline, and trust that cosmic momentum aligns with righteous resolve.",
   "1. Strike quickly to disrupt opposing coalitions before they coordinate their resources against you.\n2. Never enter agreements carelessly; investigate potential allies with forensic scrutiny to avoid Gibeonite traps.\n3. Distribute wins and resources equitably among your team to cement lifelong organizational loyalty."),

  (5, "Book 5: The Period of the Judges: Tribal Confederacy and Deliverers",
   "The turbulent four-century era of the Hebrew confederacy under the Judges. Milman analyzes the recurring cycles of idolatrous assimilation, foreign conquest (Moabites, Midianites, Canaanites, Philistines), desperate repentance, and charismatic liberation through military judges: Othniel, Ehud, Deborah and Barak, Gideon, Jephthah, and Samson.",
   "Without a standing central army or king, the tribes relied on decentralized self-governance. When they remained faithful to the covenant, they were invincible; when they adopted surrounding pagan vices, their cohesion shattered and they fell under foreign vassalage. God raised up unconventional deliverers: Deborah's prophetic strategy, Gideon's elite 300 commandos, and Samson's lone-wolf guerilla strikes.",
   "Decentralized networks survive only through shared cultural discipline and moral purity. When you abandon your core principles, internal division and external subjugation follow instantly. Lean, specialized teams of 300 disciplined operators outperform bloated armies.",
   "1. Recognize that moral laxity and cultural drift are the primary causes of institutional decay and vulnerability.\n2. Keep your strike teams lean, agile, and spiritually aligned rather than burdening yourself with fearful masses.\n3. Leverage asymmetric, unconventional tactics when confronting heavily armored institutional opponents."),

  (6, "Book 6: The United Monarchy: Saul, David, and the Consolidation of Empire",
   "The transition from tribal confederacy to national monarchy under Samuel the prophet. Milman examines Saul's tragic reign, military valor, and mental deterioration, contrasted with the rise of David of Bethlehem: slaying Goliath, enduring hunted exile in the Judean caves, securing the kingship, capturing Jerusalem (the City of David), bringing up the Ark, and expanding imperial borders to the Euphrates.",
   "Saul represented charismatic physical prowess marred by insecure paranoia and disobedience. David represented spiritual resilience forged in solitary shepherding and brutal exile. Rather than assassinating Saul when opportunities arose, David respected institutional order, waiting for God's timing. Once seated on the throne, he established Jerusalem as the political and spiritual capital of the Middle East.",
   "Do not usurp authority through premature violence or shortcuts; let your years of being hunted and tested in the wilderness forge your kingship. Respect the divine timetable, and your kingdom will endure when paranoid tyrants collapse.",
   "1. Refuse to strike down your adversaries through dishonorable treachery; let their own paranoia and errors destroy them.\n2. Use your solitary wilderness seasons to master your weapons, write your psalms, and gather a band of loyal champions.\n3. Unify political administration and spiritual purpose around a central fortress of undeniable strength."),

  (7, "Book 7: Solomon's Reign: The Temple, Maritime Trade, and Imperial Splendor",
   "The golden age of Hebrew civilization under Solomon. Milman details the architectural construction and dedication of the first Temple of Jerusalem, the alliance with Hiram of Tyre, the establishment of the Red Sea maritime fleet at Ezion-geber trading with Ophir, the state visit of the Queen of Sheba, Solomon's encyclopedic wisdom, and the tragic slide into luxury, polygamy, and idolatry.",
   "Solomon transformed a warlike pastoral kingdom into a global commercial and intellectual superpower. By controlling key trade routes between Egypt, Mesopotamia, and Arabia, and partnering with Phoenician mariners, immense wealth poured into Jerusalem. However, the taxation required to fund architectural vanity and unbridled sensual indulgence sowed the seeds of national rebellion.",
   "Immense wealth, intellectual mastery, and architectural grandeur are hollow if they corrupt your foundational covenant. Luxury and compromise with pagan culture dissolve the very strength that built the empire.",
   "1. Expand your commercial networks globally, partnering with skilled specialists to dominate trade routes.\n2. Erect masterpieces of craftsmanship and institutional infrastructure that command international respect.\n3. Beware of sensual indulgence, excessive taxation, and ideological compromises that alienate your loyal core."),

  (8, "Book 8: The Divided Monarchy: Israel and Judah Under Foreign Threats",
   "The catastrophic schism following Solomon's death: Rehoboam's arrogant refusal to lighten taxes, the northern rebellion of the ten tribes under Jeroboam, and the establishment of two rival kingdoms: Israel (Samaria) and Judah (Jerusalem). Milman chronicles the ministry of Elijah and Elisha, the Baal conflicts, and the eventual annihilation of the Northern Kingdom by the Assyrian Empire in 722 BC.",
   "Arrogant leadership that ignores the grievances of the working populace destroys nations in a single day. Jeroboam set up golden calves at Dan and Bethel to prevent his subjects from worshiping in Jerusalem, anchoring his regime in cynical idolatry. The Northern Kingdom experienced endless coups and spiritual apostasy until the Assyrian war machine pulverized Samaria and deported the ten tribes into oblivion.",
   "Arrogant pride that dismisses the cries of your team will split your enterprise in two. Never build systems on cynical shortcuts or fake idols; an ungrounded house will be wiped off the map when geopolitical storms arrive.",
   "1. Listen to the counsel of experienced elders rather than rash, sycophantic peers when managing resources.\n2. Never introduce fraudulent shortcuts or synthetic idols to keep your followers from seeking authentic truth.\n3. Maintain constant preparedness against rising imperial competitors who feast on divided, squabbling factions."),

  (9, "Book 9: The Babylonian Captivity and Return Under the Persian Kings",
   "The tragic decline of the Kingdom of Judah, the prophetic warnings of Jeremiah, the siege and destruction of Jerusalem by Nebuchadnezzar in 586 BC, and the seventy-year exile in Babylon. Milman analyzes the preservation of Jewish law by the rivers of Babylon, Daniel's court influence, and the miraculous edict of Cyrus permitting the return under Zerubbabel and the rebuilding of the Second Temple.",
   "Babylon crushed the stone walls of Jerusalem and burned Solomon's Temple, but it could not destroy the written Law and prophetic consciousness of the people. In exile, synagogues were born, personal study replaced animal sacrifice, and the community emerged purified of idolatry. When the Persian Empire conquered Babylon, Cyrus financed the Jewish return, proving that exile was a refining crucible rather than the end.",
   "Hostile forces may level your physical headquarters and strip your external assets, but they cannot erase the sacred code inside your mind. Use every exile to refine your knowledge, and wait for the collapse of your captors.",
   "1. In times of catastrophe or displacement, focus on preserving your core intellectual and cultural assets.\n2. Shift from centralized external monuments to distributed networks of study and mutual support.\n3. Position your talent in the highest courts of your conquerors, turning imperial decrees to your advantage."),

  (10, "Book 10: The Maccabean Revolt: Resistance Against Seleucid Hellenization",
   "The epic struggle for religious and cultural liberty under the Seleucid Greek empire. Milman chronicles Antiochus Epiphanes' brutal campaign of forced Hellenization, desecrating the Temple with swine flesh and outlawing circumcision, sparking the holy rebellion of the aged priest Mattathias and his five sons, led by Judas Maccabaeus (The Hammer).",
   "When an empire demands the total obliteration of your sacred identity, passive submission is suicide. Judas Maccabaeus led a desperate guerilla resistance against overwhelming Greek phalanxes, winning shocking victories through tactical ambush, nighttime maneuvers, and unshakable faith. The cleansing of the Temple and rekindling of the holy Menorah instituted the eternal feast of Hanukkah.",
   "When tyrannical regimes attempt to outlaw your sacred way of life, pick up the hammer of righteous resistance. Guerilla agility, intimate knowledge of the terrain, and fearless faith can dismantle the proudest standing armies.",
   "1. Stand totally uncompromising when ideological enemies attempt to extinguish your spiritual and operational identity.\n2. Master asymmetric guerilla tactics, using rugged terrain and surprise night raids to neutralize massive opposing force.\n3. Celebrate and memorialize your hard-won victories (like Hanukkah) to keep the flame of courage alive for future generations."),

  (11, "Book 11: The Asmonean Dynasty to the Reign of Herod the Great",
   "The consolidation of independent Jewish sovereignty under the Hasmonean priest-kings, their subsequent civil wars, the intervention of the Roman Republic under Pompey the Great in 63 BC, and the rise of Herod the Great. Milman traces how the heroic Maccabean line degenerated into fratricidal intrigue, paving the way for Roman domination and Herod's tyrannical rebuilding of the grand Second Temple.",
   "The Hasmonean dynasty began with holy martyrdom and ended with poisoned civil war. By inviting the Roman legions to adjudicate internal family disputes, they surrendered their national independence. Herod the Great, an Idumean usurper of ruthless genius, murdered his own wife and sons while transforming Jerusalem into an architectural wonder of marble and gold on the eve of the Christian era.",
   "Inviting outside imperial powers to resolve internal quarrels is the death knell of independence. Maintain unity among your inner circle at all costs; fratricidal greed opens the city gates to foreign legions and bloody usurpers.",
   "1. Settle internal organizational disputes privately; never invite predatory outside regulators or litigators to mediate.\n2. Beware of lavish architectural displays that mask murderous inner corruption and illegitimacy.\n3. Remember that genuine sovereignty resides in moral righteousness, not in the bloody machinations of political tyrants.")
]

milman_history_jews_book = {
    "id": "book_milman_history_jews_vol1",
    "title": "The History of the Jews (Volume I)",
    "author": "Dean Henry Hart Milman, D.D.",
    "year": 1829,
    "category": "Gnostic & Sacred Relics",
    "pdfFile": "The History of the Jews Volume I - Henry Hart Milman.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "Dean Henry Hart Milman's landmark historical masterwork tracing the lineage, survival, politics, and divine preservation of the Jewish nation from the patriarchal wanderings of Abraham to the consolidation of Herod the Great. Milman was the first Western historian to contextualize biblical history with oriental archaeology, geopolitical realities, and economic structures, revealing how an unyielding covenant and rigorous legal code allowed a desert confederacy to outlast Pharaohs, Babylonian empires, Persian shahs, and Roman legions.",
    "corePrinciples": [
        "The covenant is an unshakeable institutional constitution; adherence to foundational law creates cultural immortality that outlasts global military empires.",
        "Pastoral simplicity in the desert wilderness preserves moral virility, while urban imperial decadence invites conquest and subjugation.",
        "The preservation of identity across centuries requires unbending dietary, educational, and spiritual boundary markers.",
        "Geopolitical vulnerability between rival superpowers (Egypt and Assyria, Ptolemies and Seleucids) necessitates strategic agility, fierce localized defense, and reliance on divine sovereignty."
    ],
    "tacticalLaws": [
        "Build an institutional culture whose core laws and values are memorized and practiced across multiple generations without compromise.",
        "When caught between colossal corporate or political powers, maintain your internal sovereign unity and wait for imperial rivals to exhaust themselves.",
        "Transform external exile and displacement into financial, intellectual, and organizational dominance through relentless discipline."
    ],
    "totalPages": 564,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in milman_history_jews_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    milman_history_jews_book["chapters"].append(ch)

books_part3.append(milman_history_jews_book)

# Book 6: The Physics and Physiology of Spiritualism - Dr. William A. Hammond (9 chapters)
hammond_spiritualism_chs = [
  (1, "Chapter 1: The Physiology of Nerve Force and Unconscious Muscular Action",
   "Dr. William A. Hammond, former Surgeon-General of the U.S. Army, lays the physiological groundwork for understanding alleged spiritual phenomena. He dissects the nature of nerve force, showing that the nervous system generates bio-electrical impulses that produce involuntary muscular movements (the ideo-motor principle) completely independent of the subject's conscious awareness or intent.",
   "Spiritualists mistake the involuntary twitching of their own muscles for external disembodied entities. When several individuals place their hands on a light table with the expectation that it will move, their unconscious muscular contractions synchronize in the direction of expectant thought. The table moves not by spirits, but by the accumulated bio-mechanical force of the operators' own nervous systems.",
   "Never attribute to supernatural spirits what can be cleanly explained by unconscious muscular contraction and biological reflexes. The human nervous system is capable of executing physical work without conscious awareness; know your own biological wiring.",
   "1. Test physical movements in meetings and negotiations for unconscious body language cues and nervous motor release.\n2. Realize that groups unconsciously pool their physical and nervous momentum toward shared expectations.\n3. Maintain conscious command of your musculature, eliminating nervous fidgeting, micro-twitches, and telltale leaks."),

  (2, "Chapter 2: Optical Illusions, Auditory Phantoms, and Sensory Deceptions",
   "The neurology of sensory deception. Hammond details how fatigue, diseased retinas, cerebral hyperemia, and optical refraction cause the brain to perceive phantom figures, spectral lights, and ethereal voices. He analyzes famous historical ghost sightings and mediumistic apparitions, demonstrating that subjective retinal images are repeatedly projected outward into empty space.",
   "The eye and ear are easily fooled when the brain's sensory processing centers are congested or exhausted. An optical illusion occurs when an external object is misinterpreted; a hallucination occurs when an internal memory or idea is projected outward with such sensory vividness that the subject believes it is physically present. In dark seance rooms, sensory deprivation accelerates these spectral projections.",
   "Your senses are biological instruments subject to fatigue, miscalibration, and optical tricks. Do not trust ghostly visions or mysterious sounds produced in dim rooms; demand full daylight, clear instrumentation, and repeatable empirical proof.",
   "1. Never make critical life or business decisions when physically exhausted, sleep-deprived, or in dark, suggestive settings.\n2. Verify unexpected visual or auditory anomalies with secondary objective recording instruments.\n3. Strip away emotional superstition and analyze strange phenomena through the optics of neurology and physics."),

  (3, "Chapter 3: Suggestion, Expectant Attention, and Collective Hallucination",
   "The psychological mechanics of expectant attention and mass contagion. Hammond demonstrates that when an audience intensely expects to see an apparition or hear a spirit rap, the threshold of sensory perception drops dramatically. A single suggestion from a confident medium triggers identical hallucinations across dozens of credulous observers simultaneously.",
   "Expectant attention transforms imagination into apparent physical reality. If twenty people sit in complete darkness, holding hands and expecting to see a glowing hand floating across the ceiling, the slight reflection of moonlight on a polished picture frame will be perceived by all of them as an angel's hand. Group emotion acts as a psychological amplifier, destroying individual critical judgment.",
   "Expectation creates perception. In crowds, emotional suggestion spreads like wildfire, causing otherwise rational individuals to hallucinate identical falsehoods. Stand apart from the mob, refuse to be swept along by expectant hysteria, and observe reality with cold objectivity.",
   "1. Guard yourself against mass groupthink and speculative frenzies driven by charismatic suggestibility.\n2. Recognize that when everyone in a room is expecting a specific outcome, their observations are hopelessly biased.\n3. Maintain independent psychological sovereignty by questioning every narrative that relies on emotional theatricality."),

  (4, "Chapter 4: Somnambulism and the Dual States of Consciousness",
   "A clinical exploration of natural and artificial somnambulism (sleepwalking and hypnotic trance). Hammond presents case studies of individuals who compose poetry, solve complex mathematical theorems, navigate treacherous rooftops, or commit complex acts while sound asleep, possessing zero waking memory of the events.",
   "The human brain possesses dual levels of consciousness. In somnambulism, the higher voluntary faculties are asleep while the automatic reflex centers of the cerebrum and basal ganglia function with heightened acuity. Mediums who believe they are channeled by ancient pharaohs or departed poets are actually in a state of self-induced somnambulism, dictating productions of their own dormant subconscious minds.",
   "The subconscious mind possesses astounding automatic creative faculties that awaken when the conscious ego steps aside. Do not mistake the poetic output of your own dormant neural circuits for ancient spirits; you are the author of your own subconscious revelations.",
   "1. Harness the automatic problem-solving power of your brain by setting difficult problems before sleeping.\n2. Distinguish between genuine conscious intentionality and automatic somnambulic habits in your daily life.\n3. Recognize that hypnotic and trance states can produce incredible feats without requiring supernatural intervention."),

  (5, "Chapter 5: Catalepsy, Trance States, and Hysterical Anaesthesia",
   "The medical pathology of catalepsy, trance, and hysterical insensibility. Hammond examines the rigid posturing, slowed respiration, waxy flexibility (flexibilitas cerea), and total insensibility to pain exhibited by religious ecstatics and spiritualist mediums, explaining the neuro-vascular constriction in the cerebral cortex that produces these phenomena.",
   "During cataleptic trances, subjects can have pins thrust into their flesh, withstand fire, or remain suspended between two chairs for hours without feeling pain or exhibiting muscle fatigue. These dramatic physical displays, traditionally celebrated as miraculous divine or demonic possessions, are neuro-pathological states of extreme inhibition of sensory nerve pathways.",
   "Extreme physical phenomena like immunity to pain or unnatural rigidity are physiological nervous states, not proofs of spiritual superiority or divine favor. Do not let physical theatrics bamboozle your intellectual judgment.",
   "1. Never accept physical pain tolerance, trance stiffness, or extreme theatrics as validation of divine authority.\n2. Study the physiological mechanisms of stress-induced anaesthesia to master pain management under physical duress.\n3. Remain grounded in analytical reality when confronted with bizarre human displays or sensational claims."),

  (6, "Chapter 6: Involuntary Cerebration and Automatic Mediumistic Writing",
   "The phenomenon of involuntary cerebration, where the cerebrum works out ideas, writes letters, and formulates plans without the conscious intervention of the ego. Hammond analyzes planchette writing, automatic slate-writing, and mediumistic poetry, demonstrating that the vocabulary, grammatical style, and historical knowledge never exceed what the medium previously absorbed in waking life.",
   "The brain continually registers impressions that escape conscious memory. Decades later, during automatic writing, these forgotten impressions are surfaced by involuntary cerebration. The medium genuinely believes an outside spirit is directing their hand, yet textual analysis reveals the handwriting, spelling idiosyncrasies, and linguistic quirks of the medium's own subconscious storehouse.",
   "Your mind is a vast sponge that records millions of details your conscious memory has forgotten. Automatic writing and spontaneous inspirations are simply the resurfacing of these buried impressions; respect your brain's memory bank, but do not worship it as an alien oracle.",
   "1. Feed your subconscious mind daily with high-quality literature, technical data, and strategic wisdom.\n2. Analyze supposed psychic communications with forensic textual scrutiny to reveal their mundane origins.\n3. Trust your intuitive flashes as the lightning-fast processing of your own brain's accumulated experience."),

  (7, "Chapter 7: The Mechanics of Sleight of Hand and Fraudulent Spiritualism",
   "A forensic expose of professional mediumship tricks, fraudulent apparatus, and conjuring techniques. Hammond details the confederates, hidden threads, double slates, hollow furniture, phosphoric oil, and mechanical gadgets used by renowned spiritualists (including the Davenport Brothers and Henry Slade) to fabricate physical manifestations.",
   "The history of modern spiritualism is stained with deliberate fraud. Prestidigitators like Harry Houdini and Robert-Houdin repeatedly duplicated every mediumistic 'miracle' under identical conditions using simple sleight of hand. Mediums deliberately demand darkness, prohibit close inspection, and exploit the grief of bereaved families to fleece their followers.",
   "Where darkness, money, and emotional grief intersect, fraud is virtually guaranteed. Always inspect the mechanical staging, examine the lighting, follow the money trail, and consult professional illusionists before declaring an event supernatural.",
   "1. Demand transparent lighting, independent witnesses, and rigorous verification in any extraordinary claim.\n2. Understand that professional illusionists and fraudsters exploit psychological blind spots rather than physical magic.\n3. Protect grieving or emotionally vulnerable associates from predatory spiritual charlatans who prey on loss."),

  (8, "Chapter 8: Physical Phenomena: Table-Turning, Levitations, and Spirit Rappings",
   "Hammond's experimental investigations into table-turning, rappings, and alleged levitations. He reconstructs the laboratory tests of Michael Faraday (using friction rollers to prove operators pushed tables involuntarily) and his own clinical experiments proving that spirit rappings are produced by snapping the tendons of the peroneus longus or knee joints.",
   "Spirit rappings were scientifically proven by Dr. Hammond and the Medical Society of New York to be produced by the snapping of tendons against the tibia or ankle bones, done voluntarily by mediums without visible body movement. Faraday's simple apparatus of stacked cardboard discs proved that table-turning operators exerted muscular pressure in the direction of motion before the table moved, definitively debunking spirit agency.",
   "Rigorous experimental design cuts through centuries of mystical fog like a razor. A single sheet of paper, an indicator lever, or an acoustic sensor can expose the physical mechanism behind the most awe-inspiring occult spectacle.",
   "1. Apply Faraday's method: introduce simple mechanical indicators to measure the true physical origin of any force.\n2. Dissect biological sound generation: crackling joints, snapping tendons, and ventriloquism mimic acoustic phenomena.\n3. Rely on measurable, empirical evidence rather than subjective testimony when evaluating claims."),

  (9, "Chapter 9: The Discerning Intellect: Deceivers, Deceived, and Objective Reality",
   "The final philosophical and medical synthesis: dividing the spiritualist movement into two camps, the deliberate deceivers and the credulous deceived. Hammond issues a clarion call for intellectual discipline, scientific skepticism, and psychological self-possession, urging the sovereign mind to cultivate objective discernment in an age of emotional superstition.",
   "Humanity has an unfortunate thirst for the marvelous that blinds reason. The sincere seeker of truth must possess the courage to say: 'I do not know, but I will investigate by natural law.' True enlightenment does not flee from mystery, but illuminates it with the unbending torch of scientific inquiry, neurophysiological understanding, and intellectual integrity.",
   "Cultivate a sovereign, unshakeable intellect that refuses to bow to superstitious panic or theatrical deception. Master the laws of physiology, physics, and human nature, and you will walk through the world immune to charlatans, anchored in eternal truth.",
   "1. Categorize ambiguous claims swiftly: determine whether you are dealing with a deliberate fraud or an honest dupe.\n2. Never trade objective reality and rigorous scientific investigation for comforting emotional fantasies.\n3. Make intellectual sovereignty and uncompromised discernment the twin pillars of your worldview.")
]

hammond_spiritualism_book = {
    "id": "book_hammond_physics_spiritualism",
    "title": "The Physics and Physiology of Spiritualism",
    "author": "Dr. William A. Hammond, M.D.",
    "year": 1871,
    "category": "Cognitive Warfare & Psychology",
    "pdfFile": "The Physics and Physiology of Spiritualism - William A Hammond.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "Dr. William A. Hammond, former Surgeon-General of the United States Army, presents a clinical, neurophysiological, and experimental examination of spiritualistic phenomena, table-turning, mediumistic trances, somnambulism, and apparitions. Hammond separates genuine unconscious neuromuscular action, sensory illusions, and catalepsy from deliberate fraud and prestidigitation, providing the sovereign investigator with a discerning lens to distinguish mental projection from physical reality.",
    "corePrinciples": [
        "Unconscious muscular action (the ideo-motor reflex) moves tables, pendulums, and planchettes without the conscious awareness of the operator.",
        "The brain is capable of involuntary cerebration; complex thoughts, writing, and speeches can be produced while the conscious ego is dormant or dissociated.",
        "Sensory illusions and hallucinations occur when diseased or fatigued brain centers mistake internal memory projections for external sensory impressions.",
        "Mediumistic deception flourishes where emotional grief, credulity, and sensory deprivation lower the threshold of critical scrutiny."
    ],
    "tacticalLaws": [
        "Before attributing mysterious physical movements or communications to external discarnate spirits, test for involuntary neuromuscular action and subconscious projection.",
        "Guard your senses against emotional manipulation and prestidigitation; inspect the mechanical apparatus, lighting, and financial incentives of any claimant.",
        "Harness the power of involuntary cerebration by seeding your subconscious mind with high-priority problems before sleep, harvesting solutions upon waking."
    ],
    "totalPages": 98,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in hammond_spiritualism_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    hammond_spiritualism_book["chapters"].append(ch)

books_part3.append(hammond_spiritualism_book)

with open("/tmp/books_part3.json", "w") as f:
    json.dump(books_part3, f, indent=2)

print(f"Saved part 3 with {len(books_part3)} books: Milman History of Jews ({len(milman_history_jews_book['chapters'])} chs), Hammond Spiritualism ({len(hammond_spiritualism_book['chapters'])} chs)")

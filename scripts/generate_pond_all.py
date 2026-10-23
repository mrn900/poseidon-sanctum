import json, re

def clean(s):
    if not s:
        return ""
    res = re.sub(r'[\u2014\u2013]', ', ', str(s))
    res = res.replace(' -- ', ', ').replace('--', ', ')
    return res.strip()

raw_convs = [
  (1, "Do We Need a Bible?",
   "Human reason alone is insufficient to discover God or determine man's immortal destiny. While the book of nature proclaims the eternal power and Godhead, it offers no pardon for sin, no steady ethical anchor, and no certain revelation of the afterlife. A written, immutable revelation is essential to rescue humanity from idolatry and moral blindness.",
   "Universal desire for further light. Nature versus revelation. The light of nature in ancient pagan nations proved insufficient, leading to moral perversion and spiritual confusion. Revelation was originally universal but lost through apostasy, requiring a fixed written record.",
   "Nature reveals the power of the Creator, but revelation discloses His moral character and sovereign will. If you rely solely on natural instinct without divine law, you become vulnerable to drift, pride, and corruption. The word is an unshakeable compass in a world of shifting opinions.",
   "1. Establish a daily sacred study routine where you ground your mind in timeless scripture before engaging with worldly noise.\n2. When confronted with complex moral or business dilemmas, test every proposition against immutable spiritual principles rather than temporary expediency.\n3. Train your discernment to distinguish between natural human impulses and higher divine directives."),

  (2, "What Belongs to the Bible?",
   "An exhaustive historical analysis of the canon of the Old and New Testaments. Dr. Pond demonstrates that the 39 books of the Hebrew Bible were universally accepted by ancient Jews and confirmed by Christ, whereas the Apocrypha lacked prophetic inspiration, contained factual contradictions, and was only late accepted by Rome at the Council of Trent.",
   "Examination of the ancient Hebrew manuscripts, the work of Ezra in collecting the canon, the Septuagint translation, the testimony of Josephus, the Council of Laodicea, and the internal harmony of inspired books.",
   "Discernment is the first duty of a king. You must know what is pure gold and what is gilded lead. In spiritual doctrine and worldly alliances alike, guard against apocryphal additions, flattering whispers, and corrupted covenants.",
   "1. Audit every source of advice, mentorship, or influence in your life and discard unverified opinions that lack structural integrity.\n2. Demand primary evidence and historical consistency before committing resources to any venture.\n3. Keep your core operating principles strictly bounded, allowing no spurious compromises to dilute your sovereignty."),

  (3, "By Whom and When Were the Books Written?",
   "A defense of the chronological authenticity and authorship of the sacred texts against rationalist skepticism. The historical convergence of external records, ancient coins, monumental inscriptions, and eyewitness details confirms that Moses, David, the prophets, the evangelists, and the apostles authored the books bearing their names at the designated times.",
   "Investigation into the Pentateuch of Moses, historical books of Kings and Chronicles, prophetic scrolls, Gospels, and Epistles. Internal style and external attestation by ancient historians refute skeptical late-dating theories.",
   "Truth leaves unmistakable physical and historical tracks. The fabricated works of pretenders crumble under scrutiny, but genuine testimony withstands centuries of adversarial cross-examination. Stand only on what is authentic.",
   "1. Document the pivotal milestones and agreements of your enterprise with meticulous dates, names, and witnessed records.\n2. Expose fraudulent claims by checking whether the internal details match external verifiable reality.\n3. Build your life and empire upon documented truth rather than vague folklore or rumors."),

  (4, "Is the Bible True?",
   "The historical veracity of the Bible confirmed by contemporary circulation, adversarial verification, profane history, and living customs. The biblical writers recorded their accounts in the presence of bitter enemies who possessed both the power and motivation to refute them if false, yet could not deny the public reality of the events.",
   "Analysis of public miracles, national monuments, Passover rites, and Roman historical archives that confirm biblical events. The blood of martyrs and the endurance of Jewish traditions testify to historic truth.",
   "When your deeds and words are anchored in absolute truth, even your fiercest adversaries become unwitting witnesses to your power. Live and execute in such an undeniable manner that even hostile critics cannot deny your accomplishments.",
   "1. Operate with open, undeniable competence in your mining, commerce, and spiritual leadership so no enemy can falsify your record.\n2. When slandered, do not panic or over-explain, let the physical fruits of your labor silence detractors.\n3. Cultivate witness equity by honoring every promise you make with precision."),

  (5, "Are the Scriptures from God?",
   "The twin pillars of divine authority: miracles and prophecy. A miracle is a supernatural suspension or transcendence of natural laws wrought by divine power, serving as Heaven's public seal. Prophecy is the detailed prediction of contingent future events centuries beforehand, impossible to human foresight or conjecture.",
   "Detailed scrutiny of the destruction of Tyre, Babylon, Nineveh, and the dispersion of the Jews as indisputable prophecies fulfilled. Nature of miracles distinguished from magic and occult illusions.",
   "A genuine mandate from Heaven is accompanied by tangible power and prophetic precision. Do not follow leaders who possess empty rhetoric but zero transformative force. Cultivate both internal spiritual power and long-range strategic vision.",
   "1. Look for fruit and supernatural confirmation before placing trust in any spiritual teacher or business strategist.\n2. Develop foresight by studying long-term macro cycles and recognizing prophetic patterns in culture and industry.\n3. Seek divine backing for your major endeavors through humble prayer and dedicated spiritual consecration."),

  (6, "The Scriptures Inspired and Infallible",
   "The critical distinction between revelation (the communication of new truth) and inspiration (the divine actuation and oversight that ensures an infallible record). While biblical authors retained their distinct personalities, literary styles, and vocabularies, they were moved by the Holy Spirit so that their record remains the inerrant word of God.",
   "Promise of inspiration given to the prophets and apostles. Resolution of alleged contradictions, translational variations, and historical objections. Inerrancy of the original autographs.",
   "True leadership requires you to align your personal expression with divine order. Your individuality is not erased by discipline; rather, your unique voice becomes a sharp instrument when submitted to divine wisdom. Speak and write with sovereign clarity.",
   "1. Speak words that carry weight, conviction, and absolute dependability, avoiding casual carelessness or reckless chatter.\n2. When drafting directives or communications for your team, ensure clarity, accuracy, and moral authority.\n3. Submit your ambitions to higher spiritual inspection so that your actions reflect divine purpose."),

  (7, "The Creation",
   "The Mosaic cosmogenesis harmonized with the discoveries of geology. 'In the beginning' refers to the primordial creation of matter ex nihilo, followed by long preparatory ages represented by the creative days. The narrative outlines the progressive emergence of light, atmosphere, dry land, vegetation, animal life, and finally man.",
   "Exposition of Genesis 1. Creation of heaven and earth. Geological strata and revolutions. Emergence of the sun and moon as timekeepers on Day 4. The sacred Sabbath rest instituted as a perpetual memorial.",
   "Creation is orderly, deliberate, and hierarchical. Chaos is never mastered in an instant; it is subdued step by step, separating light from darkness and laying solid foundations before erecting the crown. Approach your life and projects with patient architectural precision.",
   "1. Break large, chaotic challenges into disciplined, sequential phases, completing foundational work before advancing.\n2. Separate clarity from confusion in your mind every morning, establishing mental order before daily execution.\n3. Respect the natural timeline of growth, building enduring wealth rather than chasing reckless shortcuts."),

  (8, "The Garden of Eden",
   "The geographic location and spiritual architecture of Eden. Eden was a literal terrestrial sanctuary watered by four rivers (Tigris, Euphrates, Pishon, Gihon). Man was placed therein not for idle leisure, but to dress and keep it. The Tree of Life offered sustained vitality, while the Tree of the Knowledge of Good and Evil served as the moral test of obedience.",
   "Physical geography of Eden in Armenia and Mesopotamia. The symbolic and sacramental nature of the two trees. Man's original state of innocence, moral maturity, and direct communion with God.",
   "Even in paradise, work and stewardship are necessary for royal dignity. A kingdom without boundaries or moral tests falls into corruption. Value purposeful labor and recognize that every privilege carries a corresponding responsibility.",
   "1. Treat your workplace and home as sacred sanctuaries to be cultivated, protected, and kept in order.\n2. Recognize tests of character in small daily choices before greater responsibilities are entrusted to you.\n3. Never equate wealth with idleness; the highest purpose of abundance is creative and righteous stewardship."),

  (9, "The Original Sin",
   "The psychology of the Fall and the nature of moral agency. Adam and Eve were created with free will and full moral capacity. The serpent's assault bypassed brute force, employing subtle questioning of God's word, appealing to physical appetite, aesthetic beauty, and intellectual pride. The immediate result was spiritual death, shame, and fractured fellowship.",
   "The serpent identified as the instrument of Satan. The delay of physical death and the introduction of spiritual separation. The curse on the serpent, the woman, and the ground. The protoevangelium promise in Genesis 3:15.",
   "Temptation never begins with an open demand for rebellion; it begins with subtle compromises and questions about your boundaries. When an advisor or temptress appeals to your vanity and urges you to violate your deepest vows, the trap is already sprung.",
   "1. Identify the subtle compromises in your life that masquerade as innocent shortcuts or intellectual liberties.\n2. Guard your five senses against toxic stimulation that undermines your spiritual clarity and self-discipline.\n3. When you make an error, acknowledge it immediately with total ownership rather than blaming external circumstances."),

  (10, "Cain and Abel",
   "The origin of sacrificial worship and the roots of religious envy. Abel offered the firstlings of his flock in faith, acknowledging his guilt and pointing forward to the blood of the Lamb. Cain brought the fruit of the ground in self-righteous presumption. When God accepted Abel, Cain's wounded pride erupted into fratricide.",
   "The institution of animal sacrifice by divine command. Cain's sullen rage and God's merciful warning. The murder in the field, the curse of the fugitive, and the founding of the city of Enoch by Cain's line.",
   "Envy is the fatal cancer of mediocre minds. When someone cannot match your spiritual elevation or worldly success, their instinct is often to tear you down. Beware of those who offer cheap imitations and resent your dedication to excellence.",
   "1. Examine the posture of your heart: offer your finest efforts and highest sacrifices rather than token leftovers.\n2. Recognize hidden envy in peers or associates who sulk when you are praised or promoted.\n3. Never allow rejection or failure to curdle into bitterness; use constructive feedback to refine your craft."),

  (11, "The Deluge",
   "The universal moral corruption of the antediluvian world and the catastrophic judgment of the Flood. Dr. Pond examines the dimensions, engineering, and capacity of the Ark, the geological evidences of marine deposits across high mountain summits, and the traditions of a universal flood preserved across every continent.",
   "The building of the Ark over 120 years of prophetic warning. Noah's obedience in the face of mockery. The breaking up of the fountains of the great deep and the windows of heaven opened. Preservation of animal kinds and the renewal of the earth.",
   "When society decays into universal mockery and hedonism, the sovereign man must construct his ark of righteousness in advance. Prepare for systemic economic or social storms while the skies are still clear, unbothered by the ridicule of the blind.",
   "1. Build practical financial, spiritual, and operational reserves before crises strike, ignoring the apathy of the crowd.\n2. Stand resolute in your moral standards even when everyone around you conforms to prevailing decadence.\n3. Protect and shelter your family, core team, and sacred vision within an impenetrable fortress of discipline."),

  (12, "Events Following the Deluge",
   "The establishment of the Noahic covenant, the first dietary concession of animal flesh, the institution of capital punishment for murder, and the rainbow as a perpetual covenant token. The subsequent rebellion at Babel, the prideful attempt to storm heaven, and the resulting confusion of human tongues.",
   "Noah's altar of sacrifice and God's promise that seedtime and harvest shall not cease. The curse of Canaan. The plains of Shinar, Nimrod's kingdom, the tower of Babel, and the sovereign fracturing of language to restrain concentrated human pride.",
   "Concentrated human arrogance inevitably invites divine scattering. Whenever power consolidates without righteousness, tyranny emerges. Establish your projects on humble alignment with divine laws rather than monument-building ego.",
   "1. Guard against personal empire-building fueled by vanity, make sure every expansion serves a higher moral mandate.\n2. When facing an overwhelming conspiracy or hostile monopoly, recognize that internal linguistic and factional divisions will naturally dismantle it.\n3. Respect sacred covenants and treat life with reverent sanctity, knowing blood cries out from the ground."),

  (13, "Origin of Nations",
   "The ethnological distribution of mankind from the three sons of Noah as recorded in Genesis 10. Japheth populated the isles of the Gentiles, Europe, and northern Asia; Shem gave birth to the Semitic peoples, custodians of the true religion; Ham founded Egypt, Canaan, Babylon, and Ethiopia, pioneering early architecture, astronomy, and commerce.",
   "Comparative analysis of ancient genealogical tables, philological roots, and archaeological excavations. The rise of early empires, the dispersion of clans according to their tongues, and the providential preservation of the messianic line.",
   "Every great civilization rises from a spiritual root and falls when that root withers. Understand the cultural lineages, generational temperaments, and historical currents of the people you lead and trade with. Wisdom knows the soil before planting seed.",
   "1. Study the deep cultural and historical backgrounds of regions where you operate, aligning your negotiations with local realities.\n2. Honor the spiritual heritage of your forebears while avoiding the ancestral curses that bound them.\n3. Direct the resources of modern commerce toward the preservation of sacred wisdom and generational stability."),

  (14, "Abraham to His Separation from Lot",
   "The sovereign call of Abram out of Ur of the Chaldees, abandoning ancestral idolatry to walk into the unseen land of promise. Dr. Pond traces Abraham's caravan through Haran and Damascus into Canaan, his famine-driven lapse of faith in Egypt regarding Sarah, and his magnanimous generosity in granting Lot the first choice of the fertile Jordan plain.",
   "The two divine calls of Abram. The trek into the hill country of Bethel. The rebuke of Pharaoh over Sarah. The quarrel between the herdsmen of Abram and Lot, and Abram's royal refusal to contest territory with a brother.",
   "A true king never fights over scraps. When smaller men squabble over immediate turf, the sovereign offers them first choice, knowing the eternal promise of God guarantees his dominion. Generosity is the ultimate flex of abundant confidence.",
   "1. Resolve petty property or territorial disputes with associates by taking the high road of generous concession.\n2. Never employ deceit or cowardly compromise to protect your enterprise under pressure, trust God to guard your honor.\n3. Cultivate the willingness to step out into uncharted frontiers when the divine call sounds in your soul."),

  (15, "Abraham to the Church in His Family",
   "The martial prowess and spiritual elevation of Abraham. When the four eastern kings sack Sodom and kidnap Lot, Abraham mobilizes 318 trained servants, routs the imperial armies in a midnight strike, and rescues the captives. Returning victorious, he refuses the tainted plunder of Sodom and tithes to Melchizedek, priest of the Most High God.",
   "The raid of Chedorlaomer. Abraham's tactical pursuit unto Dan. The mysterious apparition of Melchizedek, king of Salem, bringing bread and wine. The establishment of the covenant of circumcision in Abraham's household.",
   "True spiritual consecration does not make a man weak; it makes him a ferocious protector of his people. Master both tactical combat and sacred tithing. Refuse to let worldly kings say, 'I have made you rich.'",
   "1. Train your household and trusted executives to be spiritually devout and tactically capable of rapid defense.\n2. Reject blood-money, corrupted contracts, or unholy investment capital that would compromise your moral autonomy.\n3. Acknowledge spiritual authority higher than your own, honoring divine order with your tithes and public reverence."),

  (16, "Abraham to His Death",
   "The destruction of Sodom and Gomorrah, Abraham's bold intercession, the birth of Isaac in extreme old age, the casting out of Ishmael, and the supreme trial on Mount Moriah where Abraham was commanded to offer his only son. The death and burial of Sarah in the cave of Machpelah, and Abraham's final testament.",
   "The theophany of the three angels at Mamre. The brimstone judgment on the cities of the plain. Lot's wife turned to a pillar of salt. The three-day journey to Moriah, the bound altar, the ram caught in the thicket, and Jehovah-Jireh.",
   "The ultimate test of faith is whether you love the Giver more than the gift. When you are willing to lay your most cherished vision, project, or blessing on the altar in obedience, God restores it to you with an imperial covenant that echoes through eternity.",
   "1. When God calls you to surrender control of a treasured ambition, release it with unwavering trust in His provision.\n2. Intercede boldly for your family, city, and people, standing in the gap against destructive judgments.\n3. Secure clean, undisputed title deeds for your foundational assets, as Abraham did with the cave of Machpelah."),

  (17, "Reflections on the Life of Abraham",
   "A philosophical and theological synthesis of Abraham's character as the Father of the Faithful and the Friend of God. His life was defined by prompt obedience, unwavering trust in divine promises against physical impossibilities, exemplary domestic piety, and unmatched hospitality.",
   "Analysis of Abraham's justification by faith as expounded by Paul and James. His occasional lapses examined as proof of biblical honesty. His standing across Judaism, Christianity, and Islam as a towering spiritual archetype.",
   "Faith is not passive intellectual agreement; it is aggressive, obedient forward movement under divine orders. A man who walks with God needs no external crutches. His word becomes his bond, his tent becomes a sanctuary, and his name is preserved forever.",
   "1. Cultivate instantaneous obedience: when clear spiritual convictions land in your conscience, act without procrastinating.\n2. Maintain consistent prayer and ethical integrity within your private household, for an empire built on a broken home will collapse.\n3. Extend generous hospitality to travelers, strangers, and wise counselors, for thereby some have entertained angels."),

  (18, "Isaac to His Death",
   "The quiet, meditative life of Isaac, the son of promise. Dr. Pond explores Isaac's contemplative character walking in the fields at eventide, the miraculous procurement of Rebekah by Eliezer's prayerful mission, Isaac's perseverance in reopening the wells of his father despite Philistine hostility, and his blessing of Jacob and Esau.",
   "The prayer of Eliezer at the well of Nahor. Isaac's forty years of monogamous devotion. The disputes at the wells of Esek and Sitnah, culminating in Rehoboth ('the Lord hath made room for us'). The covenant of peace with Abimelech at Beersheba.",
   "You do not always need loud theatrics to conquer; consistent, peaceful perseverance and reopening ancient wells of ancestral wisdom can outlast all opposition. When enemies contend for your wells, dig another until they come seeking your favor.",
   "1. Prioritize quiet contemplative walks and meditation, allowing your spirit to receive divine impressions away from noise.\n2. Reclaim proven, time-tested practices and foundational wisdom that past generations abandoned or allowed to clog with dirt.\n3. Respond to petty bureaucratic or commercial harassment by doubling down on productive work until God makes room for you."),

  (19, "Jacob and Esau",
   "The profound contrast between the spiritual discernment of Jacob and the sensual immediacy of Esau. Esau despiseth his birthright for a single bowl of red pottage, prioritizing temporary physical appetite over generational priesthood. Jacob's cunning acquisition of the blessing, his exile to Padan-aram, the ladder to heaven at Bethel, and his transformation at Peniel.",
   "The selling of the birthright. Isaac's trembling when the deception is discovered. The night vision of angels ascending and descending the ladder at Luz. Jacob's twenty years of servitude under Laban. The wrestling with the angel until daybreak.",
   "Never sacrifice eternal destiny on the altar of immediate sensory indulgence. A bowl of soup satisfies for an hour, but the birthright governs centuries. Strive through the dark night of wrestling until your natural supplanting cunning is broken and you receive the prince's crown.",
   "1. Starve the impulse for instant gratification: never trade long-term equity or spiritual authority for temporary pleasures.\n2. Welcome the spiritual wrestling matches of life, refusing to let go until the blessing and identity transformation are locked in.\n3. Transition from Jacob the scheming survivor to Israel the prince who has power with God and men."),

  (20, "Jacob and His Family until Egypt",
   "The domestic strife, grief, and providential guidance that shaped the twelve patriarchs. The bitter envy of Joseph's brothers, the coat of many colors, the dreams of sheaves and stars, Joseph cast into the pit and sold into Egyptian slavery, his righteous resistance to Potiphar's wife, his imprisonment, and his sudden exaltation to prime minister.",
   "The coat dipped in goat's blood. Judah's compromised character redeemed. Joseph interpreting the dreams of the baker and butler, and Pharaoh's dreams of seven fat and lean kine. Joseph storing grain and revealing himself to his terrified brethren.",
   "Betrayal by family and wrongful imprisonment are often the secret preparatory furnaces of God. If you maintain moral purity in the bedchamber and integrity in the prison, Heaven will elevate you from the dungeon to the palace in a single day.",
   "1. Maintain unyielding sexual and financial integrity when nobody is watching, especially when tempted in secret.\n2. Interpret the signs, economic dreams, and macro cycles of your era, positioning your enterprise as the indispensable provider in times of famine.\n3. Forgive those who wronged you in past seasons, knowing God orchestrated the adversity to position you for imperial deliverance.")
]

print(f"Generated {len(raw_convs)} initial chapters in script.")

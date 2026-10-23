import json, re

def clean(s):
    if not s:
        return ""
    res = re.sub(r'[\u2014\u2013]', ', ', str(s))
    res = res.replace(' -- ', ', ').replace('--', ', ')
    return res.strip()

# Load the first 20
from generate_pond_all import raw_convs

more_convs = [
  (21, "Jacob and Joseph to Their Death",
   "The final patriarchal blessings in Goshen and the deaths of Jacob and Joseph. Jacob blesses the sons of Joseph, deliberately crossing his hands to set Ephraim before Manasseh, then delivers the poetic prophecies concerning the twelve tribes, naming Judah the royal sceptre until Shiloh comes. Joseph makes his brethren swear to carry his bones out of Egypt to Canaan.",
   "Jacob's adoption of Ephraim and Manasseh. The crossing of hands. The prophetic poem of Genesis 49. The grand embalming and state funeral at the Cave of Machpelah. Joseph's peaceful end at 110 years, his coffin preserved as a token of future deliverance.",
   "A true patriarch sees beyond his immediate horizon, planting generational flags decades in advance. Direct your blessings with spiritual discernment rather than physical favoritism. Ensure that your bones and legacy reside in your true spiritual homeland.",
   "1. Formulate a multi-generational estate and spiritual succession plan that establishes righteous order for your descendants.\n2. In evaluating successors, look past birth order or outward prestige to identify spiritual maturity and leadership capacity.\n3. Keep your heart anchored in your true calling, refusing to settle permanently in comfortable worldly exile."),

  (22, "Moses until His Call into Egypt",
   "The providential preservation and education of Moses. Born under Pharaoh's murderous decree to drown male Hebrew infants, Moses is hidden in an ark of bulrushes by the Nile, adopted by Pharaoh's daughter, and trained in all the esoteric wisdom of Egypt. At forty, his premature attempt at violent deliverance forces him into a forty-year desert exile in Midian, until the theophany of the Burning Bush.",
   "Jochebed's faith. The princess bathing by the river. Moses' palace education in letters, statecraft, and military campaigns. The slaying of the Egyptian taskmaster. The shepherd's life at Jethro's tents. The fire that burned without consuming the bush at Horeb.",
   "Divine timing cannot be hurried by human rashness. Forty years in the quiet desert furnace is often required to break reliance on worldly prestige and instill true humility before the staff of sovereign power is placed in your hands.",
   "1. Embrace seasons of obscurity and quiet preparation as essential training grounds for your highest calling.\n2. Never attempt to force a spiritual breakthrough through reckless, impulsive violence or unlawful means.\n3. When God speaks in the midst of daily labor, remove the shoes of personal pride and accept your royal commission."),

  (23, "The Plagues of Egypt",
   "The dramatic confrontation between Moses and Pharaoh, pitting the power of Jehovah against the entire pantheon of Egyptian gods. Each plague systematically targeted a specific Egyptian deity: the Nile turned to blood, frogs, lice, flies, murrain on livestock, boils, hail and fire, locusts, three days of supernatural darkness, and finally the death of the firstborn.",
   "The rod of Moses turned into a serpent devouring the magicians' rods. The hardening of Pharaoh's heart under repeated mercies and judgments. The distinction drawn between Egypt and the land of Goshen, where light and protection dwelled.",
   "When false powers and tyrannical systems refuse to release God's people, divine judgments dismantle their economic and spiritual pillars systematically. Walk into contested arenas with absolute spiritual authority, knowing that worldly sorcery is swallowed whole by divine reality.",
   "1. Stand tall before institutional intimidation, knowing worldly power cannot withstand divine judgment.\n2. In seasons of national or economic plague, establish spiritual hedges around your dwelling like the light in Goshen.\n3. Recognize that pride and repeated resistance to divine warnings will harden a competitor's heart toward ultimate ruin."),

  (24, "The Deliverance of the People",
   "The institution of the Passover and the miraculous passage of the Red Sea. The blood of the unblemished lamb applied to the doorposts shielded the Hebrew homes from the destroying angel. Pharaoh releases Israel, then pursues with his elite chariots, trapping them against the sea. Moses stretches out his rod: the waters divide, Israel passes on dry ground, and the Egyptian host is drowned.",
   "The roasted lamb, bitter herbs, and unleavened bread eaten in haste with loins girded. The pillar of cloud by day and fire by night. The panic at Pi-hahiroth. Moses' cry: 'Stand still, and see the salvation of the Lord.' The song of Moses and Miriam at the sea.",
   "When you are completely trapped with the sea before you and the enemy's army behind you, do not surrender to despair. Stand still, quiet the internal panic, and watch God split the impassable obstacle into a highway of deliverance.",
   "1. Apply the spiritual shield of divine protection over your household and enterprise through regular prayer and consecration.\n2. When backed into an inescapable corner, refuse to panic; hold your ground and wait for divine strategic direction.\n3. Keep your pack light and your loins girded, ready to move instantly when the command to advance is given."),

  (25, "From the Red Sea to Sinai",
   "The desert march from the Red Sea to the foot of Mount Sinai. The journey tested the faith of Israel through immediate physical privations: the bitter waters of Marah sweetened by a cast tree, the miraculous provision of morning manna and evening quails, the water bursting from the smitten rock at Rephidim, the defensive victory over Amalek while Moses held up his hands, and Jethro's wise counsel on judicial delegation.",
   "The murmuring of the mixed multitude for Egyptian leeks and garlic. The pot of manna preserved in the sanctuary. Aaron and Hur holding up Moses' weary arms until the sun went down. Jethro's organization of rulers of thousands, hundreds, fifties, and tens.",
   "Even after miraculous deliverance, daily sustenance requires continued faith. A great leader cannot carry the burden of the entire people alone; he must raise up trusted captains of tens and hundreds, while keeping his hands raised in spiritual intercession.",
   "1. Do not complain when early triumphs are followed by dry desert terrain; trust God to sweeten every bitter water.\n2. Delegate operational and administrative burdens to capable, God-fearing leaders so your mind remains focused on high strategy.\n3. Establish intercessory partners who will uphold your hands when spiritual fatigue threatens your leadership."),

  (26, "Israel at Mount Sinai",
   "The giving of the moral law, the theocratic covenant, and the blueprint of the Tabernacle at Mount Sinai. Amidst thunder, lightning, thick smoke, and the trumpet of God sounding long and loud, the Ten Commandments were spoken from the smoking summit. Moses ascends for forty days to receive the tablets of stone, the judicial code, and the patterns of the earthly sanctuary.",
   "The trembling mountain barricaded against casual touch. The voice of God delivering the Decalogue. The golden calf fashioned by Aaron in Moses' absence. Moses breaking the tablets, burning the idol, and interceding for the nation. The second set of tablets and the construction of the golden Ark of the Covenant.",
   "Law and moral order are the indispensable foundation of genuine liberty. A society without moral commandments degrades into idolatrous revelry the moment strong leadership steps away. Build your kingdom upon immutable moral law and pure spiritual reverence.",
   "1. Enforce strict moral and ethical boundaries within your operations, making clear what behaviors are forbidden.\n2. Guard against sudden idolatrous drifts among associates when you are absent on strategic or spiritual retreats.\n3. Construct every facet of your enterprise according to the divine pattern shown you in moments of high revelation."),

  (27, "The Israelites at Kadesh",
   "The tragic failure of faith at Kadesh-barnea. Twelve spies are dispatched to scout Canaan; ten return with an evil report of fortified cities and terrifying giants (Nephilim), producing national panic and mutiny. Joshua and Caleb urge immediate conquest, declaring 'the Lord is with us.' The congregation attempts to stone them, resulting in God's judgment sentencing the adult generation to forty years of wilderness wandering.",
   "The cluster of grapes from Eshcol carried on a staff between two men. The ten spies declaring 'we were in our own sight as grasshoppers.' The rebellion of Korah, Dathan, and Abiram swallowed alive by the earth. The miraculous budding of Aaron's rod confirming his high priesthood.",
   "The grasshopper mentality is fatal to royal dominion. If you see yourself as a helpless insect before the obstacles in your path, you forfeit the promised land. Align your vision with courageous warriors like Caleb who focus on God's promises rather than the height of the walls.",
   "1. Eradicate self-limiting, victim-centered perspectives from your mind: never measure your capacity against the size of the giants.\n2. Silence murmuring and defeatist talk among your team before it infects the collective resolve.\n3. Stand with bold visionaries who urge aggressive execution when the divine window of opportunity opens."),

  (28, "The Sojourn in the Desert",
   "The thirty-eight silent years of wandering in the wilderness, the death of the rebellious generation, the second encampment at Kadesh, the death of Miriam, Moses smiting the rock twice in anger and forfeiting entry into Canaan, the passing of Aaron on Mount Hor, the plague of fiery serpents healed by looking at the brazen serpent on a pole, and the initial conquests east of Jordan.",
   "The failure of water at Meribah and Moses' angry cry: 'Must we fetch you water out of this rock?' The brazen serpent as a prophetic type of the cross. The march around Edom. The crushing of Sihon king of the Amorites and Og the giant king of Bashan. The futile curses of Balaam.",
   "Uncontrolled anger in a seasoned leader can forfeit his most coveted earthly prize. Even after decades of faithful service, a moment of spiritual presumption carries painful consequences. Stay humble, follow divine commands to the letter, and look up to the brazen serpent for life.",
   "1. Never let accumulated frustration or public pressure cause you to strike out in reckless, unauthorized anger.\n2. Obey divine instructions precisely rather than substituting your emotional impulses under the guise of authority.\n3. When afflicted by the bites of worldly anxiety or slander, fix your eyes on the elevated spiritual source of healing."),

  (29, "Moses' Last Words and Death",
   "The majestic final discourses, prophetic song, and patriarchal benedictions of Moses in the plains of Moab as recorded in Deuteronomy. Moses rehearses the law, predicts the tragic future apostasy and eventual restoration of Israel, appoints Joshua as his successor, ascends Mount Nebo alone, views the length and breadth of the promised land, and dies in full natural vigor at 120 years, buried by the hand of God.",
   "The solemn curses and blessings on Mount Gerizim and Ebal. The sublime poetry of the Song of Moses (Deuteronomy 32). The dying blessing of the twelve tribes. Moses' eye undimmed and natural force unabated. The secret grave in the valley of Moab.",
   "Finish your earthly course with total dignity, undimmed vision, and an unbroken spiritual legacy. A true king prepares his successor with care, deposits his wisdom in durable written records, and ascends the solitary mount to meet his Maker without fear.",
   "1. Train, mentor, and publicly commission capable successors well before you plan to step down or transition roles.\n2. Codify your life lessons, core doctrines, and institutional wisdom into written records that survive your physical presence.\n3. Maintain physical vitality, mental clarity, and spiritual hunger into advanced age so your force remains unabated."),

  (30, "Joshua and the Conquest of Canaan",
   "The military campaign of Joshua and the conquest of the Promised Land. The miraculous parting of the Jordan during harvest flood, the renewal of circumcision and Passover at Gilgal, the appearance of the Captain of the Lord's Host, the supernatural collapse of the walls of Jericho, the defeat and repentance at Ai, the sun and moon standing still over Gibeon, and the division of the territory among the tribes.",
   "Rahab's faith and the scarlet cord. The seven days of marching around Jericho with rams' horns. The sin and stoning of Achan. The confederacy of the five Amorite kings routed at Beth-horon with giant hailstones. Caleb claiming Hebron at eighty-five years of age. The cities of refuge established.",
   "Conquest requires both immaculate obedience and aggressive tactical momentum. When the Captain of the Lord's Host stands beside you, fortified walls collapse without heavy artillery. Claim your mountain with the unyielding fire of Caleb.",
   "1. Ensure total internal integrity before launching major campaigns, eliminating any hidden compromises like the wedge of Achan.\n2. When Heaven opens a tactical window, press your advantage relentlessly until the victory is completely consolidated.\n3. Claim tough, mountainous territories that weaker men avoid, knowing high ground yields the greatest strategic reward.")
]

raw_convs.extend(more_convs)
print(f"Total conversations now: {len(raw_convs)}")

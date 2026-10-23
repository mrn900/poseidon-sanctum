#!/usr/bin/env python3
import json
import re

def clean(s):
    if not s:
        return ""
    res = re.sub(r'[\u2014\u2013]', ', ', str(s))
    res = res.replace(' -- ', ', ').replace('--', ', ')
    return res.strip()

# 81 Conversations from Dr. Enoch Pond (644 pages)
POND_CONVERSATIONS = [
    # Book 1: 1-50
    (1, "Do We Need a Bible?", 
     "Human reason alone is insufficient to discover God or determine man's immortal destiny. While the book of nature proclaims the eternal power and Godhead, it offers no pardon for sin, no steady ethical anchor, and no certain revelation of the afterlife. A written, immutable revelation is essential to rescue humanity from idolatry and moral blindness.",
     "Nature reveals the power of the Creator, but revelation discloses His moral character and sovereign will. If you rely solely on natural instinct without divine law, you become vulnerable to drift, pride, and corruption. The word is an unshakeable compass in a world of shifting opinions.",
     "1. Establish a daily sacred study routine where you ground your mind in timeless scripture before engaging with worldly noise.\n2. When confronted with complex moral or business dilemmas, test every proposition against immutable spiritual principles rather than temporary expediency.\n3. Train your discernment to distinguish between natural human impulses and higher divine directives.",
     "Universal desire for further light. Nature versus revelation. The light of nature in ancient pagan nations proved insufficient, leading to moral perversion and spiritual confusion. Revelation was originally universal but lost through apostasy, requiring a fixed written record."),

    (2, "What Belongs to the Bible?",
     "An exhaustive historical analysis of the canon of the Old and New Testaments. Dr. Pond demonstrates that the 39 books of the Hebrew Bible were universally accepted by ancient Jews and confirmed by Christ, whereas the Apocrypha lacked prophetic inspiration, contained factual contradictions, and was only late accepted by Rome at the Council of Trent.",
     "Discernment is the first duty of a king. You must know what is pure gold and what is gilded lead. In spiritual doctrine and worldly alliances alike, guard against apocryphal additions, flattering whispers, and corrupted covenants.",
     "1. Audit every source of advice, mentorship, or influence in your life and discard unverified opinions that lack structural integrity.\n2. Demand primary evidence and historical consistency before committing resources to any venture.\n3. Keep your core operating principles strictly bounded, allowing no spurious compromises to dilute your sovereignty.",
     "Examination of the ancient Hebrew manuscripts, the work of Ezra in collecting the canon, the Septuagint translation, the testimony of Josephus, the Council of Laodicea, and the internal harmony of inspired books."),

    (3, "By Whom and When Were the Books Written?",
     "A defense of the chronological authenticity and authorship of the sacred texts against rationalist skepticism. The historical convergence of external records, ancient coins, monumental inscriptions, and eyewitness details confirms that Moses, David, the prophets, the evangelists, and the apostles authored the books bearing their names at the designated times.",
     "Truth leaves unmistakable physical and historical tracks. The fabricated works of pretenders crumble under scrutiny, but genuine testimony withstands centuries of adversarial cross-examination. Stand only on what is authentic.",
     "1. Document the pivotal milestones and agreements of your enterprise with meticulous dates, names, and witnessed records.\n2. Expose fraudulent claims by checking whether the internal details match external verifiable reality.\n3. Build your life and empire upon documented truth rather than vague folklore or rumors.",
     "Investigation into the Pentateuch of Moses, historical books of Kings and Chronicles, prophetic scrolls, Gospels, and Epistles. Internal style and external attestation by ancient historians refute skeptical late-dating theories."),

    (4, "Is the Bible True?",
     "The historical veracity of the Bible confirmed by contemporary circulation, adversarial verification, profane history, and living customs. The biblical writers recorded their accounts in the presence of bitter enemies who possessed both the power and motivation to refute them if false, yet could not deny the public reality of the events.",
     "When your deeds and words are anchored in absolute truth, even your fiercest adversaries become unwitting witnesses to your power. Live and execute in such an undeniable manner that even hostile critics cannot deny your accomplishments.",
     "1. Operate with open, undeniable competence in your mining, commerce, and spiritual leadership so no enemy can falsify your record.\n2. When slandered, do not panic or over-explain, let the physical fruits of your labor silence detractors.\n3. Cultivate witness equity by honoring every promise you make with precision.",
     "Analysis of public miracles, national monuments, Passover rites, and Roman historical archives that confirm biblical events. The blood of martyrs and the endurance of Jewish traditions testify to historic truth."),

    (5, "Are the Scriptures from God?",
     "The twin pillars of divine authority: miracles and prophecy. A miracle is a supernatural suspension or transcendence of natural laws wrought by divine power, serving as Heaven's public seal. Prophecy is the detailed prediction of contingent future events centuries beforehand, impossible to human foresight or conjecture.",
     "A genuine mandate from Heaven is accompanied by tangible power and prophetic precision. Do not follow leaders who possess empty rhetoric but zero transformative force. Cultivate both internal spiritual power and long-range strategic vision.",
     "1. Look for fruit and supernatural confirmation before placing trust in any spiritual teacher or business strategist.\n2. Develop foresight by studying long-term macro cycles and recognizing prophetic patterns in culture and industry.\n3. Seek divine backing for your major endeavors through humble prayer and dedicated spiritual consecration.",
     "Detailed scrutiny of the destruction of Tyre, Babylon, Nineveh, and the dispersion of the Jews as indisputable prophecies fulfilled. Nature of miracles distinguished from magic and occult illusions."),

    (6, "The Scriptures Inspired and Infallible",
     "The critical distinction between revelation (the communication of new truth) and inspiration (the divine actuation and oversight that ensures an infallible record). While biblical authors retained their distinct personalities, literary styles, and vocabularies, they were moved by the Holy Spirit so that their record remains the inerrant word of God.",
     "True leadership requires you to align your personal expression with divine order. Your individuality is not erased by discipline; rather, your unique voice becomes a sharp instrument when submitted to divine wisdom. Speak and write with sovereign clarity.",
     "1. Speak words that carry weight, conviction, and absolute dependability, avoiding casual carelessness or reckless chatter.\n2. When drafting directives or communications for your team, ensure clarity, accuracy, and moral authority.\n3. Submit your ambitions to higher spiritual inspection so that your actions reflect divine purpose.",
     "Promise of inspiration given to the prophets and apostles. Resolution of alleged contradictions, translational variations, and historical objections. Inerrancy of the original autographs."),

    (7, "The Creation",
     "The Mosaic cosmogenesis harmonized with the discoveries of geology. 'In the beginning' refers to the primordial creation of matter ex nihilo, followed by long preparatory ages represented by the creative days. The narrative outlines the progressive emergence of light, atmosphere, dry land, vegetation, animal life, and finally man.",
     "Creation is orderly, deliberate, and hierarchical. Chaos is never mastered in an instant; it is subdued step by step, separating light from darkness and laying solid foundations before erecting the crown. Approach your life and projects with patient architectural precision.",
     "1. Break large, chaotic challenges into disciplined, sequential phases, completing foundational work before advancing.\n2. Separate clarity from confusion in your mind every morning, establishing mental order before daily execution.\n3. Respect the natural timeline of growth, building enduring wealth rather than chasing reckless shortcuts.",
     "Exposition of Genesis 1. Creation of heaven and earth. Geological strata and revolutions. Emergence of the sun and moon as timekeepers on Day 4. The sacred Sabbath rest instituted as a perpetual memorial."),

    (8, "The Garden of Eden",
     "The geographic location and spiritual architecture of Eden. Eden was a literal terrestrial sanctuary watered by four rivers (Tigris, Euphrates, Pishon, Gihon). Man was placed therein not for idle leisure, but to dress and keep it. The Tree of Life offered sustained vitality, while the Tree of the Knowledge of Good and Evil served as the moral test of obedience.",
     "Even in paradise, work and stewardship are necessary for royal dignity. A kingdom without boundaries or moral tests falls into corruption. Value purposeful labor and recognize that every privilege carries a corresponding responsibility.",
     "1. Treat your workplace and home as sacred sanctuaries to be cultivated, protected, and kept in order.\n2. Recognize tests of character in small daily choices before greater responsibilities are entrusted to you.\n3. Never equate wealth with idleness; the highest purpose of abundance is creative and righteous stewardship.",
     "Physical geography of Eden in Armenia and Mesopotamia. The symbolic and sacramental nature of the two trees. Man's original state of innocence, moral maturity, and direct communion with God."),

    (9, "The Original Sin",
     "The psychology of the Fall and the nature of moral agency. Adam and Eve were created with free will and full moral capacity. The serpent's assault bypassed brute force, employing subtle questioning of God's word, appealing to physical appetite, aesthetic beauty, and intellectual pride. The immediate result was spiritual death, shame, and fractured fellowship.",
     "Temptation never begins with an open demand for rebellion; it begins with subtle compromises and questions about your boundaries. When an advisor or temptress appeals to your vanity and urges you to violate your deepest vows, the trap is already sprung.",
     "1. Identify the subtle compromises in your life that masquerade as innocent shortcuts or intellectual liberties.\n2. Guard your five senses against toxic stimulation that undermines your spiritual clarity and self-discipline.\n3. When you make an error, acknowledge it immediately with total ownership rather than blaming external circumstances.",
     "The serpent identified as the instrument of Satan. The delay of physical death and the introduction of spiritual separation. The curse on the serpent, the woman, and the ground. The protoevangelium promise in Genesis 3:15."),

    (10, "Cain and Abel",
     "The origin of sacrificial worship and the roots of religious envy. Abel offered the firstlings of his flock in faith, acknowledging his guilt and pointing forward to the blood of the Lamb. Cain brought the fruit of the ground in self-righteous presumption. When God accepted Abel, Cain's wounded pride erupted into fratricide.",
     "Envy is the fatal cancer of mediocre minds. When someone cannot match your spiritual elevation or worldly success, their instinct is often to tear you down. Beware of those who offer cheap imitations and resent your dedication to excellence.",
     "1. Examine the posture of your heart: offer your finest efforts and highest sacrifices rather than token leftovers.\n2. Recognize hidden envy in peers or associates who sulk when you are praised or promoted.\n3. Never allow rejection or failure to curdle into bitterness; use constructive feedback to refine your craft.",
     "The institution of animal sacrifice by divine command. Cain's sullen rage and God's merciful warning. The murder in the field, the curse of the fugitive, and the founding of the city of Enoch by Cain's line.")
]

print(f"Loaded base pond definitions: {len(POND_CONVERSATIONS)}")

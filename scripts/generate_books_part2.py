import json, re

def clean(s):
    if not s:
        return ""
    s = s.replace("\u2014", ", ").replace("\u2013", ", ").replace("--", ", ")
    return s.strip()

books_part2 = []

# Book 3: Magnetism and Magnetic Materials - Prof. J.C. Anderson (9 chapters)
anderson_magnetism_chs = [
  (1, "Magnetic Units, Definitions, and Classical Electromagnetic Fields",
   "Prof. J.C. Anderson establishes the rigorous physical framework of magnetism, contrasting CGS and MKS/SI systems. He defines magnetic field strength H, magnetic induction B, magnetization M, and susceptibility chi. The chapter examines Ampere's circuital law, Biot-Savart formulations, and boundary conditions at magnetic interfaces, clearing away the common ambiguities in classical magnetic definitions.",
   "Magnetism must be understood through precise dimensional analysis. Induction B represents the total flux density in a medium, while H represents the external magnetizing force applied. In free space, B and H are linearly related by the permeability of the vacuum; inside material media, intrinsic magnetization M arises from aligned microscopic atomic dipoles, altering the local field geometry dramatically.",
   "Master the foundational metrics before attempting high-level manipulation. In physics as in business, confusion between applied pressure (H) and total resulting flux (B) leads to catastrophic miscalculations. Distinguish external force from internal structural response.",
   "1. Standardize all magnetic and energetic calculations using clean SI units to avoid conversion errors.\n2. Always account for material boundary conditions and de-magnetizing factors when shaping magnetic circuits.\n3. Recognize the difference between external driving input and the internal response of the system you are influencing."),

  (2, "Atomic Diamagnetism and Paramagnetism: The Quantum Foundation",
   "The quantum origin of atomic magnetic moments. Anderson analyzes the orbital angular momentum and intrinsic electron spin that give rise to Bohr magnetons. He explains Larmor precession and Lenz's Law at the atomic scale causing diamagnetism (negative susceptibility), followed by Langevin and Curie-Weiss laws governing paramagnetic alignment against thermal agitation.",
   "Every electron in motion produces a magnetic dipole moment. In diamagnetic materials, external magnetic fields induce opposing orbital moments, weakly repelling the field regardless of temperature. In paramagnetic materials, unpaired electron spins tend to align with the external field, but this alignment is constantly disrupted by thermal vibrations, obeying Curie's inverse-temperature law.",
   "Everything in existence responds to magnetic force at the atomic core: some elements yield weakly, some resist and repel, while others align completely. Know the intrinsic quantum constitution of your materials and the people around you before attempting to polarize them.",
   "1. Identify whether an obstacle or environment has intrinsic diamagnetic resistance or paramagnetic receptivity.\n2. Use lower operating temperatures to suppress thermal noise and maximize magnetic alignment.\n3. Model complex systems from the bottom-up spin dynamics rather than relying on superficial macro assumptions."),

  (3, "Ferromagnetism and the Molecular Field Hypothesis",
   "The physics of ferromagnetism, spontaneous magnetization, and the Weiss molecular field hypothesis. Anderson presents the quantum exchange interaction discovered by Heisenberg, showing that spontaneous parallel spin alignment is not caused by weak classical dipole forces, but by electrostatic exchange energy arising from the Pauli exclusion principle.",
   "Below the Curie temperature, ferromagnetic materials like iron, cobalt, and nickel exhibit spontaneous parallel alignment of electron spins across billions of atoms without needing an external field. This colossal internal molecular field (equivalent to millions of Gauss) is an electrostatic quantum phenomenon, proving that spontaneous order is a fundamental property of dense matter.",
   "Spontaneous alignment of overwhelming power does not come from external coercion; it emerges from fundamental quantum exchange between tightly bonded units. When your team shares unified core principles, internal alignment is spontaneous and invincible.",
   "1. Establish foundational shared principles across your organization that produce spontaneous internal alignment.\n2. Monitor the thermal threshold (Curie temperature) of your team; excessive stress and chaotic heat destroy cohesion.\n3. Exploit the massive power of spontaneous order rather than constantly exhausting energy on manual oversight."),

  (4, "Antiferromagnetism and Ferrimagnetism: Spin Sublattices and Ferrites",
   "Anderson explores non-parallel spin architectures: antiferromagnetism (Neel temperature, opposing equal sublattices) and ferrimagnetism (opposing unequal sublattices found in ferrites and garnets). He explains why ferrites are indispensable in high-frequency technology due to their high electrical resistivity preventing eddy current losses.",
   "In antiferromagnets, exchange energy forces neighboring spins into anti-parallel alignment, canceling net macroscopic magnetization. In ferrimagnets, two interpenetrating crystal sublattices have unequal opposing magnetic moments, yielding a permanent net magnetization while preserving high electrical resistivity. Ferrites allow high magnetic flux without electrical conduction.",
   "Opposing forces can be configured into stable, productive harmony. By structuring opposing sublattices with unequal strength, you achieve permanent magnetic output while eliminating destructive conductive cross-talk and eddy currents.",
   "1. Use ferrite cores and insulating magnetic ceramics in high-frequency applications to eradicate eddy current dissipation.\n2. Balance opposing interests in complex partnerships by designing structural asymmetries that ensure net forward momentum.\n3. Analyze internal organizational factions as spin sublattices, ensuring their net vector aligns with strategic objectives."),

  (5, "Magnetic Anisotropy, Magnetostriction, and Crystalline Stress",
   "The physical mechanisms that dictate preferred directions of magnetization in crystals. Anderson details magnetocrystalline anisotropy, shape anisotropy, stress anisotropy, and the phenomenon of magnetostriction, where physical dimensions change upon magnetization.",
   "Crystalline materials possess easy and hard directions of magnetization based on spin-orbit coupling to the crystal lattice. Iron magnetizes easily along the cube edge [100], while nickel magnetizes along the cube diagonal [111]. Mechanical tension or compression alters domain orientation via magnetostriction, proving that mechanical stress and magnetic flux are directly coupled.",
   "Energy always prefers to flow along paths of least resistance (the easy axis). Understand the crystalline geometry of your system: forcing magnetization along a hard axis requires colossal waste of effort, while aligning along the easy axis yields effortless saturation.",
   "1. Orient magnetic cores along their natural crystalline easy axes to maximize permeability and reduce drive power.\n2. Mitigate mechanical stress and physical vibration on precision magnetic components to avoid magnetostrictive losses.\n3. Map out the natural institutional easy axes in your operations to advance initiatives with minimal friction."),

  (6, "Magnetic Domains, Bloch Walls, and Hysteresis Dynamics",
   "Domain theory and the physical anatomy of the magnetization process. Anderson explains why ferromagnetic bodies break into microscopic domains to minimize magnetostatic energy, the structure of 180-degree and 90-degree Bloch domain walls, reversible and irreversible wall displacement (Barkhausen effect), and the hysteresis loop.",
   "A piece of unmagnetized iron is not devoid of magnetism; its domains are simply arranged in closed flux loops canceling one another. When an external field is applied, domain walls sweep across crystal defects, snapping irreversibly past impurities (Barkhausen jumps) to produce magnetic hysteresis. Coercivity measures the force required to shake domain walls loose from their pinned traps.",
   "Unfocused potential looks like inert zero because internal factions are canceling each other out. Apply a coherent external field, shake the walls free from pinning defects, and watch the entire structure snap into unified magnetic dominance.",
   "1. Eliminate internal domain canceling within your projects: align every sub-task toward a single magnetic pole.\n2. Reduce structural impurities and pinning sites to create smooth, rapid domain wall motion and low hysteresis drag.\n3. Recognize that the hysteresis loop represents energy permanently absorbed by internal friction; keep your loops tight."),

  (7, "Magnetic Resonance: Electron Spin Resonance and Ferromagnetic Resonance",
   "The high-frequency dynamics of spinning electron dipoles. Anderson covers Electron Spin Resonance (ESR) and Ferromagnetic Resonance (FMR), explaining gyromagnetic ratios, the Landau-Lifshitz damping equation, and microwave interaction with spinning magnetic lattices in microwave isolators, circulators, and radar absorbers.",
   "When a magnetic moment is placed in a steady DC magnetic field, it precesses around the field vector at the Larmor frequency. If an alternating RF or microwave field is applied perpendicular to the DC field at the exact precession frequency, intense resonance absorption occurs. This enables non-reciprocal microwave steering and precise spectroscopic probing of matter.",
   "Spinning gyroscopes and precessing electrons obey identical laws of rotational momentum. When you synchronize your driving frequency to the exact natural precession frequency of your target, power absorption reaches mathematical infinity.",
   "1. Determine the exact resonant frequency of the systems, markets, or media you are interfacing with before pulsing energy.\n2. Implement non-reciprocal circulators and isolators in RF designs to prevent dangerous back-reflections into power stages.\n3. Exploit electron spin resonance spectroscopy to detect trace chemical and material impurities non-destructively."),

  (8, "Soft Magnetic Materials: Permeability, Core Losses, and Modern Alloys",
   "A metallurgical and electrical guide to soft magnetic materials designed for high permeability, high saturation, and low hysteresis loss. Anderson covers silicon steels, Permalloys, Supermalloys, Sendust, and soft Mn-Zn and Ni-Zn ferrites used in transformers, inductors, and magnetic shields.",
   "Soft magnetic materials must possess near-zero magnetocrystalline anisotropy and near-zero magnetostriction so that domain walls can move effortlessly under microscopic magnetizing forces. By alloying iron with nickel or silicon, eddy current conductivity is curtailed and permeability reaches hundreds of thousands, making them ideal magnetic sponges and flux concentrators.",
   "Flexibility and high permeability define true soft power. Like Permalloy, keep your internal friction so low that the slightest external pulse magnetizes you fully, while instantly returning to zero without retaining residual baggage.",
   "1. Select high-permeability soft alloys (like Permalloy or Sendust) when designing sensitive signal transformers and sensor heads.\n2. Use laminated silicon steel sheets with insulating varnish to eliminate destructive eddy currents at utility frequencies.\n3. Cultivate mental and emotional permeability: absorb vital information swiftly without clinging to stubborn residual biases."),

  (9, "Hard Magnetic Materials, Coercivity, and High-Energy Permanent Magnets",
   "The science and technology of permanent magnetic materials possessing colossal coercivity and high energy products (BH)max. Anderson analyzes carbon steels, Alnico alloys, fine particle single-domain magnets, barium ferrites, and rare-earth samarium-cobalt systems that resist demagnetization under severe conditions.",
   "Hard magnetic materials achieve high coercivity by deliberately creating insurmountable obstacles to domain wall motion. By precipitating submicroscopic second phases or grinding particles smaller than a single magnetic domain, domain walls cannot form or move; magnetization can only be reversed by coherent rotation against colossal crystalline anisotropy, creating unyielding permanent magnets.",
   "Hard power requires absolute unyielding coercivity. When you intentionally build single-domain conviction, devoid of internal dividing walls, no opposing external field on earth can reverse your magnetic polarization.",
   "1. Deploy high-energy rare-earth and hard ferrite magnets where compact, permanent, and maintenance-free fields are mandatory.\n2. Design single-domain architectures in your software and security protocols to prevent subversion from within.\n3. Forge unbreakable personal coercivity: let your ethical and strategic orientation remain completely unaffected by hostile external fields.")
]

anderson_magnetism_book = {
    "id": "book_anderson_magnetism_materials",
    "title": "Magnetism and Magnetic Materials",
    "author": "Prof. J.C. Anderson",
    "year": 1968,
    "category": "Forbidden Science & Scalar Tech",
    "pdfFile": "Magnetism and Magnetic Materials - JC Anderson.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "Prof. J.C. Anderson's rigorous academic treatise on the physics of atomic magnetism, ferromagnetism, ferrimagnetism, domain theory, magnetic anisotropy, and resonance phenomena. Bridging quantum mechanics with macroscopic engineering, it provides the mathematical and physical foundation for understanding how spinning electron dipoles align in crystalline lattices to store, transform, and guide magnetic flux.",
    "corePrinciples": [
        "Magnetism originates from electron orbital motion and intrinsic electron spin within atomic shells.",
        "Quantum exchange interaction produces spontaneous alignment of neighboring spins into magnetic domains below the Curie temperature.",
        "Magnetic hysteresis and domain wall displacement represent energy dissipation and mechanical-magnetic pinning in crystalline materials.",
        "Ferrites and ferrimagnetic ceramics prevent high-frequency eddy current losses while maintaining dense flux permeability."
    ],
    "tacticalLaws": [
        "Align the magnetic domain structure of your mind and enterprise; when all sub-units share identical orientation, total field strength multiplies exponentially.",
        "Minimize internal hysteresis losses by eliminating lingering grudges, useless bureaucratic drag, and friction in daily execution.",
        "Utilize specialized high-permeability soft magnetic materials for rapid switching, and ultra-coercive hard alloys for permanent unyielding stabilization."
    ],
    "totalPages": 264,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in anderson_magnetism_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    anderson_magnetism_book["chapters"].append(ch)

books_part2.append(anderson_magnetism_book)

# Book 4: A New Medicine Based on the 5 Biological Laws - Dr. Ryke Geerd Hamer (8 chapters)
hamer_gnm_chs = [
  (1, "The Dirk Hamer Syndrome (DHS) and the Iron Rule of Cancer",
   "Dr. Ryke Geerd Hamer introduces the First Biological Law: The Iron Rule of Cancer. He explains the Dirk Hamer Syndrome (DHS), a highly acute, dramatic, and isolating conflict-shock that catches the individual on the wrong foot. The DHS occurs synchronously on three levels: the psyche, the brain, and the organ, initiating an emergency Biological Special Program (SBS) designed to resolve the crisis.",
   "Conventional oncology treats cancer as an arbitrary, malignant mistake of rogue cells. GNM reveals that every cancer or disease program begins with an identifiable, acute conflict shock experienced in isolation. At the exact second of the DHS, a concentric target configuration appears in a specific brain relay, directing cellular adaptation in the corresponding organ to ensure biological survival.",
   "Your body does not make careless biological mistakes; symptoms are meaningful evolutionary survival programs triggered by acute conflict shocks. Identify the shock event immediately, break the isolation, and look at the synchronized psyche-brain-organ link.",
   "1. When a traumatic event hits, immediately talk it through with a trusted confidant to break the toxic isolating trap.\n2. Stop viewing physical illness as a random curse; ask: 'What sudden biological shock did I experience right before this began?'\n3. Protect your psyche from emotional blindsides by cultivating constant situational awareness and inner sovereignty."),

  (2, "The Two-Phased Nature of All Biological Special Programs (SBS)",
   "The Second Biological Law: Every SBS runs in two phases, provided the individual resolves the underlying conflict (Conflictolysis / CL). Hamer diagrams the cold, conflict-active sympathicotonic phase (insomnia, loss of appetite, cold extremities, racing thoughts) followed by the warm, vagotonic post-conflict healing phase (fatigue, fever, inflammation, tissue repair, brain edema).",
   "Medicine has historically misdiagnosed disease by treating cold conflict-active states as one disease (angina, ulcers, weight loss) and warm post-conflict healing states as an unrelated disease (cancers, infections, arthritis). In reality, these are simply two halves of one unified biological program. The majority of painful symptoms emerge during the healing phase as the body repairs itself in a state of deep vagotonia.",
   "Symptoms that modern medicine calls illness (fevers, pain, inflammation, exhaustion) are usually the body's natural repair crew hard at work in the post-conflict phase. Do not panic during the warm healing phase; rest, stay hydrated, and support the biological repair.",
   "1. Distinguish between conflict-active cold states (stress, sleeplessness) and post-conflict warm repair states (fever, swelling).\n2. When healing phase fatigue strikes, surrender to deep sleep and physical rest rather than artificially suppressing it with stimulants.\n3. Focus primary energy on resolving the active real-world conflict so the biological program can progress naturally to completion."),

  (3, "The Ontogenetic System of Germ Layers: Endoderm, Mesoderm, and Ectoderm",
   "The Third Biological Law: The evolutionary mapping of all organs to the three primary embryonic germ layers. Hamer demonstrates that endodermal organs (brainstem-controlled) and old-mesodermal organs (cerebellum-controlled) proliferate cells during conflict activity and break them down in healing. In contrast, new-mesodermal organs (cerebral medulla) and ectodermal organs (cerebral cortex) lose tissue (ulceration) in conflict activity and rebuild via proliferation in healing.",
   "The behavior of tissue during illness is determined by its embryonic evolutionary origin. Primitive survival organs (digestive tract) multiply cells during conflict to digest the morsel better; modern intellectual organs (skin, bronchial lining) ulcerate during separation or territorial fear to widen passages, and only multiply cells during the healing phase to restore tissue integrity.",
   "Nature's architecture is ordered by evolutionary lineage. Understand which embryonic germ layer governs your affected tissue: cellular proliferation means one thing in primitive gut tissue and the exact opposite in modern cortical tissue.",
   "1. Map bodily symptoms to their specific embryonic germ layer to understand whether tissue is currently active or healing.\n2. Dispel terror over cellular growth in healing phase tissues (e.g. bones, lymph nodes, epidermis), recognizing it as normal reconstruction.\n3. Base health strategies on biological logic rather than catastrophic diagnostic labels."),

  (4, "The Ontogenetic System of Microbes: Nature's Symbiotic Micro-Surgeons",
   "The Fourth Biological Law: The true symbiotic role of microbes in human physiology. Hamer refutes the pathogenic theory of bacteria and fungi, proving that microbes are specialized workers operating exclusively in the post-conflict healing phase under direct command from the brain. Fungi and mycobacteria clean up obsolete endodermal tumor tissue, while modern bacteria rebuild new-mesodermal bone and connective tissue.",
   "Microbes are not hostile invaders seeking to destroy the host; they are nature's garbage collectors and restoration architects. Mycobacteria (TB) only multiply during the conflict-active phase in precise proportion to the tumor, remaining dormant until conflictolysis, when they decompose the tumor via caseation. Without microbes, healing phase tissue remains un-decomposed, encapsulating as benign cysts.",
   "Stop viewing microbes as demonic pathogens to be sterilized into oblivion. Bacteria and fungi are the cellular cleanup crews dispatched by your brain to dismantle obsolete tissue and reconstruct damaged scaffolding once peace is restored.",
   "1. Support the body's microbiome rather than annihilating internal ecology with unnecessary prophylactic antibiotics.\n2. Recognize night sweats and tubercular discharge during healing as successful biological decomposition of obsolete tissue.\n3. Maintain optimal nutrition and hydration to supply biological workers with raw materials during the reconstruction phase."),

  (5, "The Fifth Biological Law: The Quintessence and Purpose of Mother Nature",
   "The Fifth Biological Law: The spiritual and scientific quintessence of Germanic New Medicine. Every so-called disease is part of a purposeful Biological Special Program (SBS) created over hundreds of millions of years of evolution to assist the individual or pack during extreme life-threatening circumstances. Nature makes no senseless, destructive, or malignant mistakes.",
   "Disease is not an error, a curse, or a genetic flaw. When an animal experiences territorial loss, lung alveoli expand to absorb more oxygen, or milk glands swell to feed a sick infant. What we have labeled pathology is supreme evolutionary intelligence in action. Recognizing this eliminates primal fear, allowing the individual to navigate conflicts with calm sovereignty.",
   "Banish panic. Every physiological symptom you experience is an ancient, highly refined evolutionary program designed to save your life. When you understand the purpose of Mother Nature, fear evaporates and true healing begins.",
   "1. Eliminate existential medical panic by recognizing the intelligent survival purpose behind your symptoms.\n2. Reframe your health challenges as biological feedback mechanisms pointing directly to unaddressed environmental stressors.\n3. Trust the innate, millions-of-years-old regenerative wisdom coded into your biological cellular structure."),

  (6, "The Hamer Foci (Hamerscher Herd): Concentric Brain Rings and Organ Mapping",
   "The neurological proof of GNM: brain computed tomography (CT) scans revealing concentric target-ring configurations (Hamer Foci) at the moment of conflict shock. Hamer explains how unenhanced axial CT scans show sharp ring patterns during conflict activity, which become swollen, edematous, and blurred with fluid during the healing phase, often misdiagnosed as brain tumors.",
   "Every specific biological conflict corresponds to an exact anatomical relay in the brain. A territory loss conflict hits the insular cortex; a starvation conflict hits the brainstem; an attack against integrity hits the cerebellum. The Hamer Focus is visible physical evidence on a CT scan that the brain is orchestrating an organ-level adaptation, which heals with benign glial accumulation once the conflict is resolved.",
   "The brain is the central master control switchboard connecting psychological trauma to somatic tissue. When the conflict is in your mind, the target ring is on your brain scan, and the symptom is in your organ; heal the root, and all three restore simultaneously.",
   "1. Inspect brain CT scans without contrast to identify sharp concentric rings (active conflict) or cloudy edema (healing phase).\n2. Trace physical symptoms backward from organ to specific brain relay, then to the precise emotional conflict theme.\n3. Avoid invasive brain surgeries on post-conflict glial swelling, allowing cerebral edema to subside naturally."),

  (7, "The Epileptoid Crisis: The Midpoint Turning Pivot of the Healing Phase",
   "The physiological necessity of the Epileptoid Crisis (epileptic crisis) occurring at the peak of the post-conflict vagotonic phase. Hamer details how the brain expels cerebral edema through a sudden, sharp spike of sympathicotonia (epileptic fit, heart attack, asthma attack, chills), returning the organism to normal day-night rhythm.",
   "At the deepest point of healing, the body faces danger from excessive brain edema. Nature resolves this through the Epileptoid Crisis: a sudden reactivation of the original conflict state lasting minutes or hours. The brain squeezes out the water, the patient experiences a cold chill, seizure, or acute spasm, after which urine is copiously excreted and the organism steps into the final scarring phase.",
   "The darkest hour of healing is the turning point crisis. When intense chills, spasms, or spikes occur at the peak of recovery, recognize it as nature's emergency pump expelling brain fluid to cross safely back to health.",
   "1. Prepare patients mentally for the inevitable Epileptoid Crisis at the midpoint of healing to prevent panic-induced relapses.\n2. Apply cold compresses to the head and avoid excess fluid intake during the crisis to minimize cerebral swelling.\n3. Recognize sudden shivering chills and acute nocturnal spasms as signs that the brain has successfully ejected its edema."),

  (8, "Biological De-Confliction and Practical Protocols for Sovereign Health",
   "The practical methodology of Germanic New Medicine: navigating conflict tracks, preventing vicious cycles (conflict relapses), resolving root biological crises, and liberating the individual from therapeutic tyranny. Hamer details clinical protocols for patient interview, conflict resolution, track identification, and restoring personal sovereignty.",
   "True cure is never found in toxic chemical suppression or surgical mutilation, but in practical real-world conflict resolution. The patient must identify the specific sensory tracks (smells, sounds, dates, locations) that trigger conflict relapses, make tangible life changes to eliminate the underlying stressor, and live in harmony with the biological laws of nature.",
   "Real medicine is real-world conflict resolution. You cannot medicate your way out of an abusive boss, a bitter territorial loss, or an ongoing betrayal; change your life, resolve the conflict at the root, and your body will heal itself instantly.",
   "1. Conduct a rigorous forensic audit of your life to identify and dismantle active biological conflict tracks.\n2. Take decisive, practical physical action to resolve territorial, financial, or relationship disputes once and for all.\n3. Refuse disempowering medical prognoses; reclaim complete intellectual and biological command of your body.")
]

hamer_gnm_book = {
    "id": "book_hamer_gnm_biological_laws",
    "title": "A New Medicine Based on the 5 Biological Laws",
    "author": "Dr. Ryke Geerd Hamer, M.D.",
    "year": 2004,
    "category": "Biology & Radical Health",
    "pdfFile": "A New Medicine Based on the 5 Biological Laws - Ryke Geerd Hamer.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "Dr. Ryke Geerd Hamer's groundbreaking German New Medicine (GNM) discovering the five biological laws of nature that govern disease and healing. Demonstrating that every so-called disease begins with a Dirk Hamer Syndrome (DHS), a sudden, unexpected, acute conflict shock experienced in isolation, which registers synchronously in the psyche, on the brain as a concentric target ring (Hamerscher Herd), and in the corresponding physical organ. Symptoms are not arbitrary cellular malfunctions, but purposeful biological special programs (SBS) developed through evolutionary survival.",
    "corePrinciples": [
        "The First Biological Law (The Iron Rule of Cancer): Every SBS initiates with a severe, acute conflict shock (DHS) occurring simultaneously on psyche, brain, and organ levels.",
        "The Second Biological Law: Every SBS runs in two phases, conflict-active cold sympathicotonic phase followed by post-conflict healing vagotonic phase, provided the conflict is resolved.",
        "The Third Biological Law (Ontogenetic System of Tumors and Diseases): The embryonic germ layer (endoderm, mesoderm, ectoderm) dictates tissue behavior: tissue proliferation in conflict-activity vs tissue proliferation in healing.",
        "The Fourth Biological Law (Ontogenetic System of Microbes): Bacteria, fungi, and mycobacteria are biological micro-surgeons operating exclusively in the healing phase under brain direction.",
        "The Fifth Biological Law (The Quintessence): Disease does not exist as an enemy; every biological symptom is part of an evolutionary emergency survival program."
    ],
    "tacticalLaws": [
        "When an unexpected crisis strikes, consciously de-isolate yourself and reframe the event immediately to prevent the conflict shock from locking into somatic tissue.",
        "Recognize the onset of vagotonic healing symptoms (fatigue, fever, inflammation, brain edema) as signs of resolution rather than panic or degeneration.",
        "Pinpoint the exact biological conflict trigger (territorial loss, starvation, self-devaluation, separation) and resolve it practically in the physical world to complete the healing cycle."
    ],
    "totalPages": 20,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in hamer_gnm_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    hamer_gnm_book["chapters"].append(ch)

books_part2.append(hamer_gnm_book)

with open("/tmp/books_part2.json", "w") as f:
    json.dump(books_part2, f, indent=2)

print(f"Saved part 2 with {len(books_part2)} books: Anderson Magnetism ({len(anderson_magnetism_book['chapters'])} chs), Hamer GNM ({len(hamer_gnm_book['chapters'])} chs)")

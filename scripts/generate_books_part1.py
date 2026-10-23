import json, re

def clean(s):
    if not s:
        return ""
    s = s.replace("\u2014", ", ").replace("\u2013", ", ").replace("--", ", ")
    return s.strip()

books_part1 = []

# Book 1: Philosophy of Occultism - Prof. L.H. Anderson (9 chapters)
anderson_occultism_chs = [
  (1, "The Foundations of Occult Philosophy and the Universal Ether",
   "Prof. L.H. Anderson introduces occult philosophy as the practical science of hidden natural forces rather than superstitious fantasy. He establishes the Universal Ether as the omnipresent, infinitely elastic cosmic medium that conducts light, electricity, gravitation, and mental vibrations. Occult laws are simply higher octaves of physical laws operating under the supreme principle of mental polarity and rhythmic vibration.",
   "Matter is condensed vibration; mind is subtle vibration. The universal ether interpenetrates every atom of physical matter, acting as the connecting fabric between spirit, intellect, and physical manifestation. The initiate learns that no thought is ever lost, every volition produces a ripple across the etheric ocean that returns to its source according to mathematical law.",
   "Do not treat occult forces as mystical accidents or spooky parlor tricks; they are exact energetic sciences governed by universal laws. Master the underlying mechanics of etheric vibration, and you command both subtle and physical realms.",
   "1. Realize that every mental impulse sends ripples through the etheric field, altering physical outcomes.\n2. Discard superstition and approach subtle energy with the rigorous analytical discipline of an experimental scientist.\n3. Keep your emotional frequency elevated and stable to prevent low astral vibrations from disturbing your equilibrium."),

  (2, "The Vibratory Nature of Thought and Astral Currents",
   "An in-depth examination of thought as an actual vibratory wave possessing form, momentum, and color in the astral ether. Anderson demonstrates how thoughts of hate, fear, and weakness generate sluggish, murky currents that suffocate vitality, whereas courage, purpose, and creative will generate swift, incandescent currents that dissolve obstacles and magnetize favorable conditions.",
   "Thought is a dynamic force identical in nature to electricity, but operating at a vastly higher frequency. Every human mind functions simultaneously as a transmitting station and a receiving station. When you entertain a chronic mental attitude, you automatically tune your mental apparatus to the corresponding astral currents circulating globally, drawing kindred thoughts and events into your sphere.",
   "You are an active broadcasting tower in a continuous ocean of astral vibration. If you harbor petty fear or bitter grievance, you tune your antenna to every destructive frequency on earth; if you broadcast unyielding courage and sovereign focus, you command the highest currents of victory.",
   "1. Monitor your mental state continuously, immediately shutting down destructive or fearful thought loops.\n2. Deliberately broadcast pulses of certainty, abundance, and victory whenever entering hostile or competitive environments.\n3. Shield your mind against collective public panic by establishing an impenetrable energetic perimeter."),

  (3, "The Solar Plexus, Prana, and Human Magnetism",
   "The physiological and occult importance of the solar plexus as the abdominal brain and primary accumulator of vital magnetic force (prana). Anderson explains the anatomical connections between the sympathetic nervous system and the occult aura, detailing specific rhythmic breathing exercises to supercharge the solar plexus battery and eliminate fatigue, nervousness, and susceptibility to psychic contagion.",
   "The solar plexus is the physical storehouse of psychic energy. When it is depleted, the subject experiences panic, hesitation, and vulnerability to external influence. Through controlled inhalation, retention, and targeted exhalation with focused intention, this battery is rapidly recharged, radiating a dense magnetic field that protects the physical organism and commands respect from others.",
   "Your physical courage and energetic presence originate in the abdominal brain of your solar plexus. When your vital battery is drained, fear takes root; when it is fully charged through rhythmic breath and mental focus, your aura acts as an unyielding magnetic shield.",
   "1. Practice rhythmic diaphragmatic breathing for ten minutes each morning to fully charge your solar plexus.\n2. Before high-stakes meetings or intense physical efforts, hold your breath for several heartbeats while focusing power into your core.\n3. Recognize digestive distress or fluttering anxiety as warning signs of energy depletion, taking immediate corrective measures."),

  (4, "Mental Polarity and the Mastery of Emotion",
   "The Hermetic law of polarity applied to emotional governance and psychological sovereignty. Anderson teaches that love and hate, courage and fear, attraction and repulsion are merely different degrees of the same scale. The adept never fights an undesirable emotion directly, but instead shifts the mental slider along the vibratory scale, transmuting lower agitation into higher mastery through conscious polarity.",
   "To conquer fear, do not struggle against it; concentrate intently upon courage. To banish darkness, bring in the light. The occult student learns the art of emotional neutralization: remaining utterly detached and serene amidst external storms, choosing precisely which pole of consciousness to inhabit rather than reacting like an automaton to sensory stimuli.",
   "Do not waste energy grappling with darkness or despair; simply raise your vibratory pitch and switch polarities. The master does not react to insults, threats, or chaos; he changes the channel of his mind and remains completely centered.",
   "1. When fear or anger flares up, do not fight it; consciously shift your attention to unwavering resolve and tactical clarity.\n2. View emotional conflicts as simple polarity imbalances that can be recalibrated in seconds through focused will.\n3. Maintain an inner sanctuary of absolute stillness that no external provocation can penetrate."),

  (5, "Telepathy, Thought Transference, and Mind Shielding",
   "The practical science of direct mental communication across space and the imperative methods of energetic defense. Anderson outlines the mechanics of the pineal gland as a telepathic receiver and the frontal lobes as the projector. He provides specific drills for sending clear mental messages to distant recipients and constructs mental psychic barriers against unwanted intrusion, hypnotic manipulation, and psychic parasitism.",
   "Thought transference requires absolute concentration, vivid visualization of the recipient, and intense mental projection backed by emotional momentum. Equally vital is the art of psychological insulation: creating an etheric aura of impenetrable density around oneself so that malicious thoughts, envy, and predatory mental suggestions slide off without touching the consciousness.",
   "Communication is not restricted to spoken syllables or digital signals; your mind is broadcasting and receiving telepathic impulses constantly. Guard your mental gates with fierce vigilance, and learn to transmit unspoken authority with surgical precision.",
   "1. Envision an impenetrable sphere of brilliant white or golden light enveloping your body whenever in crowded or toxic spaces.\n2. When projecting instructions or intent, hold a crystal-clear visual image of the outcome in your mind without doubt.\n3. Instantly repel uninvited gloomy or disturbing thoughts by asserting your sovereign mental boundaries."),

  (6, "Clairvoyance, Astral Vision, and the Inner Eye",
   "Unfolding the dormant faculties of higher perception and astral sight. Anderson details the function of the third eye (pineal-pituitary circuit) and provides practical exercises for developing clairvoyant sensitivity, psychometry, and seeing the human aura. He emphasizes that astral vision must always be disciplined by rigorous intellect, warning against mediumistic passivity which opens the door to delusions and astral deceptions.",
   "True clairvoyance is not a trance state where control is lost to outside entities, but heightened conscious perception where the observer remains fully awake, analytical, and dominant. The aura reveals the exact health, moral character, and hidden motives of any person through its color spectrum and energetic pulsations, rendering deception impossible before the trained gaze.",
   "Develop your inner vision without sacrificing hard-headed analytical discernment. Seeing beyond physical veils requires absolute sobriety; never surrender your conscious sovereignty to passive trance states or flattering astral whispers.",
   "1. Train your observation skills by noticing subtle energetic shifts, micro-expressions, and physical tensions in everyone you meet.\n2. Practice psychometry by holding an object in silence and sensing its history and emotional associations.\n3. Never allow external entities, drugs, or passive trances to compromise your conscious command of your faculties."),

  (7, "The Concentrated Will as a Directing Instrument",
   "The nature, cultivation, and deployment of human will. Anderson defines will not as stubborn muscular tension, but as calm, unwavering intention sustained over time until physical reality rearranges itself to match the mental blueprint. He exposes the common error of scattershot desiring, providing systematic exercises to forge an iron will capable of cutting through social resistance and inertia.",
   "The difference between the master and the failure lies entirely in the power of concentrated attention. When the will is scattered across a hundred desires, it achieves nothing; when focused onto a single point like sunlight through a magnifying glass, it burns through every obstacle. The student must practice holding a single idea in mind to the total exclusion of all other impressions.",
   "An unfocused will is like a diffused light that illuminates nothing; a concentrated will is a coherent laser that cuts through steel. Consolidate your desires, choose your primary target, and hold your gaze upon it until it manifests.",
   "1. Spend five minutes daily holding an unbroken mental focus on a single physical object without allowing your mind to wander.\n2. Discard secondary goals and trivial distractions that dilute your core strategic intent.\n3. Exercise your will in minor daily matters: waking on time, rejecting junk food, and completing difficult tasks without hesitation."),

  (8, "Practical Therapeutics and Magnetic Healing",
   "The application of vital magnetism and occult principles to physical healing and regeneration. Anderson provides instructions for projecting bio-magnetic currents through the hands to relieve inflammation, dissolve pain, stimulate organ vitality, and revitalize paralyzed nerves. He explains the polarity of the hands (right projective, left receptive) and the necessity of maintaining pure personal vitality.",
   "The magnetic healer acts as a conduit of cosmic prana, drawing universal vitality into their own solar plexus and transmitting it with focused healing intention through the fingertips into the depleted tissues of the patient. The practitioner must learn how to sever the connection after treatment to avoid absorbing the diseased conditions of the subject.",
   "Your hands are natural energetic instruments capable of projecting restorative bio-magnetic power. Maintain your own purity and vitality, channel life force with loving authority, and always sever energetic cords after healing work.",
   "1. Rub your hands together briskly to activate the palm chakras before placing them over injured or fatigued body areas.\n2. Direct magnetic force with your dominant hand while drawing out congestion with the receptive hand.\n3. Wash your hands in cold running water and consciously flick off any absorbed energetic residue after treating someone."),

  (9, "The Adept's Code: Ethics, Sovereignty, and Higher Initiation",
   "The crowning chapter on the ethical laws and sovereign responsibility of the occult adept. Anderson issues severe warnings against the black arts, selfish exploitation, and psychic tyranny, proving that every attempt to enslave or harm another brings tenfold retribution upon the operator through cosmic karma. True initiation is the attainment of complete self-mastery, spiritual liberty, and unyielding service to universal truth.",
   "Power without wisdom and righteousness is a fast track to madness and destruction. The higher secrets of the occult are guarded by natural laws: the petty, malicious ego inevitably self-destructs against the cosmic order. The true adept stands as a sovereign pillar of light, fearless, independent, untouched by worldly praise or blame, dedicated to the elevation of humanity.",
   "Occult mastery without supreme ethical integrity is suicidal. Cosmic law guarantees that whatever psychic force you emit returns to your own door multiplied tenfold. Use your powers solely for liberation, truth, and royal sovereignty.",
   "1. Never attempt to manipulate, coerce, or hypnotize others against their sovereign free will.\n2. Anchor all energetic and strategic operations in the highest ethical standards and universal righteousness.\n3. Recognize that your highest initiation is not occult showmanship, but absolute self-command and unwavering inner peace.")
]

anderson_occultism_book = {
    "id": "book_anderson_philosophy_occultism",
    "title": "Philosophy of Occultism",
    "author": "Prof. L.H. Anderson, M.D.",
    "year": 1898,
    "category": "Occult & Hermetic Arts",
    "pdfFile": "Philosophy of Occultism - LH Anderson.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "Prof. L.H. Anderson's foundational treatise on occult philosophy, mental concentration, astral vibration, telepathy, and the practical mastery of psychic forces. Anderson strips mysticism of superstition, presenting psychic phenomena as higher octaves of natural vibration governed by disciplined will and mental polarity.",
    "corePrinciples": [
        "Vibration is the universal currency; every thought creates concentric waves in the astral ether that attract corresponding physical forms.",
        "The concentrated will is a psychic lens; diffuse thinking scatters power, while one-pointed focus pierces material resistance.",
        "Mental polarity and self-command govern occult influence; you cannot project mental force over others until you have subdued every trembling weakness within yourself.",
        "The astral body and the solar plexus reservoir; breathing rhythms charge the nerve centers with vital magnetism that can be directed for healing, protection, and telepathic transmission."
    ],
    "tacticalLaws": [
        "Train your mind to hold a single concept motionless for ten minutes without drifting; focused attention is the bedrock of occult sovereignty.",
        "Charge your solar plexus with rhythmic pranic breathing before entering adversarial negotiations or demanding technical operations.",
        "Never project mental force from emotional agitation or resentment; only cold, benevolent, and centered will commands the astral currents."
    ],
    "totalPages": 162,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in anderson_occultism_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    anderson_occultism_book["chapters"].append(ch)

books_part1.append(anderson_occultism_book)

# Book 2: The Manual of Free Energy Devices and Systems - D.A. Kelly (16 chapters)
kelly_free_energy_chs = [
  (1, "The Philosophy and Thermodynamics of Over-Unity Free Energy",
   "D.A. Kelly outlines the physical, political, and thermodynamic realities of free energy conversion systems. He demonstrates that the Second Law of Thermodynamics is only valid for closed systems; the earth and universe are open systems bathed in cosmic radiant flux. Over-unity devices do not create energy from nothing, but act as resonant thermodynamic valves that tap into the ambient etheric zero-point field.",
   "Traditional science has maintained artificial energy scarcity by enforcing obsolete closed-system models. When a device creates a steep asymmetrical gradient, ambient environmental energy rushes in to restore equilibrium, yielding more usable output than mechanical input. True energy sovereignty requires breaking free from fuel-burning monopolies through open-system physics.",
   "Scarcity is an engineered geopolitical illusion. The cosmos is an overflowing ocean of electromagnetic potential; your task is not to generate energy by burning costly fuel, but to build resonant valves that siphon directly from the universal background.",
   "1. Shift your mental model from closed-system conservation to open-system harvesting in physics and business.\n2. Design mechanisms that create asymmetric non-equilibrium states to draw in environmental power.\n3. Build autonomous, localized power systems to safeguard personal sovereignty against centralized grid vulnerability."),

  (2, "Nikola Tesla's Radiant Energy Patents and High-Frequency Taps",
   "A deep technical breakdown of Nikola Tesla's 1901 Radiant Energy patents (US 685,957 and US 685,958) and high-frequency spark discharge circuits. Kelly explains how Tesla utilized sharp, unidirectional DC pulses of extreme voltage and picosecond rise time to fracture the ether, producing longitudinal shockwaves that carry radiant electrostatic energy without heat losses.",
   "Tesla recognized that ordinary alternating current dissipates energy, whereas abrupt unidirectional discharges produce cold electricity. By charging a polished insulated plate elevated in the air and grounding the receiver through a special capacitor and commutating switch, Tesla harvested cosmic rays and radiant charges directly from the sun and planetary ionosphere.",
   "Master the art of the sudden impulse. Abrupt, unipolar shocks shatter the inertia of conventional electrical circuits, releasing cold radiant power that defies ordinary resistance. Apply this principle to breaking through stubborn technical problems.",
   "1. Study steep voltage rise times and fast-switching solid-state diodes to replicate Tesla's cold impulse phenomenon.\n2. Utilize elevated insulated collector surfaces coupled with deep earth groundings for ambient electromagnetic capture.\n3. Separate true radiant energy from thermal electromagnetic waste; cold electricity lights bulbs without burning filaments."),

  (3, "Dr. T. Henry Moray's Radiant Energy Detector and Cold Cathode Circuits",
   "The remarkable radiant energy apparatus of Dr. T. Henry Moray of Salt Lake City, which produced up to 50 kilowatts of continuous electric power from the cosmos using an antenna and ground. Kelly analyzes Moray's specialized cold-cathode valve tubes, radioactive ionic detectors, and multi-stage sub-harmonic resonant circuits that captured high-frequency cosmic oscillations.",
   "Moray's device utilized a proprietary ionic mixture (Swedish stone germanium blend) that acted as a one-way valve for high-frequency cosmic pulses. By stepping down these hyper-frequency waves through tuned LC tank circuits, the system supplied standard 60-cycle power that could illuminate dozens of incandescent lamps and run heavy electric irons without consuming fuel.",
   "Cosmic rays and ionic vibrations permeate every cubic inch of space. With the proper semiconductor valve and resonant tank, you can capture microscopic cosmic oscillations and step them down into massive macroscopic work.",
   "1. Investigate non-linear semiconductor junctions and ionic valves capable of rectifying high-frequency atmospheric noise.\n2. Tune multi-stage resonant tanks to sub-harmonic frequencies of the cosmic background radiation.\n3. Document and patent novel circuit topologies in multiple independent jurisdictions to evade industrial suppression."),

  (4, "The John Searl Effect Generator and Gyro-Cell Levity Dynamics",
   "The engineering and physics of the Searl Effect Generator (SEG) developed by John R.R. Searl. Kelly explains the concentric magnetic ring geometry, segmented cylindrical rollers, and four-layer composite structure (neodymium, nylon, ferrite, copper) that produces spontaneous rotation, extreme high-voltage electrostatic generation, and anomalous gravitational levitation.",
   "When the SEG reaches critical rotation, a spontaneous drop in temperature occurs toward absolute zero, the electrical resistance vanishes into superconductivity, and a luminous pink-blue vacuum corona forms. The device emits a massive negative electrostatic field that repels the earth's gravitational gradient, causing the craft to rise and accelerate with silent velocity.",
   "Geometry and material layering dictate energetic flow. When you arrange magnetic, dielectric, and conductive layers in harmonic ratios, rotational momentum locks into etheric spin, producing superconductivity and anti-gravitational thrust.",
   "1. Master the precise mathematical law of squares and concentric geometric ratios when designing electromagnetic systems.\n2. Combine ferromagnetic, dielectric, and conducting elements in laminations to guide flux paths efficiently.\n3. Recognize that extreme efficiency exhibits anomalous cooling rather than overheating during maximum power conversion."),

  (5, "Viktor Schauberger's Implosion Mechanics and Vortex Energy",
   "The nature-based physics of Austrian forester Viktor Schauberger, contrasting human technology's destructive explosion with nature's constructive implosion. Kelly details the hyperbolic water vortex, spiral trout-turbine conduits, and the Repulsine flying craft which harnessed centripetal suction to create diamagnetic levitation and kinetic power.",
   "Man's clumsy machines use heat, expansion, and explosion, which cause friction, pollution, and thermal breakdown. Nature uses centripetal vortex motion, pulling inward toward a cooled, densified central core. By directing fluids through spiral, twist-fluted copper pipes, Schauberger achieved anomalous acceleration, negative friction, and intense lift from etheric densification.",
   "Stop fighting nature with explosive force and clumsy combustion. Emulate nature's spiral vortex: pull inward, cool the medium, and let centripetal suction generate unstoppable accelerating momentum.",
   "1. Replace explosive, outward-pushing workflows with centripetal, suction-driven processes that pull resources toward the goal.\n2. Design fluid and thermodynamic conduits using golden-ratio logarithmic spirals rather than right angles.\n3. Exploit the anomalous properties of cooled vortex motion to maximize kinetic efficiency in mechanical systems."),

  (6, "Joseph Newman's Gyroscopic Electromagnetic Motor and Massive Inductive Coils",
   "The revolutionary motor-generator developed by Joseph Westley Newman, utilizing an enormous 5,000-pound coil of fine copper wire, a permanent magnetic rotor, and a mechanical commutator. Kelly breaks down Newman's gyroscopic particle theory of matter, explaining how massive inductance extracts mechanical and electrical energy directly from the magnetic field's spin.",
   "Newman demonstrated that an electromagnetic field is composed of gyroscopic particles spinning at the speed of light. By pulsing a massive inductive coil with minimal current at its natural resonant period, the collapsing magnetic field discharges back into the battery bank while simultaneously turning a heavy industrial shaft, yielding an apparent over-unity coefficient.",
   "Patience and massive scale create unique physical effects. When an inductive coil reaches critical mass, the gyroscopic spin of its atomic particles unlocks ambient magnetic potential that tiny coils can never tap.",
   "1. Explore the benefits of high-inductance, massive-gauge coil designs to maximize electromagnetic inertia.\n2. Time electrical pulses precisely to the mechanical inertia and natural resonant cadence of the rotor.\n3. Recover the inductive kickback (back-EMF) from collapsing coils to recharge the primary power source continuously."),

  (7, "Dr. Bruce DePalma's N-Machine and Homopolar Faraday Induction",
   "The N-Machine developed by MIT physicist Dr. Bruce DePalma, built upon Michael Faraday's 1831 one-piece homopolar generator. Kelly details how rotating a conducting copper disc together with an attached cylindrical permanent magnet produces direct current between axis and rim without the counter-rotational drag predicted by Lenz's Law.",
   "Conventional generators rotate a conductor within a stationary magnetic field, which induces a counter-torque that opposes the drive motor. DePalma proved that when the magnet and conductor rotate together on the same shaft, the magnetic field remains stationary in the cosmic space fabric, allowing current extraction without mechanical drag, proving space itself possesses inertia.",
   "Conventional systems fight their own creation through counter-torque and friction. By rotating the observer and the field together, you decouple your system from opposing drags and tap the silent inertia of absolute space.",
   "1. Re-evaluate foundational electromagnetic experiments to identify unexploited geometric loopholes.\n2. Experiment with homopolar architectures where conductor and magnetic field rotate in unison to bypass drag.\n3. Recognize that empty space is not a void, but a rigid energetic lattice that can be used as a mechanical fulcrum."),

  (8, "The Edwin Gray Pulsed Capacitor Discharge Motor and Cold Electricity",
   "The high-voltage pulsed discharge engine created by Edwin V. Gray, utilizing his patented conversion element tube. Kelly diagrams Gray's circuit, where high-voltage capacitors are discharged across a spark gap through copper grids, producing cold electric radiant surges that power inductive loads without heating wires or shocking human tissue.",
   "Gray discovered how to liberate anomalous radiant energy by splitting the positive electrical charge through a custom-built triode spark tube. The resulting cold discharge operated light bulbs immersed in water without short-circuiting and spun high-torque electric motors with negligible battery drain, recycling the majority of the spark energy back to the input storage.",
   "Electricity has two faces: hot, dangerous, resistive thermal current, and cool, safe, super-conductive radiant surge. Learn to split the charge, and you can run heavy machinery with cold current that refuses to overheat.",
   "1. Implement high-voltage spark-gap switching circuits to capture non-thermal radiant spikes.\n2. Construct shielding and containment grids around spark discharges to safely collect etheric over-potential.\n3. Recirculate high-voltage back-EMF spikes through fast-recovery capacitor banks rather than shunting them to waste."),

  (9, "Raymond Kromrey's Molecular Magnetic Converter and Zero-Counter-Torque Dynamos",
   "The Kromrey Converter (US Patent 3,374,376), a generator that produces electrical power without presenting mechanical drag to the driving prime mover. Kelly details Kromrey's specialized magnetic flux-path architecture, wherein increasing electrical load on the output coils actually causes the drive motor to speed up rather than slow down.",
   "In every conventional generator, short-circuiting the output halts the motor due to Lenz's law counter-electromotive force. In Kromrey's molecular converter, the coils cross the magnetic pole pieces at positions of maximum flux saturation, converting the back-EMF into an accelerating force. The machine runs cooler under heavy electrical loads, defying standard dissipative physics.",
   "Design systems so that resistance becomes acceleration. When external demands, heavy loads, or friction enter your apparatus, channel their feedback to speed up your engine rather than bogging down.",
   "1. Route electromagnetic flux paths so that output loading reinforces rotor momentum instead of opposing it.\n2. Exploit magnetic saturation points to shift phase angles, turning counter-torque into forward torque.\n3. Test circuits under dead-short conditions to observe whether voltage drops or accelerating resonance occurs."),

  (10, "Howard Johnson's Permanent Magnet Motor and Spatial Flux Paths",
   "The permanent magnet motor invented by Howard R. Johnson (US Patent 4,151,431). Kelly breaks down Johnson's revolutionary curved stator magnets and paired armature magnets that generate continuous unidirectional rotary motion exclusively from the intrinsic spin of permanent magnetic dipoles, requiring zero electrical input.",
   "Johnson recognized that the magnetic field is not a static conservative circle, but a dynamic, twisting vortex. By shaping the pole faces with proprietary curvatures and precise air gaps, he created a continuous magnetic gradient where the armature is perpetually pulled forward into a focus of attraction and pushed out before reaching equilibrium, producing free mechanical work.",
   "A permanent magnet is not dead metal; it is a permanent electron spin vortex. Arrange magnetic geometries with non-linear spatial gradients, and the spin of subatomic particles will propel your motor indefinitely.",
   "1. Shape magnetic pole geometries with asymmetrical curvatures to prevent equilibrium locking (cogging).\n2. Use multi-layer ceramic and rare-earth magnetic arrays to guide magnetic flux into continuous rotary vectors.\n3. Avoid mechanical switches where pure permanent magnet field manipulation can sustain motion."),

  (11, "Robert Adams' Pulsed Reluctance Motor and Back-EMF Recovery",
   "The high-efficiency pulsed reluctance motor developed by New Zealand electrical engineer Robert Adams. Kelly examines Adams' ultra-low-current motor design, which achieves efficiencies well above 100% by timing short DC pulses to soft-iron rotor poles and capturing the 1,000-volt inductive collapse spikes with ultra-fast diodes.",
   "Adams discovered that an electromagnetic coil should only be pulsed for a fraction of a millisecond when the rotor pole is already leaving the stator pole piece. By minimizing pulse duration, magnetic attraction does mechanical work while the colossal high-voltage back-EMF generated upon switch shutoff is routed to charge auxiliary batteries.",
   "Timing is everything in power extraction. Pulse with surgical brevity at the exact moment of mechanical separation, then harvest the gigantic inductive backlash that follows.",
   "1. Shorten your electrical duty cycle to less than 5% to minimize ohmic heating while maintaining maximum torque.\n2. Deploy high-speed fast-recovery diodes to capture the full inductive collapse spike into capacitor banks.\n3. Calibrate rotor-stator timing with optical sensors to ensure pinpoint synchronization under varying loads."),

  (12, "Lester Hendershot's Magnetic Compass Harmonic Field Generator",
   "The mysterious solid-state power generator invented by Lester J. Hendershot, which generated hundreds of watts of power by orienting its tuned basket-weave coils and magnetic reeds directly to the Earth's geomagnetic field. Kelly provides schematics, coil winding ratios, and historical documentation of Hendershot's public demonstrations.",
   "Hendershot realized that the Earth is a colossal magnetic dynamo pulsing with planetary audio frequencies. By building interlocking cylindrical basket-weave coils with split-core soft-iron rings and tuned metallic reeds, his circuit fell into resonant phase with the planetary magnetic field, extracting steady power without a single moving mechanical part.",
   "Align your receiver with the planetary grid. The Earth itself is a massive spinning generator; when your circuitry matches its harmonic frequency and compass orientation, power flows directly from the telluric currents.",
   "1. Experiment with basket-weave, non-inductive coil windings to cancel parasitic capacitance and maximize RF resonance.\n2. Orient sensitive electromagnetic harvesting systems along the magnetic North-South planetary axis.\n3. Integrate mechanical reed resonators with inductive coils to create cross-domain electro-acoustic coupling."),

  (13, "Parametric Resonance and Inductive Reactance Energy Harvesting",
   "The mathematical and engineering principles of parametric oscillation in electric circuits. Kelly reviews Soviet and American research into variable inductance and capacitance systems (Mandelstam and Papalexi), showing how modulating a circuit's parameter at twice its fundamental resonant frequency pumps etheric energy directly into the tank.",
   "In ordinary resonance, energy is injected via an external driving voltage. In parametric resonance, the circuit's inductance or capacitance is mechanically or electronically varied in time with the phase oscillation. This mechanical or magnetic modulation pumps energy into the system without an external electrical source, causing oscillations to grow exponentially.",
   "Do not just pump energy into a fixed container; modulate the parameters of the container itself in rhythm with the wave. Modulating system capacity at the right frequency amplifies power exponentially from the background.",
   "1. Build circuits that dynamically alter inductance using saturable ferrite cores modulated by high-frequency signals.\n2. Tune parametric pump frequencies to exactly double the resonant frequency of the primary tank circuit.\n3. Use parametric amplification to pull weak signals or ambient background voltages above the noise floor."),

  (14, "Solid-State Zero-Point Taps and Piezo-Electric Etheric Couplers",
   "Kelly explores solid-state approaches to free energy conversion that eliminate all moving parts. He analyzes piezoelectric crystal lattices, electret polymer films, and high-frequency ferrite diodes that extract thermal and quantum vacuum fluctuations, transforming ambient heat and etheric jitter into coherent direct current.",
   "Every crystal and semiconductor lattice vibrates continuously due to zero-point quantum vacuum fluctuations and thermal agitation. By utilizing asymmetrical diode boundaries, nanostructured metamaterials, and ferroelectric crystal arrays, this microscopic chaos is rectified into macroscopic electrical power, creating eternal solid-state batteries.",
   "The microscopic world is in constant turbulent motion. Harnessing that jitter requires microscopic non-reciprocal structures that permit energy to flow in one direction only, converting background noise into direct power.",
   "1. Study ferroelectric and electret materials capable of maintaining permanent electrostatic polarization.\n2. Design asymmetric semiconductor junctions that rectify ambient electromagnetic and thermal noise.\n3. Integrate solid-state piezo-transducers with resonant acoustic cavities to harvest ambient kinetic vibrations."),

  (15, "Overcoming Lenz's Law: Geometric and Timing Strategies for Motor Efficiency",
   "A deep technical synthesis of methods used by advanced inventors to circumvent or neutralize Lenz's Law counter-torque. Kelly categorizes eight distinct engineering strategies: magnetic shielding, geometric field cancellation, asymmetrical pulse timing, homopolar rotation, magnetic flux deflection, delayed back-EMF, parametric switching, and resonant feedback.",
   "Lenz's Law is not an insurmountable cosmic barrier, but a specific consequence of symmetrical closed-circuit design. When an engineer introduces magnetic shields (such as high-permeability Mu-metal), shapes pole faces with spiral angles, or delays inductive discharge until the rotor is past the top-dead-center alignment, counter-torque vanishes and efficiency skyrockets beyond unity.",
   "Rules of thumb in engineering are often merely descriptions of standard symmetric designs. Break the symmetry, alter the timing, shield the feedback, and the supposed laws that held you back dissolve completely.",
   "1. Use Mu-metal or ferrite shields to isolate magnetic poles during the approach phase, exposing them only during departure.\n2. Offset stator coils angularly so induced magnetic repulsion assists forward rotation instead of braking.\n3. Delay current cutoff until mechanical geometry guarantees that induced counter-fields push the rotor forward."),

  (16, "Building Independent Distributed Energy Sovereignty and Field Prototypes",
   "The strategic handbook for building practical free energy hardware, establishing off-grid power resilience, and surviving corporate and regulatory opposition. Kelly provides fabrication guidelines, workbench safety protocols for high-voltage testing, and instructions for open-sourcing schematics to prevent suppression by centralized monopolies.",
   "The ultimate battle for human freedom is the battle for decentralized energy. Centralized utilities and petro-conglomerates use control over power grids to dictate economic and physical survival. By fabricating distributed, localized energy conversion hardware and sharing plans across sovereign networks, individuals and communities establish unbreakable autonomy.",
   "True freedom is impossible while you are plugged into someone else's power meter. Build your own power generators, master high-voltage safety, open-source your breakthroughs, and achieve complete energetic independence.",
   "1. Construct hands-on workbench prototypes using accessible, off-the-shelf components before scaling to complex builds.\n2. Distribute technical schematics across redundant decentralized nodes to ensure the knowledge can never be erased.\n3. Combine renewable solar, thermal, and resonant over-unity circuits into a resilient, multi-tiered sovereign micro-grid.")
]

kelly_free_energy_book = {
    "id": "book_kelly_free_energy",
    "title": "The Manual of Free Energy Devices and Systems",
    "author": "D.A. Kelly",
    "year": 1987,
    "category": "Forbidden Science & Scalar Tech",
    "pdfFile": "The Manual of Free Energy Devices and Systems.pdf",
    "addedAt": "23 October 2026",
    "bookmarkedChapter": 1,
    "completedChapters": [],
    "userNotes": {},
    "summary": "D.A. Kelly's comprehensive technical manual surveying over-unity motors, radiant energy circuits, non-equilibrium magnetic motors, and solid-state energy taps. Examining Nikola Tesla's radiant energy receivers, T. Henry Moray's cold cathode valves, John Searl's levity discs, Viktor Schauberger's implosion turbines, Joseph Newman's gyroscopic coil, and Edwin Gray's pulsed discharge circuits, this work exposes the engineering principles of drawing power from the zero-point vacuum.",
    "corePrinciples": [
        "The vacuum of space is not void but a turbulent sea of zero-point radiant energy waiting for non-equilibrium resonance.",
        "Sharp, unipolar high-voltage impulses break the thermodynamic symmetry of closed electrical circuits, releasing cold electric over-unity power.",
        "Vortex implosion and magnetic gradient acceleration tap kinetic etheric density rather than combusting limited fossil material.",
        "Self-sustaining magnetic motors utilize critical rotor-stator geometry and pulsed timing to circumvent Lenz's Law counter-torque."
    ],
    "tacticalLaws": [
        "Engineer every system to harness environmental gradients and ambient resonance rather than relying solely on brute-force inputs.",
        "Study Nikola Tesla's spark-gap and cold discharge principles to understand how steep voltage gradients unlock etheric current.",
        "Protect proprietary energy innovations with multi-layered decentralized documentation and localized off-grid sovereignty."
    ],
    "totalPages": 128,
    "readingStatus": "want_to_read",
    "chapters": []
}

for item in kelly_free_energy_chs:
    num, title, summary, full_text, lesson, how_to_act = item
    ch = {
        "number": num,
        "title": clean(title),
        "summary": clean(summary),
        "fullText": clean(full_text),
        "poseidonLesson": clean(lesson),
        "howToAct": clean(how_to_act)
    }
    kelly_free_energy_book["chapters"].append(ch)

books_part1.append(kelly_free_energy_book)

with open("/tmp/books_part1.json", "w") as f:
    json.dump(books_part1, f, indent=2)

print(f"Saved part 1 with {len(books_part1)} books: Anderson Occultism ({len(anderson_occultism_book['chapters'])} chs), Kelly Free Energy ({len(kelly_free_energy_book['chapters'])} chs)")

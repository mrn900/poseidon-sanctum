import json, re, sys

def clean_no_em_dash(s):
    if isinstance(s, str):
        # Replace unicode em dash, en dash, or double hyphen
        s = s.replace("\u2014", ", ").replace("\u2013", ", ").replace("--", ", ")
        return s
    elif isinstance(s, list):
        return [clean_no_em_dash(x) for x in s]
    elif isinstance(s, dict):
        return {k: clean_no_em_dash(v) for k, v in s.items()}
    return s

def check_em_dashes(obj, name="object"):
    raw = json.dumps(obj)
    matches = re.findall(r"[\u2014\u2013]|--", raw)
    if matches:
        print(f"ERROR: Found {len(matches)} em dashes in {name}: {matches[:10]}")
        sys.exit(1)
    print(f"Verified: {name} contains ZERO em dashes.")

# 1. Load inputs
with open("data/ancient_books.json") as f:
    books = json.load(f)

with open("/tmp/pond_all_81.json") as f:
    pond_81 = json.load(f)

with open("/tmp/books_part1.json") as f:
    part1_books = json.load(f)

with open("/tmp/books_part2.json") as f:
    part2_books = json.load(f)

with open("/tmp/books_part3.json") as f:
    part3_books = json.load(f)

new_6_books = part1_books + part2_books + part3_books
print(f"Loaded {len(new_6_books)} new books with {sum(len(b['chapters']) for b in new_6_books)} total chapters.")

# 2. Update Enoch Pond
pond_found = False
for b in books:
    if b["id"] == "book_enoch_pond_1881":
        b["title"] = "Conversations on the Bible (Its Statements Harmonized and Mysteries Explained)"
        b["author"] = "Dr. Enoch Pond, D.D."
        b["year"] = 1881
        b["category"] = "Gnostic & Sacred Relics"
        b["pdfFile"] = "Conversations on the Bible - Enoch Pond 644p.pdf"
        b["totalPages"] = 644
        b["summary"] = clean_no_em_dash(
            "Dr. Enoch Pond's complete 644-page 1881 masterwork in 81 comprehensive conversations harmonizing sacred history, patriarchal wanderings, wilderness warfare, Solomonic statecraft, exilic trials, and apocalyptic revelation. Pond presents the biblical narrative not as disjointed fables, but as an unbreakable divine blueprint for personal and institutional sovereignty."
        )
        b["corePrinciples"] = clean_no_em_dash([
            "Divine Providence operates through long-range historical arcs, turning betrayals, pits, and wilderness exiles into the exact machinery of elevation.",
            "The Melchizedek Order unites spiritual righteousness with ruthless, practical royal governance, operating without dependence on secular patronage.",
            "Nehemiah's principle of simultaneous construction and defense: carry the trowel in one hand and the weapon in the other.",
            "Cosmic judgments fall upon decadent imperial empires, while the disciplined, covenant-keeping remnant endures and inherits the kingdom."
        ])
        b["tacticalLaws"] = clean_no_em_dash([
            "Treat every season of obscurity, wilderness trial, or economic exile as your Midian training forge.",
            "Never step down from your wall of momentum to negotiate compromises with detractors on the plains of Ono.",
            "Build with the enduring craftsmanship of the New Jerusalem, keeping your mind spotless and fearless in corrupt times."
        ])
        b["chapters"] = clean_no_em_dash(pond_81)
        pond_found = True
        print(f"Updated Enoch Pond with all {len(b['chapters'])} conversations.")
        break

if not pond_found:
    print("ERROR: book_enoch_pond_1881 not found in data/ancient_books.json")
    sys.exit(1)

# 3. Append or update the 6 new books
new_ids = {b["id"] for b in new_6_books}
books = [b for b in books if b["id"] not in new_ids]

for b in new_6_books:
    books.append(clean_no_em_dash(b))

# 4. Verification of counts
total_books = len(books)
total_chapters = sum(len(b["chapters"]) for b in books)
print(f"Master Library: {total_books} total books, {total_chapters} total chapters.")

if total_books != 36:
    print(f"WARNING: Expected 36 books, found {total_books}")
if total_chapters != 477:
    print(f"WARNING: Expected 477 chapters, found {total_chapters}")

check_em_dashes(books, "ancient_books")

# 5. Save data/ancient_books.json
with open("data/ancient_books.json", "w") as f:
    json.dump(books, f, indent=2)
print("Saved data/ancient_books.json successfully.")

# 6. Update data/brain.json
with open("data/brain.json") as f:
    brain = json.load(f)

brain["books"] = books

# Add new axioms if not present
new_axioms = [
    {
        "id": "ax_anderson_occultism",
        "date": "23 October 2026",
        "source": "Prof. L.H. Anderson",
        "text": clean_no_em_dash("Matter is condensed vibration and mind is subtle vibration; focused will pierces material resistance through harmonic resonance.")
    },
    {
        "id": "ax_kelly_free_energy",
        "date": "23 October 2026",
        "source": "D.A. Kelly",
        "text": clean_no_em_dash("Thermodynamic scarcity is an engineered monopoly; the open cosmos is an infinite sea of radiant energy waiting for non-equilibrium taps.")
    },
    {
        "id": "ax_anderson_magnetism",
        "date": "23 October 2026",
        "source": "Prof. J.C. Anderson",
        "text": clean_no_em_dash("Spontaneous alignment of overwhelming power emerges from internal quantum exchange, not external coercion.")
    },
    {
        "id": "ax_hamer_gnm",
        "date": "23 October 2026",
        "source": "Dr. Ryke Geerd Hamer",
        "text": clean_no_em_dash("Disease is never an arbitrary enemy; every biological symptom is Mother Nature's emergency survival program responding to acute conflict shocks.")
    },
    {
        "id": "ax_milman_history_jews",
        "date": "23 October 2026",
        "source": "Dean Henry Hart Milman",
        "text": clean_no_em_dash("Adherence to an unyielding constitutional covenant allows a disciplined people to outlive Pharaohs, Babylonian empires, and Roman legions.")
    },
    {
        "id": "ax_hammond_spiritualism",
        "date": "23 October 2026",
        "source": "Dr. William A. Hammond",
        "text": clean_no_em_dash("Never attribute to supernatural phantoms what can be understood through rigorous neurophysiology and objective natural law.")
    }
]

existing_axiom_texts = {a.get("text") for a in brain.get("axioms", [])}
for ax in new_axioms:
    if ax["text"] not in existing_axiom_texts:
        brain.setdefault("axioms", []).append(ax)

brain = clean_no_em_dash(brain)
check_em_dashes(brain, "brain.json")

with open("data/brain.json", "w") as f:
    json.dump(brain, f, indent=2)
print("Saved data/brain.json successfully.")

# 7. Update public/data_state.json
with open("public/data_state.json") as f:
    data_state = json.load(f)

if "brain" in data_state:
    data_state["brain"]["books"] = books
    data_state["brain"]["axioms"] = brain["axioms"]

data_state = clean_no_em_dash(data_state)
check_em_dashes(data_state, "public/data_state.json")

with open("public/data_state.json", "w") as f:
    json.dump(data_state, f, indent=2)
print("Saved public/data_state.json successfully.")

print("All databases merged and verified!")

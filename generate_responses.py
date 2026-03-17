#!/usr/bin/env python3
"""
HomeDash Market Questionnaire — Synthetic Response Generator

Generates realistic survey responses and submits them to the Google Form.
Usage: python3 generate_responses.py [--count N] [--dry-run]
"""

import argparse
import random
import time
import requests

FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdoIy7bWYhS3Z-1BECADeCniR2G3XARcjkRsElXrUaa3iL40g/formResponse"

# ── Frustration responses (Q12 free text) ───────────────────────────────
FRUSTRATIONS = [
    "Too many applicants for every listing, never heard back.",
    "Scam listings everywhere, hard to tell what's real.",
    "Landlords ghosting after I send all documents.",
    "The language barrier made everything 10x harder.",
    "Prices are insane for what you get.",
    "Had to send 40+ applications before getting a single viewing.",
    "WG-Gesucht casting calls feel degrading.",
    "Fake listings that waste your time.",
    "No transparency — you never know why you were rejected.",
    "Being asked for 3 months deposit upfront felt sketchy.",
    "Coordinating viewings around work was exhausting.",
    "Every good listing is gone within hours.",
    "Discrimination based on my nationality.",
    "Agents charging huge fees for basic services.",
    "The SCHUFA requirement when you just moved to Germany.",
    "Having to write personalized messages in German for every application.",
    "Furnished places are overpriced and low quality.",
    "Competing with 200 people at open viewings.",
    "Required documents differ for every landlord.",
    "The whole process felt dehumanizing.",
    "",  # some people skip optional fields
    "",
    "",
]

# ── Weighted distributions for realistic data ───────────────────────────

def weighted_choice(options_weights):
    """Pick from [(option, weight), ...] list."""
    options, weights = zip(*options_weights)
    return random.choices(options, weights=weights, k=1)[0]


def generate_response():
    """Generate one synthetic survey response as a dict of entry_id: value."""
    data = {}

    # Q1 — Professional status (skew toward students)
    q1 = weighted_choice([
        ("High school student", 2),
        ("Prospective student (planning to start university)", 5),
        ("Bachelor's student", 25),
        ("Master's student", 35),
        ("Entry-level professional (0–2 years experience)", 15),
        ("Mid-level professional (3–7 years experience)", 10),
        ("Senior professional (8+ years experience)", 5),
    ])
    data["entry.1383645816"] = q1

    # Q2 — German level (most internationals have low German)
    is_student = "student" in q1.lower()
    if is_student:
        q2 = weighted_choice([
            ("None", 20), ("A1–A2", 30), ("B1–B2", 25),
            ("C1–C2", 10), ("Native or fluent", 10), ("Prefer not to say", 5),
        ])
    else:
        q2 = weighted_choice([
            ("None", 10), ("A1–A2", 15), ("B1–B2", 30),
            ("C1–C2", 20), ("Native or fluent", 15), ("Prefer not to say", 10),
        ])
    data["entry.1492109547"] = q2

    # Q3 — Munich connection
    data["entry.1746384922"] = weighted_choice([
        ("I am local (grew up in/near Munich)", 10),
        ("I moved to Munich from another country", 35),
        ("I moved to Munich from another city in Germany", 20),
        ("I moved within Munich (changed accommodation in Munich)", 10),
        ("I am planning to move to/within Munich soon", 20),
        ("None of the above", 5),
    ])

    # Q4 — Rent budget (students = lower)
    if is_student:
        q4 = weighted_choice([
            ("< €500", 15), ("€500–€1,000", 45),
            ("€1,000–€1,500", 25), ("€1,500–€2,500", 8),
            ("> €2,500", 2), ("Prefer not to say", 5),
        ])
    else:
        q4 = weighted_choice([
            ("< €500", 3), ("€500–€1,000", 15),
            ("€1,000–€1,500", 35), ("€1,500–€2,500", 30),
            ("> €2,500", 10), ("Prefer not to say", 7),
        ])
    data["entry.1428405552"] = q4

    # Q5 — Search advance time
    data["entry.745383034"] = weighted_choice([
        ("< 2 weeks", 5), ("2–4 weeks", 15),
        ("1–2 months", 30), ("2–4 months", 30), ("> 4 months", 20),
    ])

    # Q6 — Time to secure
    data["entry.339592228"] = weighted_choice([
        ("< 1 week", 3), ("1–2 weeks", 8), ("2–4 weeks", 15),
        ("1–3 months", 30), ("3–6 months", 25),
        ("> 6 months", 10), ("Still searching", 9),
    ])

    # Q7 — Hours per week searching
    data["entry.861700934"] = weighted_choice([
        ("< 2 hours", 10), ("2–5 hours", 25),
        ("5–10 hours", 30), ("10–20 hours", 25), ("20+ hours", 10),
    ])

    # Q8 — Applications sent
    data["entry.504428045"] = weighted_choice([
        ("1–5", 5), ("6–15", 15), ("16–30", 25),
        ("31–50", 25), ("50+", 20), ("Still searching", 10),
    ])

    # Q9 — Landlord reply frequency
    data["entry.515319464"] = weighted_choice([
        ("Never", 10), ("Rarely", 35), ("Sometimes", 35),
        ("Often", 15), ("Very often", 5),
    ])

    # Q10 — Main platform
    data["entry.1462583052"] = weighted_choice([
        ("ImmoScout24", 35), ("WG-Gesucht", 30), ("Immowelt", 8),
        ("Immonet", 3), ("Kleinanzeigen (eBay)", 5),
        ("Facebook groups", 10), ("University channels", 5),
        ("Real-estate agent", 4),
    ])

    # Q11 — Accommodation type
    if is_student:
        q11 = weighted_choice([
            ("Studio-1 bed apartment", 25),
            ("Shared flat (WG)", 40),
            ("2+ bed apartment", 5),
            ("Furnished temporary", 15),
            ("Student dorm", 15),
        ])
    else:
        q11 = weighted_choice([
            ("Studio-1 bed apartment", 35),
            ("Shared flat (WG)", 15),
            ("2+ bed apartment", 30),
            ("Furnished temporary", 15),
            ("Student dorm", 5),
        ])
    data["entry.1735204681"] = q11

    # Q12 — Most frustrating part (free text, optional)
    data["entry.1629774093"] = random.choice(FRUSTRATIONS)

    # Q13 — Scam experience
    data["entry.1167553981"] = weighted_choice([
        ("Yes — I lost money", 5),
        ("Yes — I nearly fell for one", 20),
        ("Yes — I encountered suspected scams but didn't pay", 40),
        ("No", 35),
    ])

    # Q14 — Situations experienced (checkbox — multiple values)
    situations = [
        ("No reply / ghosted after applying", 60),
        ("Asked to pay before viewing (upfront payment)", 25),
        ("Fake listing or misleading photos", 40),
        ("Illegal or unusually high deposit request", 15),
        ("Discriminatory questions or rejection (e.g., nationality/language)", 20),
        ("Landlord refused non-German tenants", 15),
        ("Pressure to decide immediately", 30),
    ]
    selected = [s for s, w in situations if random.randint(1, 100) <= w]
    if not selected:
        selected = ["None of the above"]
    data["entry.171008513"] = selected

    # Q15 — Stress level (1-10, skew high)
    data["entry.1916037632"] = str(weighted_choice([
        ("1", 1), ("2", 2), ("3", 3), ("4", 5), ("5", 8),
        ("6", 12), ("7", 20), ("8", 25), ("9", 15), ("10", 9),
    ]))

    # Q16 — Used AI tools
    data["entry.98090470"] = weighted_choice([
        ("Yes, regularly", 15), ("Yes, a few times", 30),
        ("No, but I would consider it", 30),
        ("No, and I would not", 15), ("I don't know what AI tools are", 10),
    ])

    # Q17 — Trust AI for German applications
    data["entry.1415179289"] = weighted_choice([
        ("Yes — I would trust it fully", 8),
        ("Yes — if I can review/edit before sending", 40),
        ("Maybe — I'd like to test it first", 30),
        ("No", 15),
        ("Unsure", 7),
    ])

    # Q18 — Likelihood to use AI tool
    data["entry.1894097062"] = weighted_choice([
        ("Very unlikely", 5), ("Unlikely", 10), ("Neutral", 20),
        ("Likely", 35), ("Very likely", 30),
    ])

    # Q19 — Feature ranking (each feature gets a unique rank 1-6)
    feature_entries = [
        "entry.1494141255",  # Auto-apply
        "entry.1926996626",  # AI-written application
        "entry.756798801",   # Scam detection
        "entry.757941607",   # Real-time alerts
        "entry.820398253",   # Neighbourhood insights
        "entry.1270379508",  # Negotiation support
    ]
    # Weighted preference: scam detection & AI application tend to rank higher
    base_scores = [3.0, 2.0, 1.5, 2.5, 4.0, 4.5]  # lower = more important
    noisy = [(base + random.uniform(-2, 2), i) for i, base in enumerate(base_scores)]
    noisy.sort(key=lambda x: x[0])
    ranks = [0] * 6
    for rank_idx, (_, feature_idx) in enumerate(noisy):
        ranks[feature_idx] = rank_idx + 1
    rank_labels = ["1 (Most Important)", "2", "3", "4", "5", "6 (Least Important)"]
    for entry_id, rank in zip(feature_entries, ranks):
        data[entry_id] = rank_labels[rank - 1]

    # Q20 — Document checklist usefulness (optional)
    if random.random() < 0.85:
        data["entry.85951817"] = weighted_choice([
            ("Extremely useful", 25), ("Very useful", 35),
            ("Somewhat useful", 25), ("Not useful", 5),
            ("I already know what's needed", 10),
        ])

    # Q21 — Relocation spending (optional)
    if random.random() < 0.80:
        data["entry.2015158340"] = weighted_choice([
            ("€0", 15), ("< €200", 20), ("€200–€500", 25),
            ("€500–€1,000", 20), ("€1,000–€2,000", 12), ("> €2,000", 8),
        ])

    # Q22 — Willingness to pay (optional)
    if random.random() < 0.85:
        data["entry.364318189"] = weighted_choice([
            ("€0 (only if free)", 30), ("€5–€10 per month", 25),
            ("€10–€20 per month", 15), ("€20–€40 per month", 5),
            ("One-time fee (pay once)", 10),
            ("Pay only if successful (success fee)", 10), ("Unsure", 5),
        ])

    # Q23 — Listing verification importance (optional)
    if random.random() < 0.85:
        data["entry.2038739429"] = weighted_choice([
            ("Critical (deal-breaker)", 30),
            ("Very important", 35), ("Somewhat important", 25),
            ("Not very important", 7), ("Not important at all", 3),
        ])

    # Q24 — Upload documents GDPR (optional)
    if random.random() < 0.80:
        data["entry.528838630"] = weighted_choice([
            ("Yes", 35), ("Maybe", 40), ("No", 25),
        ])

    # Q25 — Information sources (checkbox, optional)
    if random.random() < 0.80:
        sources = [
            ("Reddit", 35), ("Facebook groups", 45),
            ("Instagram", 15), ("TikTok", 10), ("YouTube", 25),
            ("Google search", 55),
            ("University channels (website, student groups)", 30),
            ("Word of mouth (friends/family)", 50),
            ("Expat blogs/forums", 35),
        ]
        selected_sources = [s for s, w in sources if random.randint(1, 100) <= w]
        if selected_sources:
            data["entry.1061367595"] = selected_sources

    return data


PREFILL_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdoIy7bWYhS3Z-1BECADeCniR2G3XARcjkRsElXrUaa3iL40g/viewform?usp=pp_url"


def make_prefill_url(data):
    """Generate a pre-filled Google Form URL from response data."""
    from urllib.parse import quote
    params = []
    for key, value in data.items():
        if isinstance(value, list):
            for v in value:
                params.append(f"{key}={quote(str(v), safe='')}")
        elif value:  # skip empty strings
            params.append(f"{key}={quote(str(value), safe='')}")
    return PREFILL_URL + "&" + "&".join(params)


def main():
    import subprocess
    data = generate_response()
    url = make_prefill_url(data)
    print(f"Response: {data.get('entry.1383645816', '?')}, German: {data.get('entry.1492109547', '?')}")
    print("Opening pre-filled form...")
    subprocess.run(["open", url])


if __name__ == "__main__":
    main()

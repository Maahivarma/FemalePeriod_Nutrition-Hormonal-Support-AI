from datetime import date, timedelta

TODAY = date.today()


def months_ago(m: int):
    return TODAY - timedelta(days=m * 30)


DEMO_PERSONAS = {
    "asha": {
        "name": "Asha",
        "age": 24,
        "profile": "Regular and healthy cycle",
        "cycle_length": 28,
        "health_notes": [],
        "cycles": [
            {"period_start": months_ago(2), "bleeding_days": 5, "mood": "calm", "symptoms": ["mild cramps"]},
            {"period_start": months_ago(1), "bleeding_days": 5, "mood": "stable", "symptoms": []},
            {"period_start": TODAY - timedelta(days=7), "bleeding_days": 5, "mood": "low energy", "symptoms": ["tiredness"]},
        ],
        "insight": "Your cycle has been steady. Gentle care and routine suit your body well."
    },
    "priya": {
        "name": "Priya",
        "age": 27,
        "profile": "Mild thyroid and stress-related changes",
        "cycle_length": 33,
        "health_notes": ["thyroid", "weight"],
        "cycles": [
            {"period_start": months_ago(2) + timedelta(days=5), "bleeding_days": 6, "mood": "irritated", "symptoms": ["bloating"]},
            {"period_start": months_ago(1) + timedelta(days=7), "bleeding_days": 6, "mood": "tired", "symptoms": ["fatigue", "acne"]},
            {"period_start": TODAY - timedelta(days=10), "bleeding_days": 6, "mood": "low", "symptoms": ["heaviness"]},
        ],
        "insight": "Your rhythm shows mild delays. Sleep, stress, and nourishment can help restore balance."
    },
    "riya": {
        "name": "Riya",
        "age": 22,
        "profile": "Irregular cycle and high stress",
        "cycle_length": 40,
        "health_notes": ["stress", "poor sleep"],
        "cycles": [
            {"period_start": months_ago(3), "bleeding_days": 7, "mood": "very low", "symptoms": ["heavy cramps"]},
            {"period_start": months_ago(1), "bleeding_days": 7, "mood": "anxious", "symptoms": ["back pain"]},
            {"period_start": TODAY - timedelta(days=18), "bleeding_days": 7, "mood": "exhausted", "symptoms": ["heavy bleeding"]},
        ],
        "insight": "Stress may be affecting your cycle. Rest, grounding, and gentle care are important now."
    }
}


def get_persona(pid: str):
    return DEMO_PERSONAS.get(pid.lower())

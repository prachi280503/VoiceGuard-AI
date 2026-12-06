
import re


PATTERNS = {
    "EMAIL": r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b",
    "PHONE": r"(?<!\d)(?:\+91[- ]?)?[6-9]\d{9}(?!\d)",
    "CARD_NUMBER": r"(?<!\d)(?:\d[ -]?){15}\d(?!\d)"
}


def detect_pii(transcript: str) -> list[str]:
    detected = []

    for pii_type, pattern in PATTERNS.items():
        if re.search(pattern, transcript):
            detected.append(pii_type)

    return detected

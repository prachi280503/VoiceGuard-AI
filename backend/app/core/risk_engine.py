
def calculate_risk(
    pii_types: list[str],
    violations: list[str],
    disclosure_present: bool
):
    score = 0

    score += len(pii_types) * 15
    score += len(violations) * 30

    if not disclosure_present:
        score += 20

    score = min(score, 100)

    if score >= 70:
        level = "CRITICAL"
    elif score >= 40:
        level = "HIGH"
    elif score >= 20:
        level = "MEDIUM"
    else:
        level = "LOW"

    return score, level

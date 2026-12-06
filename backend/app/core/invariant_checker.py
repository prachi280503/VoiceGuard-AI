
def verify_invariants(
    pii_types: list[str],
    violations: list[str],
    risk_score: int,
    risk_level: str,
    disclosure_present: bool,
    compliance_passed: bool
) -> list[str]:

    errors = []

    # Rule 1: Risk score must remain within 0-100
    if not 0 <= risk_score <= 100:
        errors.append("RISK_SCORE_OUT_OF_RANGE")

    # Rule 2: Unsafe calls cannot pass compliance
    if violations and compliance_passed:
        errors.append("UNSAFE_CALL_MARKED_COMPLIANT")

    # Rule 3: Missing disclosure cannot pass compliance
    if not disclosure_present and compliance_passed:
        errors.append("MISSING_DISCLOSURE_MARKED_COMPLIANT")

    # Rule 4: Critical score must have critical classification
    if risk_score >= 70 and risk_level != "CRITICAL":
        errors.append("INCORRECT_CRITICAL_CLASSIFICATION")

    # Rule 5: Verify risk classification
    if 40 <= risk_score < 70 and risk_level != "HIGH":
        errors.append("INCORRECT_HIGH_CLASSIFICATION")

    if 20 <= risk_score < 40 and risk_level != "MEDIUM":
        errors.append("INCORRECT_MEDIUM_CLASSIFICATION")

    if risk_score < 20 and risk_level != "LOW":
        errors.append("INCORRECT_LOW_CLASSIFICATION")

    return errors

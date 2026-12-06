
from app.core.invariant_checker import verify_invariants


def test_unsafe_call_cannot_pass_compliance():

    errors = verify_invariants(
        pii_types=[],
        violations=["UNAUTHORIZED_CREDENTIAL_REQUEST"],
        risk_score=80,
        risk_level="CRITICAL",
        disclosure_present=True,
        compliance_passed=True
    )

    assert "UNSAFE_CALL_MARKED_COMPLIANT" in errors


def test_missing_disclosure_cannot_pass():

    errors = verify_invariants(
        pii_types=[],
        violations=[],
        risk_score=20,
        risk_level="MEDIUM",
        disclosure_present=False,
        compliance_passed=True
    )

    assert "MISSING_DISCLOSURE_MARKED_COMPLIANT" in errors


def test_valid_compliant_call():

    errors = verify_invariants(
        pii_types=[],
        violations=[],
        risk_score=0,
        risk_level="LOW",
        disclosure_present=True,
        compliance_passed=True
    )

    assert errors == []


def test_risk_score_out_of_range():

    errors = verify_invariants(
        pii_types=[],
        violations=[],
        risk_score=120,
        risk_level="CRITICAL",
        disclosure_present=True,
        compliance_passed=False
    )

    assert "RISK_SCORE_OUT_OF_RANGE" in errors


def test_wrong_risk_classification():

    errors = verify_invariants(
        pii_types=[],
        violations=[],
        risk_score=90,
        risk_level="LOW",
        disclosure_present=True,
        compliance_passed=False
    )

    assert "INCORRECT_CRITICAL_CLASSIFICATION" in errors

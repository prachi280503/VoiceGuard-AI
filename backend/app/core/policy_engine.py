
POLICY_RULES = {
    "UNAUTHORIZED_CREDENTIAL_REQUEST": [
        "share your password",
        "tell me your otp",
        "send me your pin"
    ],
    "GUARANTEED_FINANCIAL_RETURNS": [
        "guaranteed returns",
        "risk free investment",
        "100% guaranteed profit"
    ],
    "MISLEADING_AUTHORITY": [
        "i am the bank manager",
        "i am a government official"
    ]
}


def detect_policy_violations(transcript: str) -> list[str]:
    text = transcript.lower()
    violations = []

    for policy, phrases in POLICY_RULES.items():
        if any(phrase in text for phrase in phrases):
            violations.append(policy)

    return violations

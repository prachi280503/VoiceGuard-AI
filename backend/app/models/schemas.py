
from pydantic import BaseModel, Field


# Request model for a single voice call
class CallRequest(BaseModel):
    call_id: str = Field(min_length=1, max_length=100)
    transcript: str = Field(min_length=1, max_length=50000)
    mandatory_disclosure_present: bool = False


# Response model for analysis
class AnalysisResponse(BaseModel):
    call_id: str
    pii_detected: bool
    pii_types: list[str]
    policy_violations: list[str]
    risk_score: int
    risk_level: str
    compliance_passed: bool


# Request model for bulk call processing
class BulkCallRequest(BaseModel):
    calls: list[CallRequest] = Field(
        min_length=1,
        max_length=100
    )

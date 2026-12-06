
import time

from fastapi import APIRouter, HTTPException

from app.models.schemas import CallRequest, BulkCallRequest

from app.core.pii_detector import detect_pii
from app.core.policy_engine import detect_policy_violations
from app.core.risk_engine import calculate_risk
from app.core.invariant_checker import verify_invariants

from app.services.audit_service import (
    save_audit_record,
    get_audit_record
)

router = APIRouter()


# ==========================================
# 1. SINGLE CALL ANALYSIS
# ==========================================

@router.post("/analyze")
def analyze_call(request: CallRequest):

    # Step 1: Detect sensitive personal information
    pii_types = detect_pii(request.transcript)

    # Step 2: Detect policy violations
    violations = detect_policy_violations(request.transcript)

    # Step 3: Calculate risk score
    risk_score, risk_level = calculate_risk(
        pii_types,
        violations,
        request.mandatory_disclosure_present
    )

    # Step 4: Initial compliance decision
    compliance_passed = (
        len(violations) == 0
        and request.mandatory_disclosure_present
    )

    # Step 5: Verify system invariants
    invariant_errors = verify_invariants(
        pii_types=pii_types,
        violations=violations,
        risk_score=risk_score,
        risk_level=risk_level,
        disclosure_present=request.mandatory_disclosure_present,
        compliance_passed=compliance_passed
    )

    # Step 6: Fail closed if invariants fail
    if invariant_errors:
        compliance_passed = False

    # Step 7: Save audit record
    audit_created = save_audit_record(
        call_id=request.call_id,
        pii_types=pii_types,
        violations=violations,
        risk_score=risk_score,
        risk_level=risk_level,
        compliance_passed=compliance_passed
    )

    # Step 8: Return analysis
    return {
        "call_id": request.call_id,
        "pii_detected": len(pii_types) > 0,
        "pii_types": pii_types,
        "policy_violations": violations,
        "risk_score": risk_score,
        "risk_level": risk_level,
        "compliance_passed": compliance_passed,
        "invariants_passed": len(invariant_errors) == 0,
        "invariant_errors": invariant_errors,
        "audit_record_created": audit_created
    }


# ==========================================
# 2. GET AUDIT RECORD
# ==========================================

@router.get("/audit/{call_id}")
def get_call_audit(call_id: str):

    record = get_audit_record(call_id)

    if record is None:
        raise HTTPException(
            status_code=404,
            detail="Audit record not found"
        )

    return record


# ==========================================
# 3. BULK CALL PROCESSING
# ==========================================

@router.post("/analyze/bulk")
def analyze_bulk_calls(request: BulkCallRequest):

    start_time = time.perf_counter()

    results = []
    successful = 0
    failed = 0

    # Process each call individually
    for call in request.calls:

        try:
            result = analyze_call(call)

            results.append({
                "status": "success",
                **result
            })

            successful += 1

        except Exception:
            results.append({
                "call_id": call.call_id,
                "status": "failed",
                "error": "Call analysis failed"
            })

            failed += 1

    # Calculate processing time
    elapsed_time = time.perf_counter() - start_time

    # Calculate throughput
    calls_per_second = (
        successful / elapsed_time
        if elapsed_time > 0
        else 0
    )

    return {
        "total_calls": len(request.calls),
        "successful": successful,
        "failed": failed,
        "processing_time_seconds": round(elapsed_time, 4),
        "calls_per_second": round(calls_per_second, 2),
        "results": results
    }

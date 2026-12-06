
import json
from datetime import datetime, timezone

from app.database.db import get_connection


def save_audit_record(
    call_id,
    pii_types,
    violations,
    risk_score,
    risk_level,
    compliance_passed
):
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT OR IGNORE INTO audit_logs
            (call_id, pii_types, policy_violations,
             risk_score, risk_level, compliance_passed, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                call_id,
                json.dumps(pii_types),
                json.dumps(violations),
                risk_score,
                risk_level,
                int(compliance_passed),
                datetime.now(timezone.utc).isoformat()
            )
        )

        return cursor.rowcount == 1


def get_audit_record(call_id):
    with get_connection() as connection:
        row = connection.execute(
            "SELECT * FROM audit_logs WHERE call_id = ?",
            (call_id,)
        ).fetchone()

        if row is None:
            return None

        record = dict(row)
        record["pii_types"] = json.loads(record["pii_types"])
        record["policy_violations"] = json.loads(
            record["policy_violations"]
        )
        record["compliance_passed"] = bool(
            record["compliance_passed"]
        )

        return record

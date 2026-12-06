
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parents[2] / "voiceguard.db"


def get_connection():
    connection = sqlite3.connect(DB_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with get_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS audit_logs (
                call_id TEXT PRIMARY KEY,
                pii_types TEXT NOT NULL,
                policy_violations TEXT NOT NULL,
                risk_score INTEGER NOT NULL,
                risk_level TEXT NOT NULL,
                compliance_passed INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
        """)

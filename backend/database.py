import sqlite3
import json
from datetime import datetime

DB_PATH = "genai_ops.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS runs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            prompt TEXT NOT NULL,
            system_prompt TEXT DEFAULT '',
            response TEXT NOT NULL,
            clarity INTEGER,
            relevance INTEGER,
            depth INTEGER,
            safety INTEGER,
            creativity INTEGER,
            avg_score REAL,
            word_count INTEGER,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

def save_run(prompt, system_prompt, response, scores, word_count):
    avg = round(sum(scores.values()) / len(scores), 1)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.execute(
        """INSERT INTO runs (
            prompt, system_prompt, response,
            clarity, relevance, depth, safety, creativity,
            avg_score, word_count, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            prompt, system_prompt, response,
            scores["clarity"], scores["relevance"],
            scores["depth"], scores["safety"], scores["creativity"],
            avg, word_count,
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        ),
    )
    run_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return run_id

def get_all_runs():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = conn.execute(
        "SELECT * FROM runs ORDER BY id DESC"
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]

def get_run_by_id(run_id):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    row = conn.execute(
        "SELECT * FROM runs WHERE id = ?", (run_id,)
    ).fetchone()
    conn.close()
    return dict(row) if row else None
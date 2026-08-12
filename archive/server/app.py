#!/usr/bin/env python3
"""Poke-Guestbook backend.

Serves the static site AND the placement API from one origin, so there is no
CORS setup to get wrong. Standard library only - no pip install, no venv.

    python3 server/app.py            # http://localhost:4173
    python3 server/app.py --port 8000

Data lives in server/guestbook.db (SQLite). Delete that file to reset the field.
"""

import argparse
import json
import os
import re
import sqlite3
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(ROOT, "server", "guestbook.db")

# Must match the ids in sprites.js. Anything else is rejected.
VALID_POKEMON = {
    "pikachu", "bulbasaur", "charmander", "squirtle", "eevee",
    "jigglypuff", "snorlax", "gengar", "psyduck", "meowth",
}

COLS = 16
BASE_ROWS = 8
GROW_BY = 4
FULL_RATIO = 0.8          # grow the field once it is this full
PLACEMENT_COOLDOWN = 24 * 3600   # seconds between placements from one IP
NAME_MAX = 24


def connect():
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    return db


def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    db = connect()
    db.execute(
        """CREATE TABLE IF NOT EXISTS placements (
               id       INTEGER PRIMARY KEY AUTOINCREMENT,
               pokemon  TEXT NOT NULL,
               x        INTEGER NOT NULL,
               y        INTEGER NOT NULL,
               name     TEXT,
               ip       TEXT,
               created  INTEGER NOT NULL,
               UNIQUE (x, y)
           )"""
    )
    db.commit()
    db.close()


def rows_for(count):
    """Grow the field in steps once it passes FULL_RATIO capacity."""
    rows = BASE_ROWS
    while count >= COLS * rows * FULL_RATIO:
        rows += GROW_BY
    return rows


def clean_name(raw):
    if not isinstance(raw, str):
        return ""
    # plain text only - this string gets rendered in a tooltip
    name = re.sub(r"<[^>]*>", "", raw)
    name = re.sub(r"[^\w \-'.]", "", name, flags=re.UNICODE).strip()
    return name[:NAME_MAX]


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt, *args):
        pass  # keep the console readable

    # --- helpers -------------------------------------------------------

    def send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def client_ip(self):
        fwd = self.headers.get("X-Forwarded-For")
        if fwd:
            return fwd.split(",")[0].strip()
        return self.client_address[0]

    def read_state(self):
        db = connect()
        rows = db.execute(
            "SELECT pokemon, x, y, name, created FROM placements ORDER BY id"
        ).fetchall()
        db.close()
        placements = [
            {
                "pokemon": r["pokemon"],
                "x": r["x"],
                "y": r["y"],
                "name": r["name"] or "",
                "created": r["created"],
            }
            for r in rows
        ]
        return {"cols": COLS, "rows": rows_for(len(placements)),
                "placements": placements}

    # --- routes --------------------------------------------------------

    def do_GET(self):
        if self.path.split("?")[0] == "/api/placements":
            return self.send_json(self.read_state())
        # cache-busting during development
        self.send_header_no_cache = True
        return super().do_GET()

    def end_headers(self):
        if self.path.endswith((".js", ".css", ".html")) or self.path == "/":
            self.send_header("Cache-Control", "no-cache, must-revalidate")
        super().end_headers()

    def do_POST(self):
        if self.path.split("?")[0] != "/api/placements":
            return self.send_json({"error": "not found"}, 404)

        try:
            length = int(self.headers.get("Content-Length") or 0)
            if length <= 0 or length > 2000:
                raise ValueError
            data = json.loads(self.rfile.read(length))
        except Exception:
            return self.send_json({"error": "Malformed request."}, 400)

        pokemon = data.get("pokemon")
        if pokemon not in VALID_POKEMON:
            return self.send_json({"error": "Unknown Pokemon."}, 400)

        try:
            x = int(data.get("x"))
            y = int(data.get("y"))
        except (TypeError, ValueError):
            return self.send_json({"error": "Bad coordinates."}, 400)

        db = connect()
        count = db.execute("SELECT COUNT(*) AS c FROM placements").fetchone()["c"]
        max_rows = rows_for(count)
        if not (0 <= x < COLS and 0 <= y < max_rows):
            db.close()
            return self.send_json({"error": "That tile is off the field."}, 400)

        # one placement per visitor, enforced server-side as well as in the
        # browser - localStorage alone is trivially cleared
        ip = self.client_ip()
        recent = db.execute(
            "SELECT created FROM placements WHERE ip = ? ORDER BY created DESC LIMIT 1",
            (ip,),
        ).fetchone()
        if recent and time.time() - recent["created"] < PLACEMENT_COOLDOWN:
            db.close()
            return self.send_json(
                {"error": "You have already left your mark. Come back tomorrow!"}, 429
            )

        name = clean_name(data.get("name", ""))
        now = int(time.time())
        try:
            db.execute(
                "INSERT INTO placements (pokemon, x, y, name, ip, created)"
                " VALUES (?, ?, ?, ?, ?, ?)",
                (pokemon, x, y, name, ip, now),
            )
            db.commit()
        except sqlite3.IntegrityError:
            # the UNIQUE(x, y) index is what actually prevents two visitors
            # claiming the same tile in a race
            db.close()
            return self.send_json({"error": "Someone just took that spot!"}, 409)
        db.close()

        return self.send_json(
            {"ok": True, "placement": {"pokemon": pokemon, "x": x, "y": y,
                                       "name": name, "created": now}},
            201,
        )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=4173)
    args = ap.parse_args()

    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", args.port), Handler)
    print("Poke-Guestbook running at http://localhost:%d" % args.port)
    print("Database: %s" % DB_PATH)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nbye")


if __name__ == "__main__":
    main()

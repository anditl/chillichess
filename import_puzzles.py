"""Import up to 3000 CC0 puzzles from a local Lichess CSV, CSV.bz2 or CSV.zst."""
import bz2
import csv
import json
import sys
import io
from pathlib import Path

source = Path(sys.argv[1])
if source.suffix == ".zst":
    import zstandard
    stream = io.TextIOWrapper(zstandard.ZstdDecompressor().stream_reader(source.open("rb")),
                              encoding="utf-8", newline="")
else:
    opener = bz2.open if source.suffix == ".bz2" else open
    stream = opener(source, "rt", encoding="utf-8", newline="")
items = []
with stream:
    for row in csv.reader(stream):
        if len(row) < 8 or row[0] == "PuzzleId":
            continue
        items.append({"id": row[0], "fen": row[1], "moves": row[2].split(),
                      "rating": int(row[3]), "themes": row[7].split()})
        if len(items) == 3000:
            break
Path(__file__).with_name("puzzles.json").write_text(
    json.dumps(items, separators=(",", ":")), encoding="utf-8")
print(f"{len(items)} Aufgaben importiert.")

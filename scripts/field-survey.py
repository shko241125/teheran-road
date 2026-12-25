"""Recover public geometry, in corridor metres, at Teheran-ro 231.

Usage: python3 scripts/field-survey.py south-korea-261223.osm.pbf
Keep outlines and feature classes only. Do not include business metadata.
"""

import json
import math
import sys
from pathlib import Path

import osmium

BASE = Path(__file__).resolve().parents[1]
# Tower footprints, service paths, garden boundaries and both pedestrian links.
FEATURES = set(range(836753661, 836753688)) | {919018188, 919018189}
TYPES = {"garden", "commercial", "grass", "footway", "service", "pedestrian", "office"}
C, S = math.cos(0.334), math.sin(0.334)


def project(loc):
    e = (loc.lon - 127.03648) * 88420
    n = (loc.lat - 37.500622) * 110990
    return [round(n * C - e * S, 2), round(e * C + n * S, 2)]


def extract(path):
    def read(kind, ids=None):
        processor = osmium.FileProcessor(str(path), kind)
        if ids is not None:
            processor.with_filter(osmium.filter.IdFilter(sorted(ids)))
        return processor

    doc = {
        "attribution": "© OpenStreetMap contributors, ODbL 1.0. https://www.openstreetmap.org/copyright",
        "source": "south-korea-261223.osm.pbf",
        "axes": "[x,z] in metres, as in details.json",
        "ways": [],
        "relations": [],
    }

    parts = {}
    for relation in read(osmium.osm.RELATION):
        if relation.tags.get("type") != "multipolygon":
            continue
        rings = [(m.ref, m.role) for m in relation.members if m.type == "w"]
        if not any(ref in FEATURES for ref, _ in rings):
            continue
        tags = ("highway", "landuse", "leisure", "natural", "water", "amenity")
        category = next((relation.tags[k] for k in tags if k in relation.tags), "other")
        doc["relations"].append([relation.id, category, rings])
        for ref, role in rings:
            parts[ref] = role

    ids = {}
    for way in read(osmium.osm.WAY, FEATURES | set(parts)):
        tags = ("building", "landuse", "leisure", "highway")
        category = next((way.tags[k] for k in tags if way.tags.get(k) in TYPES), parts.get(way.id))
        if category:
            ids[way.id] = (category, [n.ref for n in way.nodes])
    if not (FEATURES | set(parts)).issubset(ids):
        raise ValueError("Missing features or broken multipolygons, check the 2026-12-23 extract")

    needed = {k for _, refs in ids.values() for k in refs}
    locations = {n.id: project(n.location) for n in read(osmium.osm.NODE, needed)}
    for way, (category, refs) in sorted(ids.items()):
        points = [locations[k] for k in refs]
        if not points or not all(20 < x < 216 and 431 < z < 590 for x, z in points):
            raise ValueError(f"Unexpected feature bounds at way {way}")
        doc["ways"].append([way, category, points])
    return doc, len(needed)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    doc, node_count = extract(Path(sys.argv[1]))
    target = BASE / "data" / "centerfield.json"
    target.write_text(json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    print(len(doc["ways"]), "ways,", node_count, "unique nodes,", len(doc["relations"]), "multipolygons")

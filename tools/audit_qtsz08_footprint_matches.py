import csv
import hashlib
import json
import math
import statistics
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MAP_DATA = ROOT / "assets" / "data" / "map-data.js"
FOOTPRINTS = Path(r"C:\Users\aiina\Downloads\31d_buildings.csv\31d_buildings.csv")
OUT = ROOT / "physical" / "one-north" / "footprint-matching"
GALAXIS_ID = "138522_159"
GALAXIS_PLUS_CODE = "6PH58Q2Q+2644"
CANONICAL_CONFIDENCE = 0.85
SEARCH_PAD_DEGREES = 0.01


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def load_runtime_buildings():
    text = MAP_DATA.read_text(encoding="utf-8").strip()
    prefix = "var MAP_DATA="
    start = text.find(prefix)
    if start < 0:
        raise RuntimeError("Unexpected map-data.js wrapper")
    data = json.loads(text[start + len(prefix):].rstrip(";"))
    records = [b for b in data["buildings"] if b.get("subzone_code") == "QTSZ08"]
    if len(records) != 270:
        raise AssertionError(f"Expected 270 QTSZ08 records, got {len(records)}")
    return records


def family(record):
    rid = str(record.get("id", ""))
    if rid.startswith("BCALEG_"):
        return "legacy_bca"
    if rid.startswith("B"):
        return "district_model_B"
    if rid.startswith("Z"):
        return "district_model_Z"
    return "bebr_2024"


def parse_polygon(wkt):
    if not wkt.startswith("POLYGON(("):
        return None
    body = wkt[len("POLYGON(("):-2]
    body = body.split("),", 1)[0].rstrip("() ")
    return [[float(v) for v in pair.strip().split()] for pair in body.split(",")]


def point_in_polygon(lon, lat, polygon):
    inside = False
    j = len(polygon) - 1
    for i in range(len(polygon)):
        xi, yi = polygon[i]
        xj, yj = polygon[j]
        if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
            inside = not inside
        j = i
    return inside


def quantiles(values):
    ordered = sorted(values)
    def q(p):
        if not ordered:
            return None
        pos = (len(ordered) - 1) * p
        lo = math.floor(pos)
        hi = math.ceil(pos)
        return ordered[lo] if lo == hi else ordered[lo] * (hi - pos) + ordered[hi] * (pos - lo)
    return {
        "count": len(ordered),
        "min": min(ordered) if ordered else None,
        "p25": q(0.25),
        "median": q(0.5),
        "p75": q(0.75),
        "p90": q(0.9),
        "max": max(ordered) if ordered else None,
        "mean": statistics.fmean(ordered) if ordered else None,
    }


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    records = load_runtime_buildings()
    lats = [float(r["lat"]) for r in records]
    lons = [float(r["lon"]) for r in records]
    envelope = {
        "min_lat": min(lats) - SEARCH_PAD_DEGREES,
        "max_lat": max(lats) + SEARCH_PAD_DEGREES,
        "min_lon": min(lons) - SEARCH_PAD_DEGREES,
        "max_lon": max(lons) + SEARCH_PAD_DEGREES,
    }

    candidates = []
    scanned = 0
    unsupported_geometry = 0
    with FOOTPRINTS.open("r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            scanned += 1
            lat = float(row["latitude"])
            if not envelope["min_lat"] <= lat <= envelope["max_lat"]:
                continue
            lon = float(row["longitude"])
            if not envelope["min_lon"] <= lon <= envelope["max_lon"]:
                continue
            polygon = parse_polygon(row["geometry"])
            if polygon is None:
                unsupported_geometry += 1
                continue
            candidates.append({
                "footprint_id": row["full_plus_code"],
                "centroid_lat": lat,
                "centroid_lon": lon,
                "area_sqm": float(row["area_in_meters"]),
                "confidence": float(row["confidence"]),
                "polygon": polygon,
            })

    point_matches = defaultdict(list)
    polygon_points = defaultdict(list)
    candidate_by_id = {c["footprint_id"]: c for c in candidates}
    for record in records:
        rid = str(record["id"])
        lon, lat = float(record["lon"]), float(record["lat"])
        for candidate in candidates:
            if point_in_polygon(lon, lat, candidate["polygon"]):
                point_matches[rid].append(candidate["footprint_id"])
                polygon_points[candidate["footprint_id"]].append(rid)

    any_match = [r for r in records if point_matches[str(r["id"])]]
    unmatched = [r for r in records if not point_matches[str(r["id"])]]
    multiple_matches = [r for r in records if len(point_matches[str(r["id"])]) > 1]
    single_matches = [r for r in records if len(point_matches[str(r["id"])]) == 1]
    shared_polygons = {pid: ids for pid, ids in polygon_points.items() if len(ids) > 1}
    clean_topology = [
        r for r in single_matches
        if len(polygon_points[point_matches[str(r["id"])][0]]) == 1
    ]
    canonical = [
        r for r in clean_topology
        if candidate_by_id[point_matches[str(r["id"])][0]]["confidence"] >= CANONICAL_CONFIDENCE
    ]

    total_gfa = sum(float(r.get("gfa") or 0) for r in records)
    any_gfa = sum(float(r.get("gfa") or 0) for r in any_match)
    single_gfa = sum(float(r.get("gfa") or 0) for r in single_matches)
    canonical_gfa = sum(float(r.get("gfa") or 0) for r in canonical)

    relations = []
    for record in records:
        rid = str(record["id"])
        for pid in point_matches[rid]:
            c = candidate_by_id[pid]
            relations.append({
                "engine_id": rid,
                "footprint_id": pid,
                "confidence": c["confidence"],
                "footprint_area_sqm": c["area_sqm"],
                "point_match_count": len(point_matches[rid]),
                "polygon_engine_point_count": len(polygon_points[pid]),
            })

    family_rows = []
    for fam in ["bebr_2024", "district_model_Z", "district_model_B", "legacy_bca"]:
        subset = [r for r in records if family(r) == fam]
        matched = [r for r in subset if point_matches[str(r["id"])]]
        singles = [r for r in subset if len(point_matches[str(r["id"])]) == 1]
        canon = [r for r in canonical if family(r) == fam]
        fam_gfa = sum(float(r.get("gfa") or 0) for r in subset)
        matched_gfa = sum(float(r.get("gfa") or 0) for r in matched)
        family_rows.append({
            "family": fam,
            "records": len(subset),
            "any_point_in_polygon": len(matched),
            "single_polygon": len(singles),
            "canonical_candidates": len(canon),
            "gfa_sqm": fam_gfa,
            "matched_gfa_sqm": matched_gfa,
            "matched_gfa_pct": matched_gfa / fam_gfa * 100 if fam_gfa else None,
        })

    def record_view(r):
        rid = str(r["id"])
        return {
            "id": rid,
            "name": r.get("name"),
            "address": r.get("address"),
            "family": family(r),
            "lat": r.get("lat"),
            "lon": r.get("lon"),
            "gfa_sqm": r.get("gfa"),
            "coordinate_quality": r.get("coordinate_quality"),
            "matches": [
                {
                    "footprint_id": pid,
                    "confidence": candidate_by_id[pid]["confidence"],
                    "area_sqm": candidate_by_id[pid]["area_sqm"],
                }
                for pid in point_matches[rid]
            ],
        }

    canonical_views = []
    for r in sorted(canonical, key=lambda r: (-candidate_by_id[point_matches[str(r["id"])][0]]["confidence"], str(r.get("name") or ""))):
        v = record_view(r)
        c = v["matches"][0]
        canonical_views.append({**{k: v[k] for k in v if k != "matches"}, **c})

    result = {
        "schema": "machiavelli.qtsz08-footprint-audit.v1",
        "scope": {
            "subzone": "QTSZ08",
            "runtime_records": len(records),
            "footprint_source_rows_scanned": scanned,
            "candidate_search_envelope": envelope,
            "search_padding_degrees": SEARCH_PAD_DEGREES,
            "candidate_polygons": len(candidates),
            "unsupported_candidate_geometries": unsupported_geometry,
            "matching_rule": "exact point-in-polygon only; no nearest-neighbour or extent resolution",
        },
        "coverage": {
            "any_point_in_polygon": len(any_match),
            "any_point_in_polygon_pct": len(any_match) / len(records) * 100,
            "unmatched": len(unmatched),
            "unmatched_pct": len(unmatched) / len(records) * 100,
            "single_polygon": len(single_matches),
            "multiple_polygons": len(multiple_matches),
            "unique_matched_polygons": len(polygon_points),
            "polygons_with_multiple_engine_points": len(shared_polygons),
            "engine_points_on_shared_polygons": len({rid for ids in shared_polygons.values() for rid in ids}),
            "clean_one_point_one_polygon": len(clean_topology),
        },
        "confidence": {
            "match_relations": quantiles([r["confidence"] for r in relations]),
            "unique_matched_polygons": quantiles([candidate_by_id[pid]["confidence"] for pid in polygon_points]),
            "bands_unique_matched_polygons": dict(sorted(Counter(
                "ge_0.90" if candidate_by_id[pid]["confidence"] >= 0.9 else
                "0.85_to_0.90" if candidate_by_id[pid]["confidence"] >= 0.85 else
                "0.75_to_0.85" if candidate_by_id[pid]["confidence"] >= 0.75 else
                "lt_0.75"
                for pid in polygon_points
            ).items())),
        },
        "gfa_coverage": {
            "runtime_total_gfa_sqm": total_gfa,
            "any_point_in_polygon_gfa_sqm": any_gfa,
            "any_point_in_polygon_gfa_pct": any_gfa / total_gfa * 100,
            "single_polygon_gfa_sqm": single_gfa,
            "single_polygon_gfa_pct": single_gfa / total_gfa * 100,
            "canonical_candidate_gfa_sqm": canonical_gfa,
            "canonical_candidate_gfa_pct": canonical_gfa / total_gfa * 100,
        },
        "source_family_breakdown": family_rows,
        "unmatched_records": [record_view(r) for r in unmatched],
        "multiple_match_records": [record_view(r) for r in multiple_matches],
        "multiple_engine_points_per_polygon": [
            {
                "footprint_id": pid,
                "confidence": candidate_by_id[pid]["confidence"],
                "area_sqm": candidate_by_id[pid]["area_sqm"],
                "engine_point_count": len(ids),
                "engine_records": [record_view(next(r for r in records if str(r["id"]) == rid)) for rid in ids],
            }
            for pid, ids in sorted(shared_polygons.items(), key=lambda x: (-len(x[1]), x[0]))
        ],
        "canonical_candidate_definition": {
            "rule": "exactly one containing polygon; polygon contains exactly one runtime point; footprint confidence >= 0.85",
            "confidence_threshold": CANONICAL_CONFIDENCE,
            "does_not_assert": ["same semantic extent", "authoritative building identity", "physical intervention eligibility"],
        },
        "high_confidence_canonical_building_candidates": canonical_views,
        "galaxis_regression": {
            "engine_id": GALAXIS_ID,
            "expected_footprint_id": GALAXIS_PLUS_CODE,
            "actual_matches": point_matches[GALAXIS_ID],
            "preserved": GALAXIS_PLUS_CODE in point_matches[GALAXIS_ID],
        },
        "provenance": {
            "map_data": {"path": str(MAP_DATA), "sha256": sha256(MAP_DATA)},
            "footprints": {"path": str(FOOTPRINTS), "sha256": sha256(FOOTPRINTS)},
        },
        "engine_inputs_modified": False,
        "physical_intervention_eligibility_assigned": False,
    }
    (OUT / "qtsz08-footprint-audit.json").write_text(json.dumps(result, indent=2), encoding="utf-8")

    with (OUT / "unmatched-records.csv").open("w", encoding="utf-8", newline="") as f:
        fields = ["id", "name", "address", "family", "lat", "lon", "gfa_sqm", "coordinate_quality"]
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        for r in result["unmatched_records"]:
            w.writerow({k: r.get(k) for k in fields})
    with (OUT / "canonical-candidates.csv").open("w", encoding="utf-8", newline="") as f:
        fields = ["id", "name", "address", "family", "gfa_sqm", "footprint_id", "confidence", "area_sqm", "coordinate_quality"]
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        for r in canonical_views:
            w.writerow({k: r.get(k) for k in fields})

    print(json.dumps({
        "records": len(records),
        "candidates": len(candidates),
        "coverage": result["coverage"],
        "gfa_coverage": result["gfa_coverage"],
        "canonical_candidates": len(canonical_views),
        "galaxis": result["galaxis_regression"],
    }, indent=2))


if __name__ == "__main__":
    main()

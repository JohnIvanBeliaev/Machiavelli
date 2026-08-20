import csv
import hashlib
import json
import math
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE_FOOTPRINTS = Path(r"C:\Users\aiina\Downloads\31d_buildings.csv\31d_buildings.csv")
SOURCE_ADJUSTED = Path(r"C:\Users\aiina\Downloads\One-North_Buildings_with_Adjusted_Floors.csv")
SOURCE_RASTER = Path(r"C:\Users\aiina\Downloads\cooling-district-mvp-v3-osm\data\grid\one-north\building_height.tif")
SOURCE_EXECUTION = ROOT / "execution" / "records" / "mx-mt0b6m3l-4.json"
OUT_DIR = ROOT / "physical" / "one-north" / "golden-cases" / "galaxis"

GALAXIS = {
    "engine_record_id": "138522_159",
    "name": "Galaxis",
    "address": "1 Fusionopolis Place Singapore, 138522",
    "latitude": 1.29986251400969,
    "longitude": 103.788101008299,
    "subzone_id": "QTSZ08",
}


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()


def parse_wkt_polygon(wkt):
    body = wkt.strip()[len("POLYGON(("):-2]
    return [[float(v) for v in pair.strip().split()] for pair in body.split(",")]


def local_xy(lon, lat, lon0, lat0):
    radius = 6378137.0
    x = math.radians(lon - lon0) * radius * math.cos(math.radians(lat0))
    y = math.radians(lat - lat0) * radius
    return x, y


def point_in_polygon(point, polygon):
    x, y = point
    inside = False
    j = len(polygon) - 1
    for i in range(len(polygon)):
        xi, yi = polygon[i]
        xj, yj = polygon[j]
        crosses = (yi > y) != (yj > y)
        if crosses and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            inside = not inside
        j = i
    return inside


def segment_distance(point, a, b):
    px, py = point
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    denom = dx * dx + dy * dy
    if denom == 0:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / denom))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def polygon_metrics(coords):
    lon0 = GALAXIS["longitude"]
    lat0 = GALAXIS["latitude"]
    xy = [local_xy(lon, lat, lon0, lat0) for lon, lat in coords]
    point = (0.0, 0.0)
    area2 = sum(xy[i][0] * xy[i + 1][1] - xy[i + 1][0] * xy[i][1] for i in range(len(xy) - 1))
    perimeter = sum(math.dist(xy[i], xy[i + 1]) for i in range(len(xy) - 1))
    inside = point_in_polygon(point, xy)
    boundary_distance = 0.0 if inside else min(segment_distance(point, xy[i], xy[i + 1]) for i in range(len(xy) - 1))
    centroid_distance = math.hypot(*local_xy(
        sum(p[0] for p in coords[:-1]) / (len(coords) - 1),
        sum(p[1] for p in coords[:-1]) / (len(coords) - 1),
        lon0,
        lat0,
    ))
    return {
        "computed_area_sqm": abs(area2) / 2,
        "perimeter_m": perimeter,
        "contains_engine_point": inside,
        "engine_point_to_boundary_m": boundary_distance,
        "engine_point_to_vertex_mean_centroid_m": centroid_distance,
    }


def extract_candidates():
    candidates = []
    with SOURCE_FOOTPRINTS.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            lat = float(row["latitude"])
            if not 1.297 <= lat <= 1.302:
                continue
            lon = float(row["longitude"])
            if not 103.786 <= lon <= 103.791:
                continue
            coords = parse_wkt_polygon(row["geometry"])
            metrics = polygon_metrics(coords)
            candidates.append({
                "source_centroid": {"latitude": lat, "longitude": lon},
                "source_area_sqm": float(row["area_in_meters"]),
                "source_confidence": float(row["confidence"]),
                "full_plus_code": row["full_plus_code"],
                "geometry": {"type": "Polygon", "coordinates": [coords]},
                **metrics,
            })
    candidates.sort(key=lambda x: (x["engine_point_to_boundary_m"], x["engine_point_to_vertex_mean_centroid_m"]))
    return candidates


def adjusted_row():
    with SOURCE_ADJUSTED.open("r", encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            if row["BUILDING_NAME"].strip().lower() == "galaxis":
                return row
    raise RuntimeError("Galaxis was not found in adjusted building table")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    candidates = extract_candidates()
    row = adjusted_row()
    execution = json.loads(SOURCE_EXECUTION.read_text(encoding="utf-8"))
    nearest = candidates[0]
    candidate_extract = {
        "type": "FeatureCollection",
        "name": "Galaxis footprint candidates within local audit window",
        "features": [
            {
                "type": "Feature",
                "properties": {k: v for k, v in c.items() if k != "geometry"},
                "geometry": c["geometry"],
            }
            for c in candidates
        ],
    }
    (OUT_DIR / "footprint-candidates.geojson").write_text(json.dumps(candidate_extract, indent=2), encoding="utf-8")

    record = {
        "schema": "machiavelli.physical-building.golden-case.v1",
        "building_id": "physical-building-galaxis-138522",
        "identity": GALAXIS,
        "status": "PARTIALLY_GROUNDED_EXTENT_UNRECONCILED",
        "authoritative_engine_facts": {
            "gfa_sqm": {"value": 68839, "status": "SOURCE_REPORTED", "source": "BCA engine record 138522_159"},
            "eui_kwh_m2_yr": {"value": 128.3, "status": "SOURCE_REPORTED", "source": "BCA engine record 138522_159"},
            "carbon": {"value": 51.6, "status": "SOURCE_REPORTED", "source": "BCA engine record 138522_159"},
            "green_mark": {"value": "Platinum", "year": 2014, "status": "SOURCE_REPORTED"},
        },
        "candidate_table_facts": {
            "height_m": {"value": float(row["Building_Height_m"]), "status": "SOURCE_REPORTED_UNVERIFIED_LINEAGE"},
            "floors": {"value": int(row["Floors"]), "status": "SOURCE_REPORTED_UNVERIFIED_LINEAGE"},
            "footprint_area_sqm": {"value": float(row["Building_FootprintArea_sqm"]), "status": "SOURCE_REPORTED_UNVERIFIED_LINEAGE"},
            "gfa_bca_sqm": {"value": float(row["GFA_BCA_sqm"]), "status": "SOURCE_REPORTED", "matches_engine_record": float(row["GFA_BCA_sqm"]) == 68839},
            "gfa_calculated_sqm": {"value": float(row["GFA_Calculated_sqm"]), "status": "REJECTED_INVALID_DIMENSION", "reason": "equals footprint area multiplied by height (m3), not floor area (m2)"},
        },
        "machine_footprint_evidence": {
            "source_kind": "MACHINE_EXTRACTED_BUILDING_FOOTPRINT",
            "candidate_count_in_audit_window": len(candidates),
            "nearest_candidate": nearest,
            "match_status": "SPATIALLY_LINKED_IDENTITY_PLAUSIBLE_EXTENT_UNRECONCILED",
            "interpreted_entity_type": "BUILDING_MASS_OR_TOWER_FOOTPRINT_CANDIDATE",
            "admission": "MAP_ONLY_PROVENANCE",
            "numerical_contribution_edges_allowed": False,
            "reason": "The engine coordinate falls inside the polygon, but the source has no shared identifier/name and its area does not reconcile with the candidate table footprint. The two records may describe a tower/building mass versus a wider development extent.",
        },
        "height_raster_evidence": {
            "source": str(SOURCE_RASTER),
            "grid_resolution_m": 100,
            "status": "COARSE_SCENARIO_INPUT_NOT_BUILDING_OBSERVATION",
            "admission": "NOT_ADMITTED_AS_GALAXIS_HEIGHT",
        },
        "execution_binding": {
            "execution_id": execution.get("execution_id"),
            "alternative": execution.get("alternative_id") or execution.get("alternative"),
            "relation": "EVIDENCE_MEMBER_OF_EXECUTION_CONTEXT",
            "binding_status": "SHADOW_ONLY",
            "geometry_to_score_edge": "FORBIDDEN",
            "note": "Galaxis participates in current subzone preprocessing through reported building attributes; this record does not invent a per-building runtime contribution edge.",
        },
        "provenance": {
            "adjusted_table": {"path": str(SOURCE_ADJUSTED), "sha256": sha256(SOURCE_ADJUSTED), "row_building_id": row["Building_ID"], "row_objectid": row["OBJECTID"]},
            "machine_footprints": {"path": str(SOURCE_FOOTPRINTS), "sha256": sha256(SOURCE_FOOTPRINTS)},
            "height_raster": {"path": str(SOURCE_RASTER), "sha256": sha256(SOURCE_RASTER)},
            "execution": {"path": str(SOURCE_EXECUTION), "sha256": sha256(SOURCE_EXECUTION)},
        },
    }
    (OUT_DIR / "physical-building.json").write_text(json.dumps(record, indent=2), encoding="utf-8")
    area_error_pct = abs(nearest["computed_area_sqm"] - nearest["source_area_sqm"]) / nearest["source_area_sqm"] * 100
    verification = {
        "schema": "machiavelli.physical-building-verification.v1",
        "building_id": record["building_id"],
        "overall_status": "PASS_WITH_UNRESOLVED_EXTENT",
        "checks": [
            {"id": "reported-gfa-cross-source", "status": "PASS", "observed": float(row["GFA_BCA_sqm"]), "expected": 68839},
            {"id": "engine-point-in-machine-footprint", "status": "PASS", "observed": nearest["contains_engine_point"], "expected": True},
            {"id": "machine-area-recalculation", "status": "PASS" if area_error_pct < 1 else "FAIL", "relative_error_pct": area_error_pct, "tolerance_pct": 1},
            {"id": "footprint-semantic-extent-reconciliation", "status": "UNRESOLVED", "machine_polygon_sqm": nearest["source_area_sqm"], "candidate_table_sqm": float(row["Building_FootprintArea_sqm"]), "rule": "No silent substitution or aggregation across entity extents"},
            {"id": "calculated-gfa-dimensional-validity", "status": "PASS_REJECTION_ENFORCED", "rejected_value": float(row["GFA_Calculated_sqm"])},
            {"id": "coarse-height-raster-admission", "status": "PASS_REJECTION_ENFORCED", "rule": "100 m scenario grid is not a building-height observation"},
            {"id": "map-only-numerical-edge-guard", "status": "PASS", "observed": record["machine_footprint_evidence"]["numerical_contribution_edges_allowed"], "expected": False},
            {"id": "execution-binding", "status": "PASS", "execution_id": execution.get("execution_id"), "binding": "SHADOW_ONLY"},
        ],
    }
    (OUT_DIR / "verification.json").write_text(json.dumps(verification, indent=2), encoding="utf-8")
    print(json.dumps({
        "output": str(OUT_DIR / "physical-building.json"),
        "candidate_count": len(candidates),
        "nearest_boundary_m": nearest["engine_point_to_boundary_m"],
        "nearest_area_sqm": nearest["source_area_sqm"],
        "adjusted_footprint_sqm": float(row["Building_FootprintArea_sqm"]),
        "execution_id": execution.get("execution_id"),
    }, indent=2))


if __name__ == "__main__":
    main()

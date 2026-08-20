import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
AUDIT = ROOT / "physical" / "one-north" / "footprint-matching" / "qtsz08-footprint-audit.json"
GALAXIS = ROOT / "physical" / "one-north" / "golden-cases" / "galaxis" / "physical-building.json"


def require(value, message):
    if not value:
        raise AssertionError(message)


audit = json.loads(AUDIT.read_text(encoding="utf-8"))
galaxis = json.loads(GALAXIS.read_text(encoding="utf-8"))
c = audit["coverage"]

require(audit["scope"]["runtime_records"] == 270, "QTSZ08 runtime population drift")
require(c["any_point_in_polygon"] + c["unmatched"] == 270, "coverage partition is incomplete")
require(c["single_polygon"] + c["multiple_polygons"] == c["any_point_in_polygon"], "match-cardinality partition is incomplete")
require(c["any_point_in_polygon"] == 102, "point-in-polygon coverage drift")
require(c["unmatched"] == 168, "unmatched-count drift")
require(c["multiple_polygons"] == 0, "multiple-polygon count drift")
require(c["polygons_with_multiple_engine_points"] == 16, "shared-polygon count drift")
require(c["engine_points_on_shared_polygons"] == 72, "shared-polygon engine-point count drift")
require(c["clean_one_point_one_polygon"] == 30, "clean topology count drift")
require(len(audit["high_confidence_canonical_building_candidates"]) == 19, "canonical-candidate count drift")
require(audit["galaxis_regression"]["preserved"], "Galaxis footprint regression failed")
require(audit["galaxis_regression"]["expected_footprint_id"] == galaxis["machine_footprint_evidence"]["nearest_candidate"]["full_plus_code"], "Galaxis golden footprint differs from population audit")
galaxis_shared = next(x for x in audit["multiple_engine_points_per_polygon"] if x["footprint_id"] == audit["galaxis_regression"]["expected_footprint_id"])
require(galaxis_shared["engine_point_count"] == 3, "Galaxis shared-polygon cardinality drift")
require({r["id"] for r in galaxis_shared["engine_records"]} == {"138522_159", "B1165", "B1168"}, "Galaxis co-located runtime records drift")
require(audit["engine_inputs_modified"] is False, "audit claims engine mutation")
require(audit["physical_intervention_eligibility_assigned"] is False, "eligibility assignment crossed the audit boundary")

print(json.dumps({
    "status": "PASS",
    "runtime_records": 270,
    "point_in_polygon": c["any_point_in_polygon"],
    "unmatched": c["unmatched"],
    "canonical_candidates": len(audit["high_confidence_canonical_building_candidates"]),
    "galaxis_regression": "PASS_SHARED_POLYGON_CASE",
}, indent=2))

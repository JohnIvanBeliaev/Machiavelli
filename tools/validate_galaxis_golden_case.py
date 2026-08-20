import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CASE = ROOT / "physical" / "one-north" / "golden-cases" / "galaxis"


def require(condition, message):
    if not condition:
        raise AssertionError(message)


record = json.loads((CASE / "physical-building.json").read_text(encoding="utf-8"))
verification = json.loads((CASE / "verification.json").read_text(encoding="utf-8"))
execution_id = record["execution_binding"]["execution_id"]
execution = json.loads((ROOT / "execution" / "records" / f"{execution_id}.json").read_text(encoding="utf-8"))

require(record["identity"]["subzone_id"] == "QTSZ08", "Galaxis must remain bound to One North/QTSZ08")
require(record["authoritative_engine_facts"]["gfa_sqm"]["value"] == 68839, "authoritative GFA drift")
require(record["candidate_table_facts"]["gfa_bca_sqm"]["matches_engine_record"], "BCA GFA cross-source mismatch")
require(record["machine_footprint_evidence"]["nearest_candidate"]["contains_engine_point"], "engine point is outside selected footprint candidate")
require(record["machine_footprint_evidence"]["numerical_contribution_edges_allowed"] is False, "map-only geometry gained a numerical edge")
require(record["candidate_table_facts"]["gfa_calculated_sqm"]["status"] == "REJECTED_INVALID_DIMENSION", "invalid GFA proxy was admitted")
require(record["height_raster_evidence"]["admission"] == "NOT_ADMITTED_AS_GALAXIS_HEIGHT", "coarse raster was admitted as observed height")
require(execution.get("execution_id") == execution_id, "execution binding target missing or mismatched")
require(verification["overall_status"] == "PASS_WITH_UNRESOLVED_EXTENT", "extent uncertainty was lost")
require(any(c["id"] == "footprint-semantic-extent-reconciliation" and c["status"] == "UNRESOLVED" for c in verification["checks"]), "extent mismatch must remain explicit")

print(json.dumps({
    "status": "PASS",
    "building_id": record["building_id"],
    "execution_id": execution_id,
    "checks": len(verification["checks"]),
    "unresolved": [c["id"] for c in verification["checks"] if c["status"] == "UNRESOLVED"],
}, indent=2))

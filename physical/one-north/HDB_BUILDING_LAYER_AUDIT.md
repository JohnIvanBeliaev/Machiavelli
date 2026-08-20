# HDB Existing Building layer audit

`HDBExistingBuilding (1).geojson` contains 13,436 active HDB block footprints: 13,426 Polygon and 10 MultiPolygon features. All records have unique `OBJECTID`, `ENTITYID` and postal code. No geometry is null, structurally degenerate, unclosed or contains non-finite coordinates.

The layer is a strong source for HDB physical geometry, but it is domain-limited: it represents HDB active blocks, not all Singapore buildings.

The official QTSZ08 One North boundary contains zero records from this layer. This agrees with the current Machiavelli subzone summary (`hdb_building_count = 0`). Therefore the layer is not a source for the missing One North commercial/research building footprints and should not be used to fill them.

Compared with the previously used `HDBExistingBuilding.geojson`:

- old count: 13,404;
- new count: 13,436;
- 13,401 postal codes are shared;
- 13,329 shared-postal geometries are byte-identical;
- 35 postal codes are new and 3 old postal codes are absent;
- source `OBJECTID` values were completely regenerated and are not stable across these exports.

Postal code or another persistent domain identifier must be used for version reconciliation; `OBJECTID` must not be treated as stable across releases.

# Master Plan 2019 Building Layer audit

## Dataset-level result

`MasterPlan2019Buildinglayer.geojson` is a valid GeoJSON FeatureCollection named `G_MP19_BUILDING_PL` with 14,355 polygon features:

- 14,295 Polygon;
- 60 MultiPolygon;
- 0 null geometries;
- 0 non-finite coordinates;
- 0 unclosed rings;
- 0 zero-area / structurally degenerate geometries.

The file declares no explicit `crs`. Its coordinate range is longitude/latitude and is interpreted under the GeoJSON RFC 7946 WGS84 convention.

The source `SHAPE.AREA` is internally consistent with an independent local geodesic approximation. For the One North selection, computed/source area ratios range from 1.004480 to 1.004486. The approximately 0.45% systematic difference is compatible with projection/geodesic-method differences rather than random geometry corruption.

## One North coverage result

Using polygon centroid within the official QTSZ08 boundary yields:

- 41 polygons;
- source area sum: 6,599.52 m²;
- independently computed area sum: 6,629.10 m²;
- computed perimeter sum: 2,238.63 m;
- median footprint: about 143.69 m²;
- maximum footprint: about 255.99 m².

This does **not** match the candidate One North building table:

- candidate table: 231 rows;
- candidate footprint sum: 356,061.81 m²;
- candidate median footprint: 426.47 m²;
- candidate maximum footprint: 12,918.08 m².

Therefore the Master Plan Building Layer is not the source of those 231 footprints and is not a complete inventory of existing One North buildings.

## Attribute limitations

Every feature has only:

- `OBJECTID`;
- `BLDG_TYPE`;
- `INC_CRC`;
- `FMEL_UPD_D`;
- `SHAPE.AREA`;
- `SHAPE.LEN`.

`BLDG_TYPE` is null for all 14,355 features. There are no names, addresses, postal codes, heights, floor counts, GFA values, construction years or stable links to BCA records.

The 41 selected source object IDs are in the range 14162–14249, whereas the candidate CSV reindexes `OBJECTID` from 1 to 231. Direct ID matching is invalid.

## Correct use in Machiavelli

Safe uses:

- render these 41 source polygons as a separately labelled official Master Plan layer;
- calculate their footprints, perimeters, orientations and spatial relations;
- retain `SOURCE_REPORTED_GEOMETRY_PARTIAL_COVERAGE` provenance.

Unsafe uses:

- claim that the layer represents all buildings in One North;
- use its polygon count as the district building count;
- infer GFA, height, floors, use or retrofit eligibility without another source;
- match it to the 231-row table by row order or `OBJECTID`.

## Remaining validation limits

The audit checks GeoJSON structure, finite coordinates, ring closure, positive area, source-area reconciliation and subzone coverage. Full OGC topology validation, inter-feature overlap analysis and survey-level positional accuracy require a geometry engine and/or comparison with an authoritative cadastral or complete building-footprint source.

# Physical translation inventory

Phase 1 status: no intervention currently has a defensible execution-linked physical translation. No normalised score is converted into area, length, capacity or programme quantity.

| Intervention | Candidate quantities | Status | Source/method available in repository | Confidence |
|---|---|---|---|---|
| HVAC upgrade | retrofit_GFA_m2; equipment capacity | NOT_AVAILABLE | Total subzone GFA exists, but no eligible-building allocation or intervention coverage rule | Not assessable |
| Smart controls | retrofit_GFA_m2; controlled floor area | NOT_AVAILABLE | No control coverage or eligible-building mapping | Not assessable |
| Shading + trees | canopy_m2; tree count; public_realm_m2 | NOT_AVAILABLE | Baseline tree count and shade proxy exist, but no intervention quantity/planting target | Not assessable |
| Cool roof | PV/roof-compatible area; treated_roof_area_m2 | NOT_AVAILABLE | No roof geometry or eligible roof-area rule | Not assessable |
| District cooling | connected_GFA_m2; cooling capacity; corridor_length_m | NOT_AVAILABLE | No service area, load connection or network geometry | Not assessable |
| Green corridors | green_area_m2; corridor_length_m | NOT_AVAILABLE | Baseline green geometries exist, but no revision corridor geometry or continuity rule | Not assessable |
| Envelope retrofit | retrofit_GFA_m2; facade_area_m2 | NOT_AVAILABLE | No façade geometry or eligible building allocation | Not assessable |
| Mixed-use zoning | added_GFA_m2; programme GFA by use | NOT_AVAILABLE | Contextual zoning/GPR exists, but no authorised zoning transition or GFA conversion | Not assessable |

Every current revision result must therefore emit `physical_translation_status = NOT_AVAILABLE`. Figure 4 from the specification remains disabled.

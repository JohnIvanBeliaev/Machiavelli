(function(root){
  'use strict';
  var interventions={
    'HVAC upgrade':{id:'hvac_upgrade',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Smart controls':{id:'smart_controls',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Shading + trees':{id:'shading_trees',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Cool roof':{id:'cool_roof',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'District cooling':{id:'district_cooling',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Green corridors':{id:'green_corridors',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Envelope retrofit':{id:'envelope_retrofit',readiness:'PARTIALLY_DEFINED',allowedActions:['KEEP','REMOVE','ADD'],physicalTranslationStatus:'NOT_AVAILABLE'},
    'Mixed-use zoning':{id:'mixed_use_zoning',readiness:'NOT_REVISION_READY',allowedActions:['KEEP'],physicalTranslationStatus:'NOT_AVAILABLE'}
  };
  var physicalContracts={
    'HVAC upgrade':{quantityCandidates:['retrofit_GFA_m2','equipment_capacity'],requiredEvidence:['eligible_building_GFA','coverage_rule']},
    'Smart controls':{quantityCandidates:['retrofit_GFA_m2','controlled_floor_area_m2'],requiredEvidence:['eligible_building_GFA','control_coverage_rule']},
    'Shading + trees':{quantityCandidates:['additional_canopy_m2','affected_shade_area_m2'],requiredEvidence:['baseline_canopy_or_shade','planting_or_coverage_rule']},
    'Cool roof':{quantityCandidates:['treated_roof_area_m2'],requiredEvidence:['eligible_roof_geometry','treatment_rule']},
    'District cooling':{quantityCandidates:['connected_GFA_m2','service_area_m2','corridor_length_m'],requiredEvidence:['service_area_or_network_geometry','connection_rule']},
    'Green corridors':{quantityCandidates:['green_area_m2','corridor_length_m'],requiredEvidence:['corridor_geometry','allocation_or_continuity_rule']},
    'Envelope retrofit':{quantityCandidates:['retrofit_GFA_m2','eligible_buildings_count','facade_area_m2'],requiredEvidence:['building_level_GFA','retrofit_eligibility_rule']},
    'Mixed-use zoning':{quantityCandidates:['added_GFA_m2','programme_GFA_by_use'],requiredEvidence:['planning_authority','GPR_GFA_conversion','allowed_zoning_transition']}
  };
  function build(portfolios,engineInterventions){
    var alternatives={};
    Object.keys(portfolios||{}).forEach(function(id){
      alternatives[id]={alternativeId:id,interventions:(portfolios[id]||[]).map(function(name){
        var audit=interventions[name],meta=(engineInterventions||{})[name]||{};
        return {interventionId:audit.id,displayName:name,state:'active',parameters:JSON.parse(JSON.stringify(meta)),dependencies:[],constraints:[],readiness:audit.readiness,allowedActions:audit.allowedActions.slice(),physicalTranslation:{status:audit.physicalTranslationStatus,source:null,method:null,unit:null,confidence:'NOT_ASSESSABLE',quantityCandidates:(physicalContracts[name]||{}).quantityCandidates||[],requiredEvidence:(physicalContracts[name]||{}).requiredEvidence||[]}};
      }),dependencies:[],constraints:[],metadata:{source:'authoritative E.portfolios mirror',numericalAuthority:false}};
    });
    return {schemaVersion:'alternative-manifest-v0.1',representationIndependent:true,alternatives:alternatives,interventionLibrary:JSON.parse(JSON.stringify(interventions))};
  }
  root.MachiavelliAlternativeManifest={build:build,interventionAudit:interventions,physicalContracts:physicalContracts};
})(typeof window!=='undefined'?window:globalThis);

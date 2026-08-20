(function(root){
  'use strict';

  // Shadow mirror only. app.js remains the sole numerical source of truth.
  // These entries are descriptive and MUST NOT be read by the scoring engine.
  root.MachiavelliParameterRegistry={
    schemaVersion:'parameter-registry-shadow-v0.1',
    authority:'mirror-only',
    parameters:{
      tree_green_shade_multiplier:{value:28,unit:'green-points per shade ratio',location:'getAreaContext: treeGreen'},
      tree_green_maturity_multiplier:{value:6,unit:'green-points per maturity ratio',location:'getAreaContext: treeGreen'},
      observed_green_blend:{value:0.55,unit:'ratio',location:'getAreaContext: green blend'},
      tree_green_blend:{value:0.45,unit:'ratio',location:'getAreaContext: green blend'},
      green_mitigation_tree_shade:{value:0.38,unit:'ratio',location:'getAreaContext: greenMitigation'},
      green_mitigation_tree_maturity:{value:0.16,unit:'ratio',location:'getAreaContext: greenMitigation'},
      heat_green_mitigation_penalty:{value:-0.22,unit:'heat-risk points',location:'getAreaContext: heatRiskBase'},
      shading_tree_fit_shade_gap:{value:0.34,unit:'fit multiplier',location:'scorePortfolioForSubzone'},
      green_corridor_fit_shade_gap:{value:0.14,unit:'fit multiplier',location:'scorePortfolioForSubzone'},
      core_score_blend:{value:0.85,unit:'ratio',location:'CORE_SCORE_BLEND'},
      auxiliary_score_blend:{value:0.15,unit:'ratio',location:'AUX_SCORE_BLEND'},
      auxiliary_shift_cap:{value:5.5,unit:'score points',location:'AUX_SCORE_CAP'},
      subzone_score_scale:{value:4,unit:'multiplier',location:'SUBZONE_SCORE_SCALE'},
      lower_tail_proxy_multiplier:{value:0.28,unit:'ratio',location:'scorePortfolioForSubzone: cvar'},
      downside_penalty_multiplier:{value:0.3,unit:'ratio',location:'scorePortfolioForSubzone: risk'}
    }
  };
})(typeof window!=='undefined'?window:globalThis);

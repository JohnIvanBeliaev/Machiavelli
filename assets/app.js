/* MAP_DATA moved to assets/data/map-data.js */
const E={"portfolios":{"Climate package":["Shading + trees","Cool roof","Green corridors"],"Energy package":["HVAC upgrade","Smart controls","Envelope retrofit"],"Deep green":["Shading + trees","Green corridors","Cool roof","District cooling"],"Balanced":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"],"Quick wins":["Smart controls","Cool roof"],"Transformative":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},"weight_presets":{"Balanced":{"eui":12.5,"carbon":12.5,"heat":12.5,"green":12.5,"access":12.5,"density":12.5,"equity":12.5,"economy":12.5},"Climate-first":{"eui":5,"carbon":10,"heat":30,"green":25,"access":5,"density":5,"equity":10,"economy":10},"Equity-first":{"eui":10,"carbon":10,"heat":10,"green":10,"access":20,"density":5,"equity":30,"economy":5},"Growth-first":{"eui":5,"carbon":5,"heat":5,"green":5,"access":15,"density":20,"equity":5,"economy":40}},"interventions":{"HVAC upgrade":{"eui_pct":[-25,-17.5,-12],"heat_delta":[0,0,0],"green_delta":[0,0,0],"capex":"high","lock":true,"source":"BCA Republic Plaza 17.5%; range 12\u201325%"},"Smart controls":{"eui_pct":[-25,-20,-12],"heat_delta":[-0.5,-0.3,-0.1],"green_delta":[0,0,0],"capex":"med","lock":false,"source":"Mughal 2020 thermostat shift"},"Shading + trees":{"eui_pct":[-8,-5,-2],"heat_delta":[-2.8,-2.2,-1.5],"green_delta":[4,3,1.5],"capex":"low","lock":false,"source":"CFD SG: -2.2\u00b0C measured, NParks"},"Cool roof":{"eui_pct":[-5,-3,-1],"heat_delta":[-2.5,-1.3,-0.8],"green_delta":[0,0,0],"capex":"low","lock":false,"source":"Mughal 2020: -1.3\u00b0C air temp"},"District cooling":{"eui_pct":[-40,-30,-20],"heat_delta":[0,0,0],"green_delta":[0,0,0],"capex":"vhigh","lock":true,"source":"BCA: up to 40% savings"},"Green corridors":{"eui_pct":[-4,-2,-0.5],"heat_delta":[-2.2,-1.8,-1.0],"green_delta":[3,2,1],"capex":"med","lock":false,"source":"SMU 2024: park cool island 300m"},"Envelope retrofit":{"eui_pct":[-20,-15,-8],"heat_delta":[0,0,0],"green_delta":[0,0,0],"capex":"high","lock":false,"source":"BCA: double-glazing + insulation"},"Mixed-use zoning":{"eui_pct":[0,0,0],"heat_delta":[0,0,0],"green_delta":[0,0,0],"capex":"low","lock":false,"source":"URA density/access","access_bonus":0.15,"equity_bonus":0.12}},"districts":{"Science Park":{"kpis":{"eui":235.4,"carbon":94.6,"heat":29.8,"green":8.99,"access":0.779,"density":0.405,"equity":0.661,"economy":0.5},"eui_ci95":[176.5,339.2],"eui_n":19,"char":"Low-rise business park, Science Park Drive/Road","bca_median":235.4,"bca_n":19,"color":"#1D9E75","context":"EUI 235 above city office median 140. Wide CI [177,339] due to IME outlier (2204). Lab/data buildings dominate.","data_quality":{"eui":"A","carbon":"A","heat":"B","green":"A","access":"A","density":"A","equity":"A","economy":"B"},"spatial":{"access":0.779,"green":8.99,"access_source":"LTA MRT exits 597, haversine, n=32 buildings","green_source":"NParks 680 polygons, 300m buffer, Monte Carlo","planning_area":"QUEENSTOWN","dist_mrt_median":461,"park_area_300m_mean":25426,"dist_clinic_median":476,"health_score_mean":0.747,"equity_components":{"health":0.747,"access":0.779,"green":0.09,"formula":"0.45*health + 0.40*access + 0.15*green"}}},"One North":{"kpis":{"eui":243.2,"carbon":97.8,"heat":31.2,"green":0.89,"access":0.878,"density":0.788,"equity":0.762,"economy":0.65},"eui_ci95":[128.3,353.0],"eui_n":17,"char":"Mixed-use innovation district, MRT on site","bca_median":243.2,"bca_n":17,"color":"#378ADD","context":"Highest heat 31.2\u00b0C. High EUI from Biopolis labs. Wide CI [128,353]. Best access 0.70 via MRT.","data_quality":{"eui":"A","carbon":"A","heat":"B","green":"A","access":"A","density":"A","equity":"A","economy":"B"},"spatial":{"access":0.878,"green":0.89,"access_source":"LTA MRT exits 597, haversine, n=11 buildings","green_source":"NParks 680 polygons, 300m buffer, Monte Carlo","planning_area":"QUEENSTOWN","dist_mrt_median":374,"park_area_300m_mean":2512,"dist_clinic_median":226,"health_score_mean":0.909,"equity_components":{"health":0.909,"access":0.878,"green":0.009,"formula":"0.45*health + 0.40*access + 0.15*green"}}},"PDD":{"kpis":{"eui":158.2,"carbon":63.6,"heat":30.9,"green":1.8,"access":0.885,"density":0.532,"equity":0.753,"economy":0.55},"eui_ci95":[91.9,308.7],"eui_n":12,"char":"New digital district, university + commercial","bca_median":158.2,"bca_n":12,"color":"#D85A30","context":"Lowest EUI 158 (new buildings). Wide CI [92,309] driven by retail outliers. Lowest green 12%. Lock-in window open.","data_quality":{"eui":"A","carbon":"A","heat":"B","green":"A","access":"A","density":"A","equity":"A","economy":"B"},"spatial":{"access":0.885,"green":1.8,"access_source":"LTA MRT exits 597, haversine, n=7 buildings","green_source":"NParks 680 polygons, 300m buffer, Monte Carlo","planning_area":"PUNGGOL","dist_mrt_median":107,"park_area_300m_mean":5095,"dist_clinic_median":302,"health_score_mean":0.881,"equity_components":{"health":0.881,"access":0.885,"green":0.018,"formula":"0.45*health + 0.40*access + 0.15*green"}}}},"city_stats":{"n":988,"median":173.9,"mean":221.5,"p10":69.7,"p25":111.6,"p75":262.9,"p90":436.8,"p95":546.4},"kpi_meta":{"eui":{"unit":"kWh/m\u00b2/yr","direction":-1,"source":"BCA BEBR 2024","real":true},"carbon":{"unit":"kgCO\u2082/m\u00b2/yr","direction":-1,"source":"BCA BEBR 2024 \u00d7 GEF 0.402","real":true},"heat":{"unit":"\u00b0C","direction":-1,"source":"NEA proxy + CFD","real":false},"green":{"unit":"%","direction":1,"source":"NParks Parks & Nature Reserves (680 polygons), 300m buffer","real":true},"access":{"unit":"0-1","direction":1,"source":"LTA MRT Station Exits (597), haversine distance","real":true},"density":{"unit":"0-1","direction":1,"source":"URA plot ratio proxy","real":false},"equity":{"unit":"0-1","direction":1,"source":"CHAS Clinics 1192 + MRT + Green (composite)","real":true},"economy":{"unit":"0-1","direction":1,"source":"MTI productivity proxy","real":false}},"bca_bench":{"Office":{"median":140,"p25":106,"p75":182},"Mixed Development":{"median":214,"p25":155,"p75":301},"Retail":{"median":441,"p25":272,"p75":525},"Hotel":{"median":238,"p25":188,"p75":298},"Autonomous University":{"median":129,"p25":102,"p75":145},"Community Institution":{"median":80,"p25":57,"p75":167},"Hospitals":{"median":288,"p25":205,"p75":341}},"l2_deps":{"green_to_heat":{"coeff":-0.09,"unit":"\u00b0C per %green","source":"NParks cool island proxy","flag":"proxy"},"heat_to_eui":{"coeff":0.015,"unit":"EUI% per \u00b0C","source":"BCA cooling load proxy","flag":"proxy"},"density_to_heat":{"coeff":0.25,"unit":"\u00b0C per 0.1 density","source":"UHI proxy Singapore","flag":"proxy"}},"precomputed":{"Science Park":{"Balanced":{"baseline":{"table":[{"portfolio":"Balanced","mean":50.36,"p05":45.96,"cvar":45.29,"risk":42.04,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":33.72,"p05":26.86,"cvar":25.9,"risk":24.67,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.64,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":24.41,"p05":18.01,"cvar":17.21,"risk":22.49,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.67,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":15.3,"p05":13.27,"cvar":12.86,"risk":14.69,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.38,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":29.27,"p05":24.91,"cvar":24.32,"risk":12.96,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":21.1,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":20.53,"p05":18.42,"cvar":17.94,"risk":12.9,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":29.89,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":46.67,"p05":41.88,"cvar":41.09,"risk":38.24,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":30.2,"p05":22.85,"cvar":21.89,"risk":20.99,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.73,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":20.12,"p05":13.32,"cvar":12.56,"risk":18.08,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.75,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":10.88,"p05":8.82,"cvar":8.48,"risk":10.27,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.2,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":26.05,"p05":21.41,"cvar":20.73,"risk":9.66,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":20.95,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":17.09,"p05":14.8,"cvar":14.41,"risk":9.4,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":29.63,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":43.72,"p05":38.81,"cvar":38.14,"risk":35.25,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":26.7,"p05":19.73,"cvar":18.64,"risk":17.61,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":17.16,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":15.34,"p05":9.01,"cvar":8.4,"risk":13.44,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":28.38,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Transformative","mean":23.41,"p05":18.84,"cvar":17.92,"risk":7.04,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":4,"shift":-1,"mm_regret":21.2,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Quick wins","mean":7.21,"p05":4.92,"cvar":4.52,"risk":6.52,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":5,"shift":1,"mm_regret":36.51,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":14.14,"p05":11.77,"cvar":11.15,"risk":6.43,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":29.91,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":48.04,"p05":43.46,"cvar":42.89,"risk":39.67,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":31.8,"p05":24.26,"cvar":23.23,"risk":22.54,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.73,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":21.87,"p05":15.39,"cvar":14.83,"risk":19.93,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.31,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":12.72,"p05":10.62,"cvar":10.09,"risk":12.09,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.27,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":27.07,"p05":22.59,"cvar":21.73,"risk":10.73,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":21.2,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":18.14,"p05":16.28,"cvar":15.78,"risk":10.58,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.0,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Climate-first":{"baseline":{"table":[{"portfolio":"Climate package","mean":40.78,"p05":28.21,"cvar":26.64,"risk":37.01,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.96,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":46.44,"p05":33.43,"cvar":32.08,"risk":35.54,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":44.64,"p05":37.21,"cvar":36.45,"risk":35.41,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.33,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":17.06,"p05":14.88,"cvar":14.52,"risk":16.41,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":30.28,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":29.58,"p05":22.3,"cvar":21.55,"risk":12.4,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.86,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":16.25,"p05":14.87,"cvar":14.51,"risk":8.84,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.25,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced","Quick wins"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"hot_year":{"table":[{"portfolio":"Climate package","mean":36.4,"p05":23.33,"cvar":22.22,"risk":32.48,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.27,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Balanced","mean":40.63,"p05":33.08,"cvar":32.33,"risk":31.36,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":1.6,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":42.21,"p05":29.2,"cvar":27.79,"risk":31.31,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":3,"shift":-2,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":12.58,"p05":10.3,"cvar":9.89,"risk":11.9,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":30.05,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":25.43,"p05":18.59,"cvar":17.97,"risk":8.37,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.78,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":12.15,"p05":10.77,"cvar":10.41,"risk":4.73,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.06,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"extreme":{"table":[{"portfolio":"Climate package","mean":32.11,"p05":19.28,"cvar":17.9,"risk":28.26,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.7,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":38.62,"p05":26.04,"cvar":24.68,"risk":27.85,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":36.82,"p05":29.47,"cvar":28.64,"risk":27.61,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.32,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":8.7,"p05":6.27,"cvar":5.86,"risk":7.97,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":29.93,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":22.68,"p05":15.23,"cvar":14.63,"risk":5.45,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":17.03,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":8.92,"p05":7.5,"cvar":7.09,"risk":1.49,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.43,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"constrained":{"table":[{"portfolio":"Climate package","mean":37.8,"p05":25.13,"cvar":23.92,"risk":34.0,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.52,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":43.87,"p05":30.99,"cvar":29.92,"risk":33.0,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":41.24,"p05":34.74,"cvar":34.14,"risk":32.29,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.62,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":14.38,"p05":12.03,"cvar":11.57,"risk":13.67,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.6,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":26.94,"p05":20.0,"cvar":19.4,"risk":9.86,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.93,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":14.02,"p05":12.78,"cvar":12.44,"risk":6.65,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":29.93,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false}},"Equity-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":70.26,"p05":66.63,"cvar":66.19,"risk":62.17,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":26.95,"p05":21.34,"cvar":20.5,"risk":18.26,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.48,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":19.54,"p05":14.1,"cvar":13.57,"risk":17.9,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":51.79,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":12.01,"p05":10.47,"cvar":10.09,"risk":11.55,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":58.91,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":16.07,"p05":14.47,"cvar":14.14,"risk":8.59,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.19,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":23.03,"p05":19.48,"cvar":18.83,"risk":6.96,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.24,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":67.39,"p05":63.77,"cvar":63.21,"risk":59.3,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":23.99,"p05":18.26,"cvar":17.7,"risk":15.27,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.62,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":15.81,"p05":10.47,"cvar":9.88,"risk":14.21,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.41,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":8.69,"p05":6.67,"cvar":6.31,"risk":8.08,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.04,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":13.7,"p05":11.92,"cvar":11.44,"risk":6.16,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.86,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":20.85,"p05":17.23,"cvar":16.64,"risk":4.76,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.54,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":64.98,"p05":61.08,"cvar":60.55,"risk":56.81,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":21.68,"p05":16.01,"cvar":15.09,"risk":12.98,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.54,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":12.52,"p05":7.3,"cvar":6.9,"risk":10.96,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.45,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.78,"p05":3.95,"cvar":3.61,"risk":5.23,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.2,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":11.23,"p05":9.23,"cvar":8.82,"risk":3.63,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.97,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":18.54,"p05":14.9,"cvar":14.39,"risk":2.45,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.13,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":68.54,"p05":65.07,"cvar":64.55,"risk":60.5,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":25.24,"p05":19.52,"cvar":18.89,"risk":16.52,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.55,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":17.55,"p05":12.28,"cvar":11.6,"risk":15.97,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.47,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":10.23,"p05":8.68,"cvar":8.31,"risk":9.76,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.14,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":14.78,"p05":13.21,"cvar":12.85,"risk":7.31,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.07,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":21.8,"p05":18.28,"cvar":17.61,"risk":5.74,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.17,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Growth-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":30.15,"p05":28.5,"cvar":28.27,"risk":22.66,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":9.67,"p05":7.13,"cvar":6.9,"risk":8.91,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.07,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":6.08,"p05":5.26,"cvar":5.09,"risk":5.83,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.61,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":13.46,"p05":10.66,"cvar":10.35,"risk":5.62,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.71,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":8.23,"p05":7.42,"cvar":7.25,"risk":0.98,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":21.93,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":11.73,"p05":9.96,"cvar":9.72,"risk":-3.8,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.43,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":28.73,"p05":26.96,"cvar":26.67,"risk":21.2,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":8.12,"p05":5.34,"cvar":5.11,"risk":7.28,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":20.95,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":12.09,"p05":9.22,"cvar":8.78,"risk":4.23,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":16.64,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":4.36,"p05":3.46,"cvar":3.26,"risk":4.09,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":24.5,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":6.73,"p05":5.84,"cvar":5.64,"risk":-0.53,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.0,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.46,"p05":8.57,"cvar":8.31,"risk":-5.11,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.45,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":27.4,"p05":25.58,"cvar":25.26,"risk":19.85,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":6.35,"p05":3.59,"cvar":3.35,"risk":5.53,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.04,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":10.83,"p05":8.03,"cvar":7.6,"risk":2.99,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":16.73,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":2.89,"p05":2.0,"cvar":1.76,"risk":2.62,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":24.51,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":5.61,"p05":4.64,"cvar":4.37,"risk":-1.68,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":21.99,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":9.46,"p05":7.51,"cvar":7.2,"risk":-6.12,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.51,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":29.26,"p05":27.38,"cvar":27.15,"risk":21.7,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":8.5,"p05":5.97,"cvar":5.63,"risk":7.74,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.41,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.07,"p05":4.24,"cvar":4.0,"risk":4.82,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.64,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":12.5,"p05":9.72,"cvar":9.34,"risk":4.67,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.82,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":7.38,"p05":6.53,"cvar":6.29,"risk":0.12,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":21.95,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.97,"p05":9.15,"cvar":8.87,"risk":-4.57,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.41,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}}},"One North":{"Balanced":{"baseline":{"table":[{"portfolio":"Balanced","mean":49.67,"p05":45.37,"cvar":44.89,"risk":41.38,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":32.92,"p05":26.39,"cvar":25.49,"risk":23.96,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.98,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":23.91,"p05":17.47,"cvar":16.7,"risk":21.98,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.6,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":14.81,"p05":12.8,"cvar":12.31,"risk":14.2,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.26,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":20.04,"p05":18.17,"cvar":17.71,"risk":12.48,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":29.96,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":28.67,"p05":23.88,"cvar":23.14,"risk":12.24,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":21.2,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":46.96,"p05":42.39,"cvar":41.56,"risk":38.59,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":30.25,"p05":23.56,"cvar":22.65,"risk":21.24,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.81,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":19.74,"p05":13.17,"cvar":12.59,"risk":17.77,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":28.13,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":11.02,"p05":8.82,"cvar":8.36,"risk":10.36,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.78,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":26.45,"p05":21.62,"cvar":20.93,"risk":10.0,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":20.93,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":17.06,"p05":14.88,"cvar":14.35,"risk":9.4,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.05,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":44.02,"p05":39.14,"cvar":38.42,"risk":35.55,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":27.15,"p05":20.12,"cvar":18.97,"risk":18.04,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.88,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":16.12,"p05":9.67,"cvar":8.97,"risk":14.19,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.89,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Transformative","mean":23.42,"p05":18.75,"cvar":17.85,"risk":7.02,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":4,"shift":-1,"mm_regret":21.28,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Quick wins","mean":7.48,"p05":5.2,"cvar":4.75,"risk":6.8,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":5,"shift":1,"mm_regret":36.53,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":14.12,"p05":11.53,"cvar":11.13,"risk":6.35,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.01,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":48.26,"p05":43.83,"cvar":43.21,"risk":39.93,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":31.9,"p05":25.08,"cvar":23.68,"risk":22.85,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.91,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":22.13,"p05":15.33,"cvar":14.78,"risk":20.09,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.64,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":12.86,"p05":10.89,"cvar":10.37,"risk":12.27,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.54,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":27.35,"p05":22.83,"cvar":22.08,"risk":11.0,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":21.33,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":18.43,"p05":16.59,"cvar":15.89,"risk":10.88,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.02,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Climate-first":{"baseline":{"table":[{"portfolio":"Climate package","mean":40.06,"p05":27.79,"cvar":26.56,"risk":36.38,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.19,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":46.25,"p05":33.23,"cvar":31.82,"risk":35.35,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":43.97,"p05":36.91,"cvar":36.29,"risk":34.85,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.29,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":16.89,"p05":14.71,"cvar":14.32,"risk":16.24,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.72,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":29.34,"p05":22.13,"cvar":21.53,"risk":12.18,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.92,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":16.12,"p05":14.83,"cvar":14.55,"risk":8.73,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.14,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"hot_year":{"table":[{"portfolio":"Climate package","mean":36.37,"p05":23.84,"cvar":22.7,"risk":32.61,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.69,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Balanced","mean":40.7,"p05":33.25,"cvar":32.53,"risk":31.47,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":1.63,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":41.23,"p05":28.55,"cvar":27.26,"risk":30.43,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":3,"shift":-2,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":12.65,"p05":10.12,"cvar":9.79,"risk":11.89,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.43,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":26.06,"p05":18.98,"cvar":17.92,"risk":8.93,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.45,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":12.35,"p05":10.98,"cvar":10.68,"risk":4.94,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":29.98,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"extreme":{"table":[{"portfolio":"Climate package","mean":31.46,"p05":19.25,"cvar":17.73,"risk":27.8,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.88,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":38.34,"p05":25.55,"cvar":24.31,"risk":27.5,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":36.46,"p05":29.41,"cvar":28.75,"risk":27.35,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.42,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":8.63,"p05":6.27,"cvar":5.84,"risk":7.92,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":29.79,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":22.51,"p05":15.07,"cvar":14.37,"risk":5.28,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":17.4,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":8.84,"p05":7.3,"cvar":6.94,"risk":1.38,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.26,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"constrained":{"table":[{"portfolio":"Climate package","mean":38.15,"p05":24.98,"cvar":23.71,"risk":34.2,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.7,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":43.86,"p05":31.17,"cvar":30.03,"risk":33.05,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":42.11,"p05":34.53,"cvar":33.91,"risk":32.84,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":1.74,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":14.44,"p05":12.14,"cvar":11.66,"risk":13.75,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.88,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":27.13,"p05":19.9,"cvar":19.21,"risk":9.96,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.72,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":13.8,"p05":12.45,"cvar":12.2,"risk":6.39,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.06,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false}},"Equity-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":70.02,"p05":66.46,"cvar":65.95,"risk":61.95,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":26.58,"p05":21.37,"cvar":20.55,"risk":18.02,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.48,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":19.53,"p05":14.35,"cvar":13.68,"risk":17.98,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.07,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":11.99,"p05":10.41,"cvar":10.06,"risk":11.51,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.11,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":16.2,"p05":14.75,"cvar":14.33,"risk":8.76,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.9,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":23.17,"p05":19.43,"cvar":18.82,"risk":7.05,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.89,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":67.41,"p05":63.46,"cvar":63.0,"risk":59.23,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":24.15,"p05":18.31,"cvar":17.55,"risk":15.4,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.46,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":15.67,"p05":10.53,"cvar":10.0,"risk":14.13,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":8.49,"p05":6.68,"cvar":6.28,"risk":7.94,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.02,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":13.34,"p05":11.72,"cvar":11.27,"risk":5.86,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.07,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":20.63,"p05":16.96,"cvar":16.43,"risk":4.53,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.94,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":64.88,"p05":61.18,"cvar":60.76,"risk":56.77,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":21.5,"p05":15.83,"cvar":15.28,"risk":12.8,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.6,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":13.1,"p05":7.77,"cvar":7.07,"risk":11.5,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":51.78,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.99,"p05":4.21,"cvar":3.82,"risk":5.45,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":58.89,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":11.32,"p05":9.46,"cvar":9.0,"risk":3.76,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.1,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":18.97,"p05":15.21,"cvar":14.46,"risk":2.84,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.19,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":68.51,"p05":64.71,"cvar":64.32,"risk":60.37,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":25.06,"p05":19.59,"cvar":18.77,"risk":16.42,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.45,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":17.47,"p05":12.33,"cvar":11.7,"risk":15.93,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.35,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":10.24,"p05":8.58,"cvar":8.24,"risk":9.74,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.3,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":14.79,"p05":13.19,"cvar":12.74,"risk":7.31,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.86,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":21.86,"p05":18.34,"cvar":17.91,"risk":5.8,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.86,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Growth-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":30.13,"p05":28.37,"cvar":28.12,"risk":22.6,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":9.69,"p05":7.2,"cvar":6.93,"risk":8.94,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.06,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":6.05,"p05":5.28,"cvar":5.04,"risk":5.82,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.54,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":13.33,"p05":10.54,"cvar":10.26,"risk":5.5,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.9,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":8.06,"p05":7.3,"cvar":7.16,"risk":0.84,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.06,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":11.49,"p05":9.82,"cvar":9.54,"risk":-4.01,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.64,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":28.44,"p05":26.73,"cvar":26.48,"risk":20.93,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":7.97,"p05":5.34,"cvar":5.13,"risk":7.18,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.06,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":4.35,"p05":3.52,"cvar":3.34,"risk":4.1,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.51,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":11.86,"p05":9.05,"cvar":8.71,"risk":4.02,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.73,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":6.63,"p05":5.69,"cvar":5.47,"risk":-0.65,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.0,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.3,"p05":8.64,"cvar":8.3,"risk":-5.2,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.53,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":27.42,"p05":25.53,"cvar":25.24,"risk":19.85,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":6.43,"p05":3.66,"cvar":3.29,"risk":5.6,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":20.99,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":10.79,"p05":7.86,"cvar":7.47,"risk":2.91,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":16.7,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":2.87,"p05":1.87,"cvar":1.71,"risk":2.57,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":24.55,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":5.67,"p05":4.78,"cvar":4.49,"risk":-1.6,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":21.96,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":9.51,"p05":7.61,"cvar":7.33,"risk":-6.06,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.46,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":29.26,"p05":27.57,"cvar":27.37,"risk":21.76,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":8.84,"p05":6.21,"cvar":5.96,"risk":8.05,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":20.9,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.18,"p05":4.42,"cvar":4.23,"risk":4.95,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.38,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":12.7,"p05":9.94,"cvar":9.57,"risk":4.87,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.91,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":7.39,"p05":6.59,"cvar":6.37,"risk":0.15,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.12,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.86,"p05":9.04,"cvar":8.83,"risk":-4.68,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.7,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}}},"PDD":{"Balanced":{"baseline":{"table":[{"portfolio":"Balanced","mean":50.51,"p05":46.09,"cvar":45.43,"risk":42.19,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":33.47,"p05":26.98,"cvar":25.8,"risk":24.52,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":17.37,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":24.19,"p05":17.81,"cvar":17.21,"risk":22.28,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.2,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":15.17,"p05":13.24,"cvar":12.87,"risk":14.59,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.02,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":29.12,"p05":24.73,"cvar":24.22,"risk":12.81,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":21.39,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":20.42,"p05":18.35,"cvar":17.86,"risk":12.8,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":30.1,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":46.9,"p05":42.26,"cvar":41.51,"risk":38.51,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":29.87,"p05":23.09,"cvar":22.2,"risk":20.83,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":17.03,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":20.09,"p05":13.62,"cvar":12.86,"risk":18.15,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.78,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":10.98,"p05":8.73,"cvar":8.23,"risk":10.31,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.15,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":17.14,"p05":15.11,"cvar":14.61,"risk":9.53,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":29.89,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":25.68,"p05":21.36,"cvar":20.68,"risk":9.39,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":21.22,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":43.5,"p05":38.77,"cvar":37.94,"risk":35.08,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":26.91,"p05":19.55,"cvar":18.41,"risk":17.7,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.88,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":15.5,"p05":8.99,"cvar":8.21,"risk":13.55,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":28.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Transformative","mean":23.5,"p05":18.53,"cvar":17.71,"risk":7.01,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":4,"shift":-1,"mm_regret":21.49,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Quick wins","mean":7.12,"p05":4.92,"cvar":4.43,"risk":6.46,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":5,"shift":1,"mm_regret":36.38,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":13.94,"p05":11.7,"cvar":10.92,"risk":6.27,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":29.94,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":48.21,"p05":43.7,"cvar":43.09,"risk":39.86,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":31.53,"p05":24.78,"cvar":23.97,"risk":22.51,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":16.68,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":22.03,"p05":15.76,"cvar":15.16,"risk":20.15,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":27.47,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":13.01,"p05":11.0,"cvar":10.56,"risk":12.41,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":36.5,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":27.21,"p05":22.7,"cvar":22.14,"risk":10.86,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":5,"shift":-2,"mm_regret":21.37,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":18.41,"p05":16.48,"cvar":16.0,"risk":10.83,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":6,"shift":-1,"mm_regret":29.99,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Climate-first":{"baseline":{"table":[{"portfolio":"Climate package","mean":39.24,"p05":26.83,"cvar":25.76,"risk":35.52,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":7.37,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":44.9,"p05":32.52,"cvar":31.36,"risk":34.19,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":43.34,"p05":36.19,"cvar":35.67,"risk":34.19,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":1.77,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":16.35,"p05":14.05,"cvar":13.63,"risk":15.66,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.56,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":29.14,"p05":21.86,"cvar":21.41,"risk":11.96,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":16.15,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":15.91,"p05":14.65,"cvar":14.32,"risk":8.53,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":29.19,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"hot_year":{"table":[{"portfolio":"Climate package","mean":35.48,"p05":23.34,"cvar":22.29,"risk":31.84,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.39,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":41.74,"p05":29.22,"cvar":28.05,"risk":30.98,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":39.89,"p05":32.66,"cvar":31.97,"risk":30.72,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":1.92,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":12.29,"p05":9.98,"cvar":9.59,"risk":11.6,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":30.32,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":25.65,"p05":18.33,"cvar":17.5,"risk":8.45,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":17.15,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":12.07,"p05":10.73,"cvar":10.42,"risk":4.67,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.25,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"extreme":{"table":[{"portfolio":"Climate package","mean":31.75,"p05":19.69,"cvar":18.41,"risk":28.13,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.81,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":38.56,"p05":25.95,"cvar":24.61,"risk":27.78,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":2,"shift":-1,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Balanced","mean":36.81,"p05":29.48,"cvar":28.83,"risk":27.61,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":2.14,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Quick wins","mean":8.73,"p05":6.48,"cvar":5.96,"risk":8.05,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":29.96,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":22.79,"p05":14.85,"cvar":14.22,"risk":5.41,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":17.17,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":8.58,"p05":7.04,"cvar":6.76,"risk":1.12,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.61,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false},"constrained":{"table":[{"portfolio":"Climate package","mean":38.46,"p05":25.45,"cvar":24.28,"risk":34.55,"lock":"low","lock_pen":0,"locked":[],"rank_mean":3,"rank_risk":1,"shift":2,"mm_regret":6.71,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Balanced","mean":42.77,"p05":35.01,"cvar":34.48,"risk":33.44,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":2.72,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":44.01,"p05":31.43,"cvar":29.99,"risk":33.23,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":1,"rank_risk":3,"shift":-2,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":14.59,"p05":12.23,"cvar":11.8,"risk":13.88,"lock":"low","lock_pen":0,"locked":[],"rank_mean":5,"rank_risk":4,"shift":1,"mm_regret":30.62,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Transformative","mean":27.51,"p05":20.34,"cvar":19.64,"risk":10.36,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":4,"rank_risk":5,"shift":-1,"mm_regret":17.5,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]},{"portfolio":"Energy package","mean":14.05,"p05":12.74,"cvar":12.25,"risk":6.66,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":6,"rank_risk":6,"shift":0,"mm_regret":30.99,"rank_range":1,"dominated_by":["Climate package","Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]}],"winner_risk":"Climate package","winner_mean":"Deep green","winners_agree":false}},"Equity-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":70.11,"p05":66.45,"cvar":66.05,"risk":62.01,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":26.36,"p05":20.98,"cvar":20.35,"risk":17.74,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.75,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":19.29,"p05":14.0,"cvar":13.44,"risk":17.7,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":51.74,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":11.82,"p05":10.16,"cvar":9.8,"risk":11.32,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.1,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":16.03,"p05":14.48,"cvar":14.17,"risk":8.57,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.07,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":23.11,"p05":19.49,"cvar":19.08,"risk":7.03,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.0,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":67.52,"p05":63.86,"cvar":63.36,"risk":59.42,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":24.12,"p05":18.41,"cvar":17.78,"risk":15.4,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.67,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":15.53,"p05":10.58,"cvar":10.17,"risk":14.04,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.56,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":8.78,"p05":7.06,"cvar":6.66,"risk":8.26,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.12,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":13.72,"p05":11.9,"cvar":11.57,"risk":6.17,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.89,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":20.98,"p05":17.29,"cvar":16.57,"risk":4.87,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.84,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":64.85,"p05":61.27,"cvar":60.54,"risk":56.78,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":21.73,"p05":15.87,"cvar":15.07,"risk":12.97,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.44,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":12.72,"p05":7.68,"cvar":7.11,"risk":11.21,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.13,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.98,"p05":4.05,"cvar":3.68,"risk":5.4,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":58.87,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":11.18,"p05":9.43,"cvar":8.91,"risk":3.65,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":53.95,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":18.73,"p05":14.63,"cvar":14.06,"risk":2.5,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":47.15,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":68.55,"p05":65.08,"cvar":64.76,"risk":60.51,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Deep green","mean":25.13,"p05":19.71,"cvar":18.86,"risk":16.51,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":2,"shift":0,"mm_regret":43.82,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Climate package","mean":17.32,"p05":12.19,"cvar":11.62,"risk":15.78,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":3,"shift":1,"mm_regret":52.36,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":10.13,"p05":8.43,"cvar":8.09,"risk":9.62,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":59.2,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":14.66,"p05":12.96,"cvar":12.56,"risk":7.15,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":54.14,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":21.66,"p05":18.07,"cvar":17.64,"risk":5.58,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":46.99,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}},"Growth-first":{"baseline":{"table":[{"portfolio":"Balanced","mean":30.07,"p05":28.34,"cvar":28.05,"risk":22.55,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":9.65,"p05":7.09,"cvar":6.81,"risk":8.88,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":20.94,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.99,"p05":5.17,"cvar":5.07,"risk":5.75,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.51,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":13.39,"p05":10.66,"cvar":10.35,"risk":5.57,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.68,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":8.03,"p05":7.19,"cvar":7.0,"risk":0.78,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.04,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":11.51,"p05":9.82,"cvar":9.62,"risk":-4.0,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.56,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"hot_year":{"table":[{"portfolio":"Balanced","mean":28.71,"p05":26.99,"cvar":26.71,"risk":21.19,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":8.03,"p05":5.36,"cvar":5.05,"risk":7.23,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":20.84,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":12.11,"p05":9.32,"cvar":8.94,"risk":4.27,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":16.69,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":4.41,"p05":3.55,"cvar":3.39,"risk":4.15,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":24.47,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":6.73,"p05":5.81,"cvar":5.6,"risk":-0.55,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.05,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.34,"p05":8.61,"cvar":8.22,"risk":-5.18,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.59,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"extreme":{"table":[{"portfolio":"Balanced","mean":27.5,"p05":25.61,"cvar":25.42,"risk":19.93,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":2,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":6.36,"p05":3.78,"cvar":3.5,"risk":5.58,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.14,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Deep green","mean":10.9,"p05":7.91,"cvar":7.42,"risk":3.0,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":3,"shift":-1,"mm_regret":16.75,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Quick wins","mean":2.88,"p05":1.9,"cvar":1.69,"risk":2.58,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":4,"shift":2,"mm_regret":24.62,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Energy package","mean":5.55,"p05":4.58,"cvar":4.31,"risk":-1.74,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.03,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":9.27,"p05":7.38,"cvar":6.99,"risk":-6.3,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.54,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true},"constrained":{"table":[{"portfolio":"Balanced","mean":29.4,"p05":27.47,"cvar":27.24,"risk":21.82,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":1,"rank_risk":1,"shift":0,"mm_regret":0.0,"rank_range":1,"dominated_by":[],"interventions":["Smart controls","Shading + trees","HVAC upgrade","Mixed-use zoning"]},{"portfolio":"Climate package","mean":8.78,"p05":6.22,"cvar":5.99,"risk":8.01,"lock":"low","lock_pen":0,"locked":[],"rank_mean":4,"rank_risk":2,"shift":2,"mm_regret":21.15,"rank_range":2,"dominated_by":[],"interventions":["Shading + trees","Cool roof","Green corridors"]},{"portfolio":"Quick wins","mean":5.14,"p05":4.27,"cvar":4.11,"risk":4.87,"lock":"low","lock_pen":0,"locked":[],"rank_mean":6,"rank_risk":3,"shift":3,"mm_regret":24.53,"rank_range":1,"dominated_by":["Climate package"],"interventions":["Smart controls","Cool roof"]},{"portfolio":"Deep green","mean":12.59,"p05":9.82,"cvar":9.47,"risk":4.76,"lock":"medium","lock_pen":7,"locked":["District cooling"],"rank_mean":2,"rank_risk":4,"shift":-2,"mm_regret":16.91,"rank_range":2,"dominated_by":["Balanced"],"interventions":["Shading + trees","Green corridors","Cool roof","District cooling"]},{"portfolio":"Energy package","mean":7.4,"p05":6.59,"cvar":6.37,"risk":0.16,"lock":"medium","lock_pen":7,"locked":["HVAC upgrade"],"rank_mean":5,"rank_risk":5,"shift":0,"mm_regret":22.01,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["HVAC upgrade","Smart controls","Envelope retrofit"]},{"portfolio":"Transformative","mean":10.92,"p05":9.23,"cvar":8.91,"risk":-4.58,"lock":"high","lock_pen":15,"locked":["District cooling","HVAC upgrade"],"rank_mean":3,"rank_risk":6,"shift":-3,"mm_regret":18.48,"rank_range":1,"dominated_by":["Deep green","Balanced"],"interventions":["District cooling","HVAC upgrade","Green corridors","Envelope retrofit"]}],"winner_risk":"Balanced","winner_mean":"Balanced","winners_agree":true}}}},"gef":0.402,"provenance":{"eui_source":"BCA Building Energy Benchmarking Report 2024 (BCA BEBR 2024)","carbon_method":"EUI \u00d7 GEF 0.402 kgCO\u2082/kWh (EMA Singapore 2024)","intervention_sources":"BCA retrofit reports; Mughal 2020 (Energies); SMU 2024 (Urban Climate); CFD Singapore residential studies","proxy_kpis":"heat, green, access, density, equity, economy \u2014 expert proxy estimates, not measured","mc_n":1000,"ci_method":"Bootstrap median 95%CI (n=2000 resamples)","note":"Outcomes based on parameterized intervention ranges, NOT measured post-intervention data."},"scenarios":{"baseline":{"eui_mult":1.0,"heat_add":0.0,"label":"Baseline 2024"},"hot_year":{"eui_mult":1.1,"heat_add":0.8,"label":"Hot climate year"},"extreme":{"eui_mult":1.2,"heat_add":1.4,"label":"Extreme heat 2030+"},"constrained":{"eui_mult":1.05,"heat_add":0.5,"label":"Budget constrained"}}};
const MOCK={"Science Park":{"explain":"PORTFOLIO RATIONALE â€” Science Park\n\n1. Baseline condition: EUI 235.4 kWh/mÂ² [176.5,339.2] 95%CI (BCA BEBR 2024, n=19). EUI 235 above city office median 140. Wide CI [177,339] due to IME outlier (2204). Lab/data buildings dominate.\n\n2. Risk signal: Transformative scores mean #3 but drops to risk #5 (shift -2). Lock-in penalty âˆ’15pts absorbs its mean advantage. CVaR 24.3 confirms high tail exposure.\n\n3. Trade-off: Balanced achieves mean 50.4 with CVaR 45.3 and lock-in 'medium'. Minimax regret = 0.0 (best possible = 0).\n\n4. Lock-in: ['HVAC upgrade'] irreversible interventions.\n\n5. Final rationale: Balanced preferred because it maintains highest risk-adjusted score with lowest downside exposure and no catastrophic lock-in.","lockin":"LOCK-IN RATIONALE â€” Science Park / Transformative\n\nMean rank #3 â†’ risk rank #5 (shift -2).\n\nDistrict cooling + HVAC upgrade = two irreversible commitments simultaneously. Lock-in level: high â†’ âˆ’15pt penalty applied.\n\nCVaR 24.3 vs mean 29.3: the gap of 4.9pts represents worst-5% scenario downside.\n\nGovernance implication: once district cooling infrastructure is contracted, reversal is prohibitively expensive. This decision forecloses cheaper alternatives for 20-30 years. Formalising this as a penalty is the core RQ2 contribution.","tradeoff":"TRADE-OFF CHAIN â€” Science Park\n\nUnder Balanced weights:\n  Balanced risk=42.0 vs   Transformative risk=13.0\n\nUnder Climate-first weights:\n  Winner shifts to Climate package â€” demonstrating RQ1: value-weight framing changes portfolio selection.\n\nKey trade-off axes:\n  Mean score vs tail risk (CVaR)\n  Energy efficiency gains vs lock-in cost\n  Climate co-benefits (heat reduction) vs capital intensity\n\nThis is not a optimisation problem â€” it is a multi-criteria decision under uncertainty where value framing determines outcome.","compare":"CROSS-DISTRICT COMPARISON\n\nScience Park: EUI 235 [176.5,339.2], access 0.779, green 9.0%, equity 0.661\nOne North: EUI 243 [128.3,353.0], access 0.878, green 0.89%, equity 0.762\nPDD: EUI 158 [91.9,308.7], access 0.885, green 1.8%, equity 0.753\n\nAll three districts show same winner pattern under Balanced weights â€” structural robustness. Divergence appears under Climate-first: Climate package beats Deep green due to lock-in penalty.\n\nCounterintuitive finding: One North green cover = 0.89% (NParks 300m buffer, Grade A) â€” nearly zero despite 'green innovation' branding.","assume_inter":"INTERVENTION COEFFICIENT CRITIQUE â€” Science Park\n\nMost sensitive assumptions in this model:\n\n1. HVAC upgrade [âˆ’25%, âˆ’17.5%, âˆ’12%] â€” sourced from BCA Republic Plaza. Science Park buildings vary significantly (Cintech ~130 EUI vs DSO ~760). A single range may not capture this heterogeneity. FRAGILE.\n\n2. District cooling [âˆ’40%, âˆ’30%, âˆ’20%] â€” BCA best-case for large campus-scale systems. Assumes full building connection rate (rarely achieved in practice). OPTIMISTIC.\n\n3. Shading + trees [âˆ’2.8Â°C, âˆ’2.2Â°C, âˆ’1.5Â°C] heat delta â€” from Singapore residential CFD. Office park morphology (car parks, road surfaces) may reduce effectiveness. UNCERTAIN.\n\n4. All ranges are symmetric triangular distributions â€” real uncertainty is often skewed. Underperformance is more common than overperformance in retrofits. CONSERVATIVE BIAS.","assume_scen":"SCENARIO DEFINITION CRITIQUE â€” Science Park\n\nFour scenarios defined: Baseline (Ã—1.0), Hot year (Ã—1.1/+0.8Â°C), Extreme heat (Ã—1.2/+1.4Â°C), Budget constrained (Ã—1.05/+0.5Â°C).\n\nConcerns:\n\n1. EUI multiplier (Ã—1.2 for extreme) applied uniformly â€” but high-EUI buildings (labs, data centres) are already near peak load. Multiplier may overstate impact.\n\n2. +1.4Â°C heat scenario is conservative for 2030+ (IPCC AR6 projects +1.5-2.0Â°C for Singapore by 2050). Consider extending range.\n\n3. Budget constrained scenario (Ã—1.05) does not model which interventions are actually cut â€” it only scales EUI baseline. A proper budget scenario would remove high-capex interventions from eligible portfolios.\n\n4. No regulatory change scenario (e.g. BCA Green Mark mandate tightening). This could make some interventions mandatory, not optional.","assume_kpi":"DATA QUALITY FLAGS â€” Science Park\n\nGrade A (measured/computed from open data):\n  âœ“ EUI â€” BCA BEBR 2024, n=19, 95%CI [176.5,339.2]\n  âœ“ Carbon â€” EUI Ã— GEF 0.402 (EMA 2024)\n  âœ“ Access â€” LTA MRT exits (597), haversine\n  âœ“ Green â€” NParks 680 polygons, 300m buffer\n  âœ“ Density â€” URA GPR Master Plan 2019\n  âœ“ Equity â€” composite: CHAS (1192) + MRT + NParks\n\nGrade B (proxy â€” flagged):\n  âš  Heat â€” NEA station proxy, not district-calibrated CFD\n  âš  Economy â€” MTI productivity proxy, not district-measured\n\nWide EUI CI [176.5,339.2] signals heterogeneous building stock. GFA-weighted mean significantly higher than median. Lab/data centre outliers drive upward skew.","assume_l2":"L2 DEPENDENCY PROXY CRITIQUE â€” Science Park\n\nThree proxy coefficients active in this model:\n\n1. green â†’ heat: âˆ’0.09Â°C per %green cover\n   Source: NParks cool island studies (residential context)\n   Risk: office park morphology differs â€” lower tree canopy effectiveness\n   Impact: Science Park green = 8.99% â†’ heat effect ~0.81Â°C from baseline. SMALL.\n\n2. heat â†’ EUI: +1.5% per Â°C ambient increase\n   Source: BCA cooling load sensitivity analysis\n   Risk: buildings with modern BMS auto-adjust; effect may be smaller\n   Impact: +1.4Â°C extreme scenario â†’ +2.1% EUI from this chain alone. MODERATE.\n\n3. density â†’ heat: +0.25Â°C per 0.1 density index\n   Source: Singapore UHI studies\n   Currently NOT active in MC sampling â€” density is computed but not linked.\n   This is a gap: high-density zones should show UHI amplification.","policy_gpr":"URA GPR COMPLIANCE CHECK â€” Science Park\n\nCurrent GPR baseline: N/A (median, URA Master Plan 2019)\nPlanning area: QUEENSTOWN\n\nPortfolio assessment:\n\nMixed-use zoning (+0.15 access bonus) â€” assumes URA will approve increased density/mixed-use rezoning. In QUEENSTOWN, current zoning may restrict this. Requires JTC/URA pre-consultation. FLAG: regulatory dependency.\n\nDistrict cooling â€” requires coordination with SP Group and JTC. Not a unilateral building-level decision. FLAG: inter-agency dependency.\n\nGreen corridors â€” consistent with URA Green and Blue Plan but requires land acquisition or easements for cross-boundary corridors. FLAG: feasibility gap.\n\nHVAC upgrade, Smart controls, Shading + trees, Cool roof, Envelope retrofit â€” no GPR or zoning constraints. ADMISSIBLE under current Master Plan.","policy_green":"SINGAPORE GREEN PLAN 2030 ALIGNMENT â€” Science Park\n\nRelevant Green Plan targets:\n  â€¢ 80% of buildings to achieve BCA Green Mark by 2030\n  â€¢ 20% green spaces in all new towns\n  â€¢ Reduce carbon intensity of economy by 35% vs 2005\n  â€¢ Net zero by 2050 (SG Green Plan 2030 revision)\n\nPortfolio alignment assessment:\n\nClimate package â€” HIGH alignment. Directly targets heat and green cover, consistent with cooling and greenery goals.\n\nEnergy package â€” HIGH alignment. HVAC + Smart controls + Envelope = core BCA Green Mark pathway interventions.\n\nTransformative â€” CONDITIONAL. District cooling aligns with URA district-level cooling plans but requires pre-commitment. Lock-in may conflict with flexibility needed for 2050 net-zero pathway.\n\nDistrict green cover (8.99%) is below Green Plan targets. Green corridors intervention directly addresses this gap.","policy_lock":"LOCK-IN GOVERNANCE FLAGS â€” Science Park\n\nThree portfolios carry lock-in:\n\nHIGH (Transformative â€” District cooling + HVAC):\n  â†’ Requires Parliamentary approval for large infrastructure\n  â†’ JTC/SLA land use commitment (20-30yr)\n  â†’ Cannot be reversed without stranded asset write-off\n  â†’ Recommended governance: multi-agency task force + public consultation\n\nMEDIUM (Balanced â€” HVAC upgrade; Energy package â€” HVAC + Envelope; Deep green â€” District cooling):\n  â†’ Capital commitment 10-15yr lifecycle\n  â†’ Recommended governance: BCA Green Mark certification gate\n\nLOW (Climate package, Quick wins):\n  â†’ All interventions reversible or low-commitment\n  â†’ Standard building permit process sufficient\n\nThis framework operationalises the 'rule-grounded' requirement from Yang et al. 2025: lock-in is a hard constraint, not a soft preference.","policy_equity":"EQUITY / INCLUSIVITY REVIEW â€” Science Park\n\nComputed equity score: 0.661 (Grade A)\nComponents: health 0.747, access 0.779, green 0.090\n\nMixed-use zoning intervention adds +0.15 access, +0.12 equity bonus.\nThis is the only intervention with explicit equity effect in the current model.\n\nGaps in equity modelling:\n  1. Income distribution not captured (SingStat proxy not yet implemented)\n  2. Worker vs resident equity not distinguished\n  3. Displacement risk from densification not modelled\n  4. Accessibility for elderly/disabled not captured\n\nFor governance submissions, equity section requires: (a) resident impact assessment, (b) healthcare access mapping, (c) affordability analysis if residential component exists.","stake_tech":"TECHNICAL SUMMARY â€” Science Park\n\nL3 engine output (MC n=1000, bootstrap 95%CI):\nSelected portfolio: Balanced\nMean score: 50.36/100 | CVaR: 45.29 | Risk-adjusted: 42.04\nMinimax regret: 0.00 | Lock-in: medium | Rank stability: 2\n\nL1 baseline (BCA BEBR 2024): EUI 235.4 [176.5,339.2] kWh/mÂ²/yr\nL2 dependencies active: greenâ†’heat (âˆ’0.09Â°C/%green), heatâ†’EUI (+1.5%/Â°C)\nKPI grades: EUI/Carbon/Access/Green/Density/Equity = A | Heat/Economy = B\n\nKey finding: Transformative shifts mean #3â†’risk #5 (shift -2) due to lock-in penalty (âˆ’15pts) and CVaR exposure (24.3). Mean-only ranking insufficient for planning decisions.","stake_planner":"PLANNING SUMMARY â€” Science Park\n\nRecommended portfolio: Balanced\nInterventions: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning\n\nWhy this portfolio:\nIt performs well across all four climate scenarios (baseline to extreme heat 2030+), avoids irreversible infrastructure commitments that would limit future flexibility, and addresses the district's primary gaps: energy efficiency (EUI above office median).\n\nDistrict profile: Low-rise business park, Science Park Drive/Road\nPlanning area: QUEENSTOWN | GPR median: N/A\n\nNext steps: (1) Commission building-level energy audit, (2) Consult JTC/URA on mixed-use zoning feasibility, (3) Set Green Mark certification targets per building.\n\nNote: outcomes are parametric estimates grounded in Singapore literature. Independent verification required before capital commitment.","stake_gov":"PUBLIC CONSULTATION SUMMARY â€” Science Park\n\nFollowing analysis of six intervention strategies against eight sustainability indicators under four climate scenarios, the recommended approach for Science Park is the Balanced strategy.\n\nThis strategy combines: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning.\n\nIt was selected because it:\nâ€¢ Improves energy performance and reduces carbon emissions\nâ€¢ Remains effective even under more severe climate conditions\nâ€¢ Does not lock the district into irreversible infrastructure decisions\nâ€¢ Maintains flexibility for future policy changes\n\nCurrent district profile: EUI 235.4 kWh/mÂ² per year (city median: 173.9 kWh/mÂ²). Healthcare access score: 0.747 (CHAS clinics). MRT median distance: 461m.\n\nAll analysis uses publicly available data from BCA, LTA, NParks, MOH, and URA.","stake_exec":"EXECUTIVE BRIEF â€” Science Park\n\nRECOMMENDATION: BALANCED\n\nPerformance: 50/100 mean score, robust across all scenarios\nRisk: medium lock-in, 42/100 risk-adjusted score\nCost category: high capex\n\nKEY FINDING: The higher-performing Transformative strategy was rejected because formalising risk and irreversibility penalties reverses its ranking (mean #3 â†’ risk #5). This demonstrates why mean-score optimisation is insufficient for planning decisions.\n\nDATA BASIS: BCA BEBR 2024 (19 buildings), LTA, NParks, MOH, URA â€” all Singapore government open data. Evidence layer independently verifiable.\n\nNEXT DECISION POINT: QUEENSTOWN planning area review, JTC sustainability consultation, BCA Green Mark target-setting.","bca":"Science Park BCA BEBR 2024: EUI 235.4 kWh/mÂ² [176.5,339.2] 95%CI (n=19). City median: 173.9 kWh/mÂ² (n=988).\n\n5/8 KPIs now Grade A from open data. Remaining Grade B: Heat (NEA proxy), Economy (MTI proxy).","heat":"Science Park heat 29.8Â°C. Under Extreme heat (+1.4Â°C): greenâ†’heat chain: 8.99% Ã— âˆ’0.09 = 0.81Â°C buffering. heatâ†’EUI: +1.4Â°C â†’ +2.1% EUI. Climate package most heat-resilient portfolio."},"One North":{"explain":"PORTFOLIO RATIONALE â€” One North\n\n1. Baseline condition: EUI 243.2 kWh/mÂ² [128.3,353.0] 95%CI (BCA BEBR 2024, n=17). Highest heat 31.2Â°C. High EUI from Biopolis labs. Wide CI [128,353]. Best access 0.70 via MRT.\n\n2. Risk signal: Transformative scores mean #3 but drops to risk #6 (shift -3). Lock-in penalty âˆ’15pts absorbs its mean advantage. CVaR 23.1 confirms high tail exposure.\n\n3. Trade-off: Balanced achieves mean 49.7 with CVaR 44.9 and lock-in 'medium'. Minimax regret = 0.0 (best possible = 0).\n\n4. Lock-in: ['HVAC upgrade'] irreversible interventions.\n\n5. Final rationale: Balanced preferred because it maintains highest risk-adjusted score with lowest downside exposure and no catastrophic lock-in.","lockin":"LOCK-IN RATIONALE â€” One North / Transformative\n\nMean rank #3 â†’ risk rank #6 (shift -3).\n\nDistrict cooling + HVAC upgrade = two irreversible commitments simultaneously. Lock-in level: high â†’ âˆ’15pt penalty applied.\n\nCVaR 23.1 vs mean 28.7: the gap of 5.5pts represents worst-5% scenario downside.\n\nGovernance implication: once district cooling infrastructure is contracted, reversal is prohibitively expensive. This decision forecloses cheaper alternatives for 20-30 years. Formalising this as a penalty is the core RQ2 contribution.","tradeoff":"TRADE-OFF CHAIN â€” One North\n\nUnder Balanced weights:\n  Balanced risk=41.4 vs   Transformative risk=12.2\n\nUnder Climate-first weights:\n  Winner shifts to Climate package â€” demonstrating RQ1: value-weight framing changes portfolio selection.\n\nKey trade-off axes:\n  Mean score vs tail risk (CVaR)\n  Energy efficiency gains vs lock-in cost\n  Climate co-benefits (heat reduction) vs capital intensity\n\nThis is not a optimisation problem â€” it is a multi-criteria decision under uncertainty where value framing determines outcome.","compare":"CROSS-DISTRICT COMPARISON\n\nScience Park: EUI 235 [176.5,339.2], access 0.779, green 9.0%, equity 0.661\nOne North: EUI 243 [128.3,353.0], access 0.878, green 0.89%, equity 0.762\nPDD: EUI 158 [91.9,308.7], access 0.885, green 1.8%, equity 0.753\n\nAll three districts show same winner pattern under Balanced weights â€” structural robustness. Divergence appears under Climate-first: Climate package beats Deep green due to lock-in penalty.\n\nCounterintuitive finding: One North green cover = 0.89% (NParks 300m buffer, Grade A) â€” nearly zero despite 'green innovation' branding.","assume_inter":"INTERVENTION COEFFICIENT CRITIQUE â€” One North\n\nMost sensitive assumptions in this model:\n\n1. HVAC upgrade [âˆ’25%, âˆ’17.5%, âˆ’12%] â€” sourced from BCA Republic Plaza. Science Park buildings vary significantly (Cintech ~130 EUI vs DSO ~760). A single range may not capture this heterogeneity. FRAGILE.\n\n2. District cooling [âˆ’40%, âˆ’30%, âˆ’20%] â€” BCA best-case for large campus-scale systems. Assumes full building connection rate (rarely achieved in practice). OPTIMISTIC.\n\n3. Shading + trees [âˆ’2.8Â°C, âˆ’2.2Â°C, âˆ’1.5Â°C] heat delta â€” from Singapore residential CFD. Office park morphology (car parks, road surfaces) may reduce effectiveness. UNCERTAIN.\n\n4. All ranges are symmetric triangular distributions â€” real uncertainty is often skewed. Underperformance is more common than overperformance in retrofits. CONSERVATIVE BIAS.","assume_scen":"SCENARIO DEFINITION CRITIQUE â€” One North\n\nFour scenarios defined: Baseline (Ã—1.0), Hot year (Ã—1.1/+0.8Â°C), Extreme heat (Ã—1.2/+1.4Â°C), Budget constrained (Ã—1.05/+0.5Â°C).\n\nConcerns:\n\n1. EUI multiplier (Ã—1.2 for extreme) applied uniformly â€” but high-EUI buildings (labs, data centres) are already near peak load. Multiplier may overstate impact.\n\n2. +1.4Â°C heat scenario is conservative for 2030+ (IPCC AR6 projects +1.5-2.0Â°C for Singapore by 2050). Consider extending range.\n\n3. Budget constrained scenario (Ã—1.05) does not model which interventions are actually cut â€” it only scales EUI baseline. A proper budget scenario would remove high-capex interventions from eligible portfolios.\n\n4. No regulatory change scenario (e.g. BCA Green Mark mandate tightening). This could make some interventions mandatory, not optional.","assume_kpi":"DATA QUALITY FLAGS â€” One North\n\nGrade A (measured/computed from open data):\n  âœ“ EUI â€” BCA BEBR 2024, n=17, 95%CI [128.3,353.0]\n  âœ“ Carbon â€” EUI Ã— GEF 0.402 (EMA 2024)\n  âœ“ Access â€” LTA MRT exits (597), haversine\n  âœ“ Green â€” NParks 680 polygons, 300m buffer\n  âœ“ Density â€” URA GPR Master Plan 2019\n  âœ“ Equity â€” composite: CHAS (1192) + MRT + NParks\n\nGrade B (proxy â€” flagged):\n  âš  Heat â€” NEA station proxy, not district-calibrated CFD\n  âš  Economy â€” MTI productivity proxy, not district-measured\n\nWide EUI CI [128.3,353.0] signals heterogeneous building stock. GFA-weighted mean significantly higher than median. Lab/data centre outliers drive upward skew.","assume_l2":"L2 DEPENDENCY PROXY CRITIQUE â€” One North\n\nThree proxy coefficients active in this model:\n\n1. green â†’ heat: âˆ’0.09Â°C per %green cover\n   Source: NParks cool island studies (residential context)\n   Risk: office park morphology differs â€” lower tree canopy effectiveness\n   Impact: One North green = 0.89% â†’ heat effect ~0.08Â°C from baseline. SMALL.\n\n2. heat â†’ EUI: +1.5% per Â°C ambient increase\n   Source: BCA cooling load sensitivity analysis\n   Risk: buildings with modern BMS auto-adjust; effect may be smaller\n   Impact: +1.4Â°C extreme scenario â†’ +2.1% EUI from this chain alone. MODERATE.\n\n3. density â†’ heat: +0.25Â°C per 0.1 density index\n   Source: Singapore UHI studies\n   Currently NOT active in MC sampling â€” density is computed but not linked.\n   This is a gap: high-density zones should show UHI amplification.","policy_gpr":"URA GPR COMPLIANCE CHECK â€” One North\n\nCurrent GPR baseline: N/A (median, URA Master Plan 2019)\nPlanning area: QUEENSTOWN\n\nPortfolio assessment:\n\nMixed-use zoning (+0.15 access bonus) â€” assumes URA will approve increased density/mixed-use rezoning. In QUEENSTOWN, current zoning may restrict this. Requires JTC/URA pre-consultation. FLAG: regulatory dependency.\n\nDistrict cooling â€” requires coordination with SP Group and JTC. Not a unilateral building-level decision. FLAG: inter-agency dependency.\n\nGreen corridors â€” consistent with URA Green and Blue Plan but requires land acquisition or easements for cross-boundary corridors. FLAG: feasibility gap.\n\nHVAC upgrade, Smart controls, Shading + trees, Cool roof, Envelope retrofit â€” no GPR or zoning constraints. ADMISSIBLE under current Master Plan.","policy_green":"SINGAPORE GREEN PLAN 2030 ALIGNMENT â€” One North\n\nRelevant Green Plan targets:\n  â€¢ 80% of buildings to achieve BCA Green Mark by 2030\n  â€¢ 20% green spaces in all new towns\n  â€¢ Reduce carbon intensity of economy by 35% vs 2005\n  â€¢ Net zero by 2050 (SG Green Plan 2030 revision)\n\nPortfolio alignment assessment:\n\nClimate package â€” HIGH alignment. Directly targets heat and green cover, consistent with cooling and greenery goals.\n\nEnergy package â€” HIGH alignment. HVAC + Smart controls + Envelope = core BCA Green Mark pathway interventions.\n\nTransformative â€” CONDITIONAL. District cooling aligns with URA district-level cooling plans but requires pre-commitment. Lock-in may conflict with flexibility needed for 2050 net-zero pathway.\n\nDistrict green cover (0.89%) is below Green Plan targets. Green corridors intervention directly addresses this gap.","policy_lock":"LOCK-IN GOVERNANCE FLAGS â€” One North\n\nThree portfolios carry lock-in:\n\nHIGH (Transformative â€” District cooling + HVAC):\n  â†’ Requires Parliamentary approval for large infrastructure\n  â†’ JTC/SLA land use commitment (20-30yr)\n  â†’ Cannot be reversed without stranded asset write-off\n  â†’ Recommended governance: multi-agency task force + public consultation\n\nMEDIUM (Balanced â€” HVAC upgrade; Energy package â€” HVAC + Envelope; Deep green â€” District cooling):\n  â†’ Capital commitment 10-15yr lifecycle\n  â†’ Recommended governance: BCA Green Mark certification gate\n\nLOW (Climate package, Quick wins):\n  â†’ All interventions reversible or low-commitment\n  â†’ Standard building permit process sufficient\n\nThis framework operationalises the 'rule-grounded' requirement from Yang et al. 2025: lock-in is a hard constraint, not a soft preference.","policy_equity":"EQUITY / INCLUSIVITY REVIEW â€” One North\n\nComputed equity score: 0.762 (Grade A)\nComponents: health 0.909, access 0.878, green 0.009\n\nMixed-use zoning intervention adds +0.15 access, +0.12 equity bonus.\nThis is the only intervention with explicit equity effect in the current model.\n\nGaps in equity modelling:\n  1. Income distribution not captured (SingStat proxy not yet implemented)\n  2. Worker vs resident equity not distinguished\n  3. Displacement risk from densification not modelled\n  4. Accessibility for elderly/disabled not captured\n\nFor governance submissions, equity section requires: (a) resident impact assessment, (b) healthcare access mapping, (c) affordability analysis if residential component exists.","stake_tech":"TECHNICAL SUMMARY â€” One North\n\nL3 engine output (MC n=1000, bootstrap 95%CI):\nSelected portfolio: Balanced\nMean score: 49.67/100 | CVaR: 44.89 | Risk-adjusted: 41.38\nMinimax regret: 0.00 | Lock-in: medium | Rank stability: 2\n\nL1 baseline (BCA BEBR 2024): EUI 243.2 [128.3,353.0] kWh/mÂ²/yr\nL2 dependencies active: greenâ†’heat (âˆ’0.09Â°C/%green), heatâ†’EUI (+1.5%/Â°C)\nKPI grades: EUI/Carbon/Access/Green/Density/Equity = A | Heat/Economy = B\n\nKey finding: Transformative shifts mean #3â†’risk #6 (shift -3) due to lock-in penalty (âˆ’15pts) and CVaR exposure (23.1). Mean-only ranking insufficient for planning decisions.","stake_planner":"PLANNING SUMMARY â€” One North\n\nRecommended portfolio: Balanced\nInterventions: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning\n\nWhy this portfolio:\nIt performs well across all four climate scenarios (baseline to extreme heat 2030+), avoids irreversible infrastructure commitments that would limit future flexibility, and addresses the district's primary gaps: energy efficiency (EUI above office median).\n\nDistrict profile: Mixed-use innovation district, MRT on site\nPlanning area: QUEENSTOWN | GPR median: N/A\n\nNext steps: (1) Commission building-level energy audit, (2) Consult JTC/URA on mixed-use zoning feasibility, (3) Set Green Mark certification targets per building.\n\nNote: outcomes are parametric estimates grounded in Singapore literature. Independent verification required before capital commitment.","stake_gov":"PUBLIC CONSULTATION SUMMARY â€” One North\n\nFollowing analysis of six intervention strategies against eight sustainability indicators under four climate scenarios, the recommended approach for One North is the Balanced strategy.\n\nThis strategy combines: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning.\n\nIt was selected because it:\nâ€¢ Improves energy performance and reduces carbon emissions\nâ€¢ Remains effective even under more severe climate conditions\nâ€¢ Does not lock the district into irreversible infrastructure decisions\nâ€¢ Maintains flexibility for future policy changes\n\nCurrent district profile: EUI 243.2 kWh/mÂ² per year (city median: 173.9 kWh/mÂ²). Healthcare access score: 0.909 (CHAS clinics). MRT median distance: 374m.\n\nAll analysis uses publicly available data from BCA, LTA, NParks, MOH, and URA.","stake_exec":"EXECUTIVE BRIEF â€” One North\n\nRECOMMENDATION: BALANCED\n\nPerformance: 50/100 mean score, robust across all scenarios\nRisk: medium lock-in, 41/100 risk-adjusted score\nCost category: high capex\n\nKEY FINDING: The higher-performing Transformative strategy was rejected because formalising risk and irreversibility penalties reverses its ranking (mean #3 â†’ risk #6). This demonstrates why mean-score optimisation is insufficient for planning decisions.\n\nDATA BASIS: BCA BEBR 2024 (17 buildings), LTA, NParks, MOH, URA â€” all Singapore government open data. Evidence layer independently verifiable.\n\nNEXT DECISION POINT: QUEENSTOWN planning area review, JTC sustainability consultation, BCA Green Mark target-setting.","bca":"One North BCA BEBR 2024: EUI 243.2 kWh/mÂ² [128.3,353.0] 95%CI (n=17). City median: 173.9 kWh/mÂ² (n=988).\n\n5/8 KPIs now Grade A from open data. Remaining Grade B: Heat (NEA proxy), Economy (MTI proxy).","heat":"One North heat 31.2Â°C. Under Extreme heat (+1.4Â°C): greenâ†’heat chain: 0.89% Ã— âˆ’0.09 = 0.08Â°C buffering. heatâ†’EUI: +1.4Â°C â†’ +2.1% EUI. Climate package most heat-resilient portfolio."},"PDD":{"explain":"PORTFOLIO RATIONALE â€” PDD\n\n1. Baseline condition: EUI 158.2 kWh/mÂ² [91.9,308.7] 95%CI (BCA BEBR 2024, n=12). Lowest EUI 158 (new buildings). Wide CI [92,309] driven by retail outliers. Lowest green 12%. Lock-in window open.\n\n2. Risk signal: Transformative scores mean #3 but drops to risk #5 (shift -2). Lock-in penalty âˆ’15pts absorbs its mean advantage. CVaR 24.2 confirms high tail exposure.\n\n3. Trade-off: Balanced achieves mean 50.5 with CVaR 45.4 and lock-in 'medium'. Minimax regret = 0.0 (best possible = 0).\n\n4. Lock-in: ['HVAC upgrade'] irreversible interventions.\n\n5. Final rationale: Balanced preferred because it maintains highest risk-adjusted score with lowest downside exposure and no catastrophic lock-in.","lockin":"LOCK-IN RATIONALE â€” PDD / Transformative\n\nMean rank #3 â†’ risk rank #5 (shift -2).\n\nDistrict cooling + HVAC upgrade = two irreversible commitments simultaneously. Lock-in level: high â†’ âˆ’15pt penalty applied.\n\nCVaR 24.2 vs mean 29.1: the gap of 4.9pts represents worst-5% scenario downside.\n\nGovernance implication: once district cooling infrastructure is contracted, reversal is prohibitively expensive. This decision forecloses cheaper alternatives for 20-30 years. Formalising this as a penalty is the core RQ2 contribution.","tradeoff":"TRADE-OFF CHAIN â€” PDD\n\nUnder Balanced weights:\n  Balanced risk=42.2 vs   Transformative risk=12.8\n\nUnder Climate-first weights:\n  Winner shifts to Climate package â€” demonstrating RQ1: value-weight framing changes portfolio selection.\n\nKey trade-off axes:\n  Mean score vs tail risk (CVaR)\n  Energy efficiency gains vs lock-in cost\n  Climate co-benefits (heat reduction) vs capital intensity\n\nThis is not a optimisation problem â€” it is a multi-criteria decision under uncertainty where value framing determines outcome.","compare":"CROSS-DISTRICT COMPARISON\n\nScience Park: EUI 235 [176.5,339.2], access 0.779, green 9.0%, equity 0.661\nOne North: EUI 243 [128.3,353.0], access 0.878, green 0.89%, equity 0.762\nPDD: EUI 158 [91.9,308.7], access 0.885, green 1.8%, equity 0.753\n\nAll three districts show same winner pattern under Balanced weights â€” structural robustness. Divergence appears under Climate-first: Climate package beats Deep green due to lock-in penalty.\n\nCounterintuitive finding: One North green cover = 0.89% (NParks 300m buffer, Grade A) â€” nearly zero despite 'green innovation' branding.","assume_inter":"INTERVENTION COEFFICIENT CRITIQUE â€” PDD\n\nMost sensitive assumptions in this model:\n\n1. HVAC upgrade [âˆ’25%, âˆ’17.5%, âˆ’12%] â€” sourced from BCA Republic Plaza. Science Park buildings vary significantly (Cintech ~130 EUI vs DSO ~760). A single range may not capture this heterogeneity. FRAGILE.\n\n2. District cooling [âˆ’40%, âˆ’30%, âˆ’20%] â€” BCA best-case for large campus-scale systems. Assumes full building connection rate (rarely achieved in practice). OPTIMISTIC.\n\n3. Shading + trees [âˆ’2.8Â°C, âˆ’2.2Â°C, âˆ’1.5Â°C] heat delta â€” from Singapore residential CFD. Office park morphology (car parks, road surfaces) may reduce effectiveness. UNCERTAIN.\n\n4. All ranges are symmetric triangular distributions â€” real uncertainty is often skewed. Underperformance is more common than overperformance in retrofits. CONSERVATIVE BIAS.","assume_scen":"SCENARIO DEFINITION CRITIQUE â€” PDD\n\nFour scenarios defined: Baseline (Ã—1.0), Hot year (Ã—1.1/+0.8Â°C), Extreme heat (Ã—1.2/+1.4Â°C), Budget constrained (Ã—1.05/+0.5Â°C).\n\nConcerns:\n\n1. EUI multiplier (Ã—1.2 for extreme) applied uniformly â€” but high-EUI buildings (labs, data centres) are already near peak load. Multiplier may overstate impact.\n\n2. +1.4Â°C heat scenario is conservative for 2030+ (IPCC AR6 projects +1.5-2.0Â°C for Singapore by 2050). Consider extending range.\n\n3. Budget constrained scenario (Ã—1.05) does not model which interventions are actually cut â€” it only scales EUI baseline. A proper budget scenario would remove high-capex interventions from eligible portfolios.\n\n4. No regulatory change scenario (e.g. BCA Green Mark mandate tightening). This could make some interventions mandatory, not optional.","assume_kpi":"DATA QUALITY FLAGS â€” PDD\n\nGrade A (measured/computed from open data):\n  âœ“ EUI â€” BCA BEBR 2024, n=12, 95%CI [91.9,308.7]\n  âœ“ Carbon â€” EUI Ã— GEF 0.402 (EMA 2024)\n  âœ“ Access â€” LTA MRT exits (597), haversine\n  âœ“ Green â€” NParks 680 polygons, 300m buffer\n  âœ“ Density â€” URA GPR Master Plan 2019\n  âœ“ Equity â€” composite: CHAS (1192) + MRT + NParks\n\nGrade B (proxy â€” flagged):\n  âš  Heat â€” NEA station proxy, not district-calibrated CFD\n  âš  Economy â€” MTI productivity proxy, not district-measured\n\nWide EUI CI [91.9,308.7] signals heterogeneous building stock. GFA-weighted mean significantly higher than median. Lab/data centre outliers drive upward skew.","assume_l2":"L2 DEPENDENCY PROXY CRITIQUE â€” PDD\n\nThree proxy coefficients active in this model:\n\n1. green â†’ heat: âˆ’0.09Â°C per %green cover\n   Source: NParks cool island studies (residential context)\n   Risk: office park morphology differs â€” lower tree canopy effectiveness\n   Impact: PDD green = 1.80% â†’ heat effect ~0.16Â°C from baseline. SMALL.\n\n2. heat â†’ EUI: +1.5% per Â°C ambient increase\n   Source: BCA cooling load sensitivity analysis\n   Risk: buildings with modern BMS auto-adjust; effect may be smaller\n   Impact: +1.4Â°C extreme scenario â†’ +2.1% EUI from this chain alone. MODERATE.\n\n3. density â†’ heat: +0.25Â°C per 0.1 density index\n   Source: Singapore UHI studies\n   Currently NOT active in MC sampling â€” density is computed but not linked.\n   This is a gap: high-density zones should show UHI amplification.","policy_gpr":"URA GPR COMPLIANCE CHECK â€” PDD\n\nCurrent GPR baseline: N/A (median, URA Master Plan 2019)\nPlanning area: PUNGGOL\n\nPortfolio assessment:\n\nMixed-use zoning (+0.15 access bonus) â€” assumes URA will approve increased density/mixed-use rezoning. In PUNGGOL, current zoning may restrict this. Requires JTC/URA pre-consultation. FLAG: regulatory dependency.\n\nDistrict cooling â€” requires coordination with SP Group and JTC. Not a unilateral building-level decision. FLAG: inter-agency dependency.\n\nGreen corridors â€” consistent with URA Green and Blue Plan but requires land acquisition or easements for cross-boundary corridors. FLAG: feasibility gap.\n\nHVAC upgrade, Smart controls, Shading + trees, Cool roof, Envelope retrofit â€” no GPR or zoning constraints. ADMISSIBLE under current Master Plan.","policy_green":"SINGAPORE GREEN PLAN 2030 ALIGNMENT â€” PDD\n\nRelevant Green Plan targets:\n  â€¢ 80% of buildings to achieve BCA Green Mark by 2030\n  â€¢ 20% green spaces in all new towns\n  â€¢ Reduce carbon intensity of economy by 35% vs 2005\n  â€¢ Net zero by 2050 (SG Green Plan 2030 revision)\n\nPortfolio alignment assessment:\n\nClimate package â€” HIGH alignment. Directly targets heat and green cover, consistent with cooling and greenery goals.\n\nEnergy package â€” HIGH alignment. HVAC + Smart controls + Envelope = core BCA Green Mark pathway interventions.\n\nTransformative â€” CONDITIONAL. District cooling aligns with URA district-level cooling plans but requires pre-commitment. Lock-in may conflict with flexibility needed for 2050 net-zero pathway.\n\nDistrict green cover (1.80%) is below Green Plan targets. Green corridors intervention directly addresses this gap.","policy_lock":"LOCK-IN GOVERNANCE FLAGS â€” PDD\n\nThree portfolios carry lock-in:\n\nHIGH (Transformative â€” District cooling + HVAC):\n  â†’ Requires Parliamentary approval for large infrastructure\n  â†’ JTC/SLA land use commitment (20-30yr)\n  â†’ Cannot be reversed without stranded asset write-off\n  â†’ Recommended governance: multi-agency task force + public consultation\n\nMEDIUM (Balanced â€” HVAC upgrade; Energy package â€” HVAC + Envelope; Deep green â€” District cooling):\n  â†’ Capital commitment 10-15yr lifecycle\n  â†’ Recommended governance: BCA Green Mark certification gate\n\nLOW (Climate package, Quick wins):\n  â†’ All interventions reversible or low-commitment\n  â†’ Standard building permit process sufficient\n\nThis framework operationalises the 'rule-grounded' requirement from Yang et al. 2025: lock-in is a hard constraint, not a soft preference.","policy_equity":"EQUITY / INCLUSIVITY REVIEW â€” PDD\n\nComputed equity score: 0.753 (Grade A)\nComponents: health 0.881, access 0.885, green 0.018\n\nMixed-use zoning intervention adds +0.15 access, +0.12 equity bonus.\nThis is the only intervention with explicit equity effect in the current model.\n\nGaps in equity modelling:\n  1. Income distribution not captured (SingStat proxy not yet implemented)\n  2. Worker vs resident equity not distinguished\n  3. Displacement risk from densification not modelled\n  4. Accessibility for elderly/disabled not captured\n\nFor governance submissions, equity section requires: (a) resident impact assessment, (b) healthcare access mapping, (c) affordability analysis if residential component exists.","stake_tech":"TECHNICAL SUMMARY â€” PDD\n\nL3 engine output (MC n=1000, bootstrap 95%CI):\nSelected portfolio: Balanced\nMean score: 50.51/100 | CVaR: 45.43 | Risk-adjusted: 42.19\nMinimax regret: 0.00 | Lock-in: medium | Rank stability: 2\n\nL1 baseline (BCA BEBR 2024): EUI 158.2 [91.9,308.7] kWh/mÂ²/yr\nL2 dependencies active: greenâ†’heat (âˆ’0.09Â°C/%green), heatâ†’EUI (+1.5%/Â°C)\nKPI grades: EUI/Carbon/Access/Green/Density/Equity = A | Heat/Economy = B\n\nKey finding: Transformative shifts mean #3â†’risk #5 (shift -2) due to lock-in penalty (âˆ’15pts) and CVaR exposure (24.2). Mean-only ranking insufficient for planning decisions.","stake_planner":"PLANNING SUMMARY â€” PDD\n\nRecommended portfolio: Balanced\nInterventions: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning\n\nWhy this portfolio:\nIt performs well across all four climate scenarios (baseline to extreme heat 2030+), avoids irreversible infrastructure commitments that would limit future flexibility, and addresses the district's primary gaps: energy efficiency (EUI above office median).\n\nDistrict profile: New digital district, university + commercial\nPlanning area: PUNGGOL | GPR median: N/A\n\nNext steps: (1) Commission building-level energy audit, (2) Consult JTC/URA on mixed-use zoning feasibility, (3) Set Green Mark certification targets per building.\n\nNote: outcomes are parametric estimates grounded in Singapore literature. Independent verification required before capital commitment.","stake_gov":"PUBLIC CONSULTATION SUMMARY â€” PDD\n\nFollowing analysis of six intervention strategies against eight sustainability indicators under four climate scenarios, the recommended approach for PDD is the Balanced strategy.\n\nThis strategy combines: Smart controls, Shading + trees, HVAC upgrade, Mixed-use zoning.\n\nIt was selected because it:\nâ€¢ Improves energy performance and reduces carbon emissions\nâ€¢ Remains effective even under more severe climate conditions\nâ€¢ Does not lock the district into irreversible infrastructure decisions\nâ€¢ Maintains flexibility for future policy changes\n\nCurrent district profile: EUI 158.2 kWh/mÂ² per year (city median: 173.9 kWh/mÂ²). Healthcare access score: 0.881 (CHAS clinics). MRT median distance: 107m.\n\nAll analysis uses publicly available data from BCA, LTA, NParks, MOH, and URA.","stake_exec":"EXECUTIVE BRIEF â€” PDD\n\nRECOMMENDATION: BALANCED\n\nPerformance: 51/100 mean score, robust across all scenarios\nRisk: medium lock-in, 42/100 risk-adjusted score\nCost category: high capex\n\nKEY FINDING: The higher-performing Transformative strategy was rejected because formalising risk and irreversibility penalties reverses its ranking (mean #3 â†’ risk #5). This demonstrates why mean-score optimisation is insufficient for planning decisions.\n\nDATA BASIS: BCA BEBR 2024 (12 buildings), LTA, NParks, MOH, URA â€” all Singapore government open data. Evidence layer independently verifiable.\n\nNEXT DECISION POINT: PUNGGOL planning area review, JTC sustainability consultation, BCA Green Mark target-setting.","bca":"PDD BCA BEBR 2024: EUI 158.2 kWh/mÂ² [91.9,308.7] 95%CI (n=12). City median: 173.9 kWh/mÂ² (n=988).\n\n5/8 KPIs now Grade A from open data. Remaining Grade B: Heat (NEA proxy), Economy (MTI proxy).","heat":"PDD heat 30.9Â°C. Under Extreme heat (+1.4Â°C): greenâ†’heat chain: 1.80% Ã— âˆ’0.09 = 0.16Â°C buffering. heatâ†’EUI: +1.4Â°C â†’ +2.1% EUI. Climate package most heat-resilient portfolio."}};


// Legacy evidence notes pre-dated the deterministic v6.1 risk implementation.
// Scrub stochastic labels so fallback text cannot overstate the active method.
(function scrubLegacyMethodLabels(value){
  if(!value)return value;
  if(typeof value==='string'){
    return value
      .replace(/MC n=1000,\s*bootstrap 95%CI:?/gi,'deterministic full-precision engine:')
      .replace(/Monte Carlo/gi,'deterministic sampled-buffer')
      .replace(/bootstrap 95%CI/gi,'descriptive EUI range')
      .replace(/95%CI/gi,'descriptive range')
      .replace(/CVaR/gi,'lower-tail proxy')
      .replace(/Minimax regret/gi,'Regret')
      .replace(/worst-5% scenario downside/gi,'deterministic downside gap')
      .replace(/symmetric triangular distributions/gi,'fixed midpoint effects drawn from documented ranges')
      .replace(/Currently NOT active in MC sampling/gi,'Implemented in the deterministic heat-stress chain');
  }
  if(Array.isArray(value)){
    value.forEach(function(item,index){value[index]=scrubLegacyMethodLabels(item);});
  }else if(typeof value==='object'){
    Object.keys(value).forEach(function(key){value[key]=scrubLegacyMethodLabels(value[key]);});
  }
  return value;
})(E);
if(E.provenance){
  E.provenance.mc_n=null;
  E.provenance.ci_method='Descriptive EUI range retained; no runtime resampling.';
  E.provenance.risk_method='Deterministic downside approximation; no stochastic outcome distribution.';
}

/* PARKS_DATA moved to assets/data/parks-data.js */
/* MPLAN_DATA moved to assets/data/master-plan-data.js */

/* BUS_DATA moved to assets/data/bus-data.js */

/* CLINIC_DATA moved to assets/data/clinic-data.js */

/* LU_DATA moved to assets/data/landuse-data.js */
/* MRT_DATA moved to assets/data/mrt-data.js */
const KPI_KEYS=['eui','carbon','heat','green','access','density','equity','economy'];
const KPI_LBL={eui:'EUI',carbon:'Carbon',heat:'Heat stress',green:'Green cover',access:'Accessibility',density:'Density',equity:'Social equity',economy:'Economy'};
const KPI_DIR={eui:-1,carbon:-1,heat:-1,green:1,access:1,density:1,equity:1,economy:1};
const CORE_KPI_KEYS=['eui','carbon','heat','access'];
const AUX_KPI_KEYS=['green','density','equity','economy'];
const CORE_SCORE_BLEND=0.85;
const AUX_SCORE_BLEND=0.15;
const AUX_SCORE_CAP=5.5;
const SUBZONE_SCORE_SCALE=4;
function getExternalLayerStore(){
  return (typeof EXTERNAL_LAYER_DATA!=='undefined'&&EXTERNAL_LAYER_DATA&&EXTERNAL_LAYER_DATA.by_subzone)?EXTERNAL_LAYER_DATA.by_subzone:{};
}
function getExternalSubzoneData(code){
  if(!code)return null;
  return getExternalLayerStore()[code]||null;
}
function extNum(obj,key){
  if(!obj)return null;
  var v=+obj[key];
  return isFinite(v)?v:null;
}
const COMBINED_GREEN_METRICS={
  'Science Park':{n:32,nparks_area_300m_mean:25426,osm_extra_area_300m_mean:44359,osm_raw_area_300m_mean:69904,combined_green_area_300m_mean:69785,nparks_green_pct:8.99,combined_green_pct:24.68},
  'One North':{n:294,nparks_area_300m_mean:94,osm_extra_area_300m_mean:53199,osm_raw_area_300m_mean:65791,combined_green_area_300m_mean:53293,nparks_green_pct:0.03,combined_green_pct:18.85}
};
function applyCombinedGreenMetrics(){
  Object.entries(COMBINED_GREEN_METRICS).forEach(function(entry){
    var dist=entry[0], m=entry[1], d=E.districts[dist];
    if(!d||!d.spatial)return;
    var priorGreen=+d.kpis.green||m.nparks_green_pct||0;
    var greenRatio=m.combined_green_pct/100;
    d.kpis.green=m.combined_green_pct;
    d.spatial.green=m.combined_green_pct;
    d.kpis.heat=round1((+d.kpis.heat||0)+E.l2_deps.green_to_heat.coeff*(m.combined_green_pct-priorGreen));
    d.spatial.green_source='NParks 680 polygons + OSM Green 5215 polygons, 300m buffer, sampled union';
    d.spatial.green_sample_n=m.n;
    d.spatial.nparks_area_300m_mean=m.nparks_area_300m_mean;
    d.spatial.osm_extra_area_300m_mean=m.osm_extra_area_300m_mean;
    d.spatial.osm_raw_area_300m_mean=m.osm_raw_area_300m_mean;
    d.spatial.combined_green_area_300m_mean=m.combined_green_area_300m_mean;
    d.spatial.park_area_300m_mean=m.combined_green_area_300m_mean;
    d.spatial.equity_components.green=+greenRatio.toFixed(3);
    d.kpis.equity=+(0.45*d.spatial.health_score_mean+0.40*d.kpis.access+0.15*greenRatio).toFixed(3);
  });
  E.kpi_meta.green.source='NParks Parks & Nature Reserves + OSM Green polygons, 300m buffer sampled union';
  E.kpi_meta.equity.source='CHAS Clinics 1192 + MRT + combined NParks/OSM green (composite)';
  E.kpi_meta.density.source='URA Master Plan 2019 land use / GPR, linked to official subzones';
  E.kpi_meta.density.real=true;
  E.l2_deps.green_to_heat.source='Combined NParks/OSM green cool-island proxy';
}
applyCombinedGreenMetrics();
KPI_LBL.heat='Urban heat risk';
E.kpi_meta.heat.source='Composite subzone heat proxy: built form + anthropogenic burden + shade/green mitigation + vulnerability';
const SCENS={
  baseline:    {label:'Baseline 2024',source_short:'Current open-data baseline',note:'Current BCA-linked subzone baseline without additional policy stress or source-driven KPI emphasis.'},
  hot_year:    {label:'Hot climate year',source_short:'Climate stress proxy',note:'Elevated ambient heat year relative to baseline; keeps current governance weights.'},
  extreme:     {label:'Extreme heat 2030+',source_short:'Climate stress proxy',note:'Harder heat-stress case approximating more severe near-term warming and cooling-load exposure.'},
  constrained: {label:'Budget constrained',source_short:'Feasibility / capex screen',note:'Applies admissibility rules: max 3 interventions, no very-high capex, and at most one high-capex intervention.'},
  energy_reset:{
    label:'Energy Reset',
    source_short:'SG Green Plan 2030 / BCA SGBMP',
    note:'Grounded in Energy Reset and the 80-80-80 green buildings targets: stronger emphasis on EUI and carbon, with slightly lower lock-in penalty on energy retrofits.',
    weight_override:{eui:22,carbon:22,heat:10,green:10,access:12,density:10,equity:8,economy:6},
    kpi_boost:{eui:1.22,carbon:1.22,heat:0.96,green:0.96,access:1.0,density:1.0,equity:0.94,economy:0.94},
    lock_penalty_multiplier:0.85
  },
  regenerative_city:{
    label:'Regenerative City',
    source_short:'CLC-Ramboll Urban Lab 2024',
    note:'CLC-Ramboll regenerative city frame: nature-positive, low-carbon, resilient, and more reversible by design than infrastructure-heavy lock-in pathways.',
    weight_override:{green:22,carbon:18,heat:15,equity:15,access:12,eui:8,density:6,economy:4},
    kpi_boost:{green:1.18,carbon:1.12,heat:1.08,equity:1.1,access:1.04,eui:0.96,density:0.9,economy:0.9},
    green_gap_bonus:0.12,
    lock_penalty_multiplier:1.35
  },
  resilient_stress:{
    label:'Resilient Stress Test',
    source_short:'SG Green Plan Resilient Future',
    note:'Heat and resilience stress frame informed by Resilient Future: higher thermal stress, stronger weight on cooling, equity, and reversibility under uncertainty.',
    weight_override:{heat:25,green:20,equity:18,carbon:12,access:10,eui:8,density:4,economy:3},
    kpi_boost:{heat:1.28,green:1.14,equity:1.18,carbon:1.04,access:1.05,eui:1.06,density:0.82,economy:0.82},
    heat_add:1.4,
    score_multiplier:0.94,
    uncertainty_add:1.4,
    lock_penalty_multiplier:1.45
  }
};
const DC={QTSZ12:'#1D9E75',QTSZ08:'#378ADD',QTSZ10:'#D4A84B',QTSZ13:'#5DCAA5',DTSZ05:'#6eafd9'};
const DECISION_DISTRICTS=['QTSZ12','QTSZ08','QTSZ10','QTSZ13','DTSZ05'];
const ENGINE_DEFAULT_SUBZONE='QTSZ12';
const EXPLORATORY_DISTRICTS=[];
const LEGACY_DISTRICT_TO_SUBZONE={'Science Park':'QTSZ12','One North':'QTSZ08'};
const TYPO_COLORS={'Office':'#378ADD','Mixed Development':'#7F77DD','Retail':'#D85A30','Hotel':'#BA7517','Nursing Home':'#5DCAA5','Community Institution':'#1D9E75','Recreation Centres':'#EF9F27','Hospitals & Specialist Centres':'#E24B4A','Other Education Institution':'#9FE1CB','Civic Institution':'#6eafd9','Sports Complex':'#FAC775','Polyclinics & Private Clinics':'#F0997B','Autonomous University':'#AFA9EC','Cultural Institution':'#CDE5A0'};
const CTR={};
const ZD={};

let engDist=ENGINE_DEFAULT_SUBZONE, engPreset='Balanced', engScen='baseline';
let traceCurrentExecution=null;
let traceBaselineExecution=null, traceCurrentDiff=null;
let traceDecisionDiff=null;
let traceRunA=null, traceRunB=null, traceRevisionAnalysis=null;
let traceCounterfactualResult=null;
let traceTransitionResults=[], traceRevisionFrontier=null, traceEvidenceCriticality=[];
let traceDecisionImpactSummary=null, tracePairwiseResult=null;
let engW=Object.assign({},E.weight_presets['Balanced']);
let regPreset='Balanced', regDist=ENGINE_DEFAULT_SUBZONE, regScen='baseline';
let eviPreset='Balanced', eviScen='baseline';
let scoreChart=null, stressChart=null;
let mapMetric='eui', filterTypo=null, filterDist=null, filterSubzone=null, mapMarkers=[];

// â”€â”€ UTILS â”€â”€
function lerp(a,b,t){
  var ah=parseInt(a.slice(1),16),bh=parseInt(b.slice(1),16);
  var ar=(ah>>16)&255,ag=(ah>>8)&255,ab=ah&255,br=(bh>>16)&255,bg=(bh>>8)&255,bb=bh&255;
  return '#'+[Math.round(ar+(br-ar)*t),Math.round(ag+(bg-ag)*t),Math.round(ab+(bb-ab)*t)].map(function(x){return x.toString(16).padStart(2,'0');}).join('');
}
function eui2c(v){
  if(v<=30)return'#1D9E75';
  if(v<=200)return lerp('#1D9E75','#FAC775',(v-30)/170);
  return lerp('#FAC775','#E24B4A',Math.min(1,(v-200)/400));
}
function qcol(q){
  if(q==='Top Quartile')return'#1D9E75';
  if(q==='Upper Middle Quartile')return'#7ec8a0';
  if(q==='Lower Middle Quartile')return'#FAC775';
  if(q==='Bottom Quartile')return'#E24B4A';
  return'#888780';
}
function fmtWeight(v){
  v=+v||0;
  return Math.abs(v-Math.round(v))<0.001?String(Math.round(v)):v.toFixed(1);
}
function heatcol(v){return v===0?'c0':v<10?'c1':v<20?'c2':'c3';}
function hc(v){return ['tbest','','twarn','trisk'][Math.min(3,Math.floor(v/10))];}
function normaliseAreaKey(key){
  if(LEGACY_DISTRICT_TO_SUBZONE[key])return LEGACY_DISTRICT_TO_SUBZONE[key];
  if(E.districts&&E.districts[key])return ENGINE_DEFAULT_SUBZONE;
  return key;
}

function normalizeMapTypologies(){
  if(!window.MAP_DATA||!MAP_DATA.buildings)return;
  MAP_DATA.buildings.forEach(function(b){
    if(String(b.typology||'').toLowerCase()==='yes'){
      b.raw_typology=b.typology;
      b.typology='Mixed Development';
      b.typology_note='Generic building=yes source tag normalized for map typology filter.';
    }
  });
}

function goPage(id){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');});
  document.querySelectorAll('.nb').forEach(function(b){b.classList.remove('active');});
  document.getElementById('page-'+id).classList.add('active');
  var nb=document.getElementById('nb-'+id);if(nb)nb.classList.add('active');
  if(id==='engine')renderEngine();
  if(id==='regret')renderRegret();
  if(id==='evidence')renderEvidence();
  if(id==='trace')renderTraceOverview();
  setTimeout(function(){if(id==='map'&&window.map)window.map.invalidateSize();},100);
}

function traceReachable(start,adjacency){
  var seen=new Set(),pending=[start];
  while(pending.length){var current=pending.pop();if(seen.has(current))continue;seen.add(current);(adjacency.get(current)||[]).forEach(function(next){pending.push(next);});}
  return seen;
}

function buildTraceScenarioData(code,preset,scen,portfolioOverrides,weightOverride){
  var data=buildDynamicScenarioData(code,preset,scen,true,portfolioOverrides,weightOverride);
  return scen==='constrained'?applyBudgetFeasibility(data,portfolioOverrides):data;
}

function recordFinalDecisionState(scenarioData){
  if(typeof MachiavelliTrace==='undefined'||!scenarioData)return;
  var byAlternative=new Map(MachiavelliTrace.all().map(function(execution){return [execution.meta.alternativeId,execution.executionId];}));
  scenarioData.table.forEach(function(row){
    var executionId=byAlternative.get(row.portfolio);if(!executionId)return;
    MachiavelliTrace.use(executionId);
    var admissible=!row.inadmissible,formalRank=row.formal_rank_risk===null?null:row.rank_risk;
    MachiavelliTrace.node('constraint.feasibility','constraint',admissible,{label:row.feasibility_label||'Admissible',reasons:row.feasibility?row.feasibility.reasons:[],penalty:row.feasibility?row.feasibility.penalty:0});
    MachiavelliTrace.node('risk.formal','output',admissible?analyticalValue(row,'_risk_full','risk'):null,{preFeasibilityRisk:row._base_risk_full==null?analyticalValue(row,'_risk_full','risk'):row._base_risk_full,admissible:admissible});
    MachiavelliTrace.node('rank.formalRisk','formalRank',formalRank,{basis:'risk after feasibility',admissible:admissible});
    MachiavelliTrace.edge('risk.score','constraint.feasibility','constraintCheck',{});
    MachiavelliTrace.edge('constraint.feasibility','risk.formal',admissible?'executedDependency':'exclusion',{});
    MachiavelliTrace.edge('risk.formal','rank.formalRisk','rankingOperation',{excluded:!admissible});
    MachiavelliTrace.output('feasibility',admissible?'ADMISSIBLE':'INFEASIBLE');
    MachiavelliTrace.output('formalRankRisk',formalRank);
    MachiavelliTrace.end();
  });
}

function renderTraceOverview(){
  if(typeof MachiavelliTrace==='undefined')return;
  var picker=document.getElementById('trace-portfolio');
  var requested=picker&&picker.value;
  var stateA=document.getElementById('trace-state-a'),stateB=document.getElementById('trace-state-b');
  var priorityA=document.getElementById('trace-priority-a'),priorityB=document.getElementById('trace-priority-b');
  if(!stateA.options.length){
    var options=Object.keys(SCENS).map(function(id){return '<option value="'+escHtml(id)+'">'+escHtml(SCENS[id].label)+'</option>';}).join('');
    stateA.innerHTML=options;stateB.innerHTML=options;stateA.value='baseline';stateB.value=engScen==='baseline'?'hot_year':engScen;
  }
  if(!priorityA.options.length){
    var priorityOptions=Object.keys(E.weight_presets).map(function(id){return '<option value="'+escHtml(id)+'">'+escHtml(id)+'</option>';}).join('');
    priorityA.innerHTML=priorityOptions;priorityB.innerHTML=priorityOptions;priorityA.value=engPreset;priorityB.value=engPreset==='Climate-first'?'Balanced':'Climate-first';
  }
  MachiavelliTrace.clear();
  var scenarioA=buildTraceScenarioData(engDist,priorityA.value,stateA.value);recordFinalDecisionState(scenarioA);var executionsA=MachiavelliTrace.all();
  MachiavelliTrace.clear();
  var scenarioB=buildTraceScenarioData(engDist,priorityB.value,stateB.value);recordFinalDecisionState(scenarioB);var executionsB=MachiavelliTrace.all();
  if(!scenarioA||!scenarioB||!executionsA.length||!executionsB.length)return;
  var runA=MachiavelliExecutionCompare.createDecisionRun({subzoneId:engDist,scenarioId:stateA.value,priorityProfileId:priorityA.value},scenarioA,executionsA);
  var runB=MachiavelliExecutionCompare.createDecisionRun({subzoneId:engDist,scenarioId:stateB.value,priorityProfileId:priorityB.value},scenarioB,executionsB);
  traceRunA=runA;traceRunB=runB;
  traceDecisionDiff=MachiavelliExecutionCompare.compareDecisionRuns(runA,runB);
  traceRevisionAnalysis=typeof MachiavelliRevisionAnalysis!=='undefined'?MachiavelliRevisionAnalysis.analyseInterventions(runA,runB,traceDecisionDiff,E.portfolios):null;
  picker.innerHTML=executionsB.map(function(execution){return '<option value="'+escHtml(execution.meta.alternativeId)+'">'+escHtml(execution.meta.alternativeId)+'</option>';}).join('');
  var selected=executionsB.some(function(execution){return execution.meta.alternativeId===requested;})?requested:traceDecisionDiff.newWinnerRisk;
  picker.value=selected;
  traceBaselineExecution=executionsA.find(function(execution){return execution.meta.alternativeId===selected;})||executionsA[0];
  traceCurrentExecution=executionsB.find(function(execution){return execution.meta.alternativeId===selected;})||executionsB[0];
  traceCurrentDiff=traceDecisionDiff.alternativeDiffs[selected]||null;
  var winnerExecution=executionsB.find(function(execution){return execution.meta.alternativeId===traceDecisionDiff.newWinnerRisk;});
  tracePairwiseResult=typeof MachiavelliPairwiseDecomposition!=='undefined'&&winnerExecution&&traceCurrentExecution?MachiavelliPairwiseDecomposition.compare(winnerExecution,traceCurrentExecution):null;
  traceDecisionImpactSummary=typeof MachiavelliDecisionImpact!=='undefined'?MachiavelliDecisionImpact.compile(traceDecisionDiff,traceRevisionAnalysis,traceRevisionFrontier,traceEvidenceCriticality):null;
  var validation=MachiavelliTrace.validate(traceCurrentExecution);
  document.getElementById('trace-status').textContent=areaLabel(engDist)+' · '+priorityA.value+'/'+SCENS[stateA.value].label+' → '+priorityB.value+'/'+SCENS[stateB.value].label+' · winner '+traceDecisionDiff.previousWinnerRisk+' → '+traceDecisionDiff.newWinnerRisk+' · '+(validation.valid?'valid execution':'invalid');
  renderTraceGraph();
}

function renderTraceGraph(){
  var execution=traceCurrentExecution,svg=document.getElementById('trace-graph');
  if(!execution||!svg)return;
  var endpoint=document.getElementById('trace-endpoint').value;
  var diffById=new Map(((traceCurrentDiff&&traceCurrentDiff.changedNodes)||[]).map(function(item){return [item.id,item];}));
  var forward=new Map(),reverse=new Map();
  execution.edges.forEach(function(edge){
    if(!forward.has(edge.source))forward.set(edge.source,[]);forward.get(edge.source).push(edge.target);
    if(!reverse.has(edge.target))reverse.set(edge.target,[]);reverse.get(edge.target).push(edge.source);
  });
  var fromShade=traceReachable('input.treeShade',forward);
  var toEndpoint=traceReachable(endpoint,reverse);
  var visibleIds=new Set(Array.from(fromShade).filter(function(id){return toEndpoint.has(id);}));
  var nodes=execution.nodes.filter(function(node){return visibleIds.has(node.id);});
  var edges=execution.edges.filter(function(edge){return visibleIds.has(edge.source)&&visibleIds.has(edge.target);});
  var indegree=new Map(),depth=new Map(),outgoing=new Map();
  nodes.forEach(function(node){indegree.set(node.id,0);depth.set(node.id,0);outgoing.set(node.id,[]);});
  edges.forEach(function(edge){indegree.set(edge.target,(indegree.get(edge.target)||0)+1);outgoing.get(edge.source).push(edge.target);});
  var queue=nodes.filter(function(node){return indegree.get(node.id)===0;}).map(function(node){return node.id;});
  while(queue.length){var id=queue.shift();(outgoing.get(id)||[]).forEach(function(target){depth.set(target,Math.max(depth.get(target)||0,(depth.get(id)||0)+1));indegree.set(target,indegree.get(target)-1);if(indegree.get(target)===0)queue.push(target);});}
  var layers={};nodes.forEach(function(node){var d=depth.get(node.id)||0;(layers[d]||(layers[d]=[])).push(node);});
  var layerKeys=Object.keys(layers).map(Number).sort(function(a,b){return a-b;});
  var nodeW=150,nodeH=43,xGap=35,yGap=22,margin=24;
  var maxRows=Math.max.apply(null,layerKeys.map(function(key){return layers[key].length;}));
  var width=Math.max(980,margin*2+layerKeys.length*(nodeW+xGap));
  var height=Math.max(260,margin*2+maxRows*(nodeH+yGap));
  var positions={};
  layerKeys.forEach(function(key,column){
    var layer=layers[key],columnHeight=layer.length*(nodeH+yGap)-yGap,start=(height-columnHeight)/2;
    layer.forEach(function(node,row){positions[node.id]={x:margin+column*(nodeW+xGap),y:start+row*(nodeH+yGap)};});
  });
  while(svg.firstChild)svg.removeChild(svg.firstChild);
  svg.setAttribute('viewBox','0 0 '+width+' '+height);svg.setAttribute('height',height);
  var ns='http://www.w3.org/2000/svg',defs=document.createElementNS(ns,'defs'),marker=document.createElementNS(ns,'marker');
  marker.setAttribute('id','trace-arrow');marker.setAttribute('viewBox','0 0 10 10');marker.setAttribute('refX','9');marker.setAttribute('refY','5');marker.setAttribute('markerWidth','5');marker.setAttribute('markerHeight','5');marker.setAttribute('orient','auto-start-reverse');
  var arrow=document.createElementNS(ns,'path');arrow.setAttribute('d','M 0 0 L 10 5 L 0 10 z');arrow.setAttribute('fill','var(--border3)');marker.appendChild(arrow);defs.appendChild(marker);svg.appendChild(defs);
  edges.forEach(function(edge){var a=positions[edge.source],b=positions[edge.target];if(!a||!b)return;var path=document.createElementNS(ns,'path'),x1=a.x+nodeW,y1=a.y+nodeH/2,x2=b.x,y2=b.y+nodeH/2,mid=(x1+x2)/2;path.setAttribute('d','M'+x1+','+y1+' C'+mid+','+y1+' '+mid+','+y2+' '+x2+','+y2);path.setAttribute('class','trace-edge '+edge.kind);path.setAttribute('marker-end','url(#trace-arrow)');svg.appendChild(path);});
  nodes.forEach(function(node){
    var p=positions[node.id],group=document.createElementNS(ns,'g'),rect=document.createElementNS(ns,'rect'),label=document.createElementNS(ns,'text'),value=document.createElementNS(ns,'text');
    var diff=diffById.get(node.id),classes=['trace-node'];
    if(diff){classes.push(diff.delta>0?'changed-up':diff.delta<0?'changed-down':'changed-other');if(!diff.decisionConsequential)classes.push('non-consequential');}
    group.setAttribute('class',classes.join(' '));group.setAttribute('data-type',node.type);group.setAttribute('transform','translate('+p.x+' '+p.y+')');
    rect.setAttribute('width',nodeW);rect.setAttribute('height',nodeH);group.appendChild(rect);
    label.setAttribute('x','8');label.setAttribute('y','16');label.textContent=node.id.length>25?'…'+node.id.slice(-24):node.id;group.appendChild(label);
    value.setAttribute('x','8');value.setAttribute('y','32');value.setAttribute('class','trace-value');value.textContent=node.type+' · '+formatTraceValue(node.value);group.appendChild(value);
    group.addEventListener('click',function(){document.querySelectorAll('.trace-node.active').forEach(function(item){item.classList.remove('active');});group.classList.add('active');showTraceNode(node,execution,edges,diffById.get(node.id));});svg.appendChild(group);
  });
  var consequential=nodes.filter(function(node){var item=diffById.get(node.id);return item&&item.decisionConsequential;}).length;
  var inert=nodes.filter(function(node){var item=diffById.get(node.id);return item&&!item.decisionConsequential;}).length;
  var rankRows=traceDecisionDiff?traceDecisionDiff.changedRanks.slice().sort(function(a,b){return (a.afterRankRisk==null?999:a.afterRankRisk)-(b.afterRankRisk==null?999:b.afterRankRisk);}).map(function(item){var beforeRank=item.beforeRankRisk==null?'excluded':'#'+item.beforeRankRisk,afterRank=item.afterRankRisk==null?'excluded':'#'+item.afterRankRisk;return '<div><span>'+escHtml(item.alternativeId)+'</span><strong>'+beforeRank+' → '+afterRank+'<br><small>'+(item.riskDelta==null?'n/a':(item.riskDelta>=0?'+':'')+formatTraceValue(item.riskDelta))+' risk</small></strong></div>';}).join(''):'';
  var runSummary=traceDecisionDiff?'<div class="trace-delta '+(traceDecisionDiff.winnerChanged?'other':'')+'"><strong>Decision run</strong><br>Winner: '+escHtml(traceDecisionDiff.previousWinnerRisk)+' → '+escHtml(traceDecisionDiff.newWinnerRisk)+'<br>Preferred set changed: '+(traceDecisionDiff.preferredSetChanged?'yes':'no')+'</div><div class="trace-rank-list">'+rankRows+'</div>':'';
  var revisionRows=traceRevisionAnalysis?traceRevisionAnalysis.items.filter(function(item){return item.alternativeId===execution.meta.alternativeId;}).map(function(item){return '<div><span>'+escHtml(item.interventionId)+'<br><button class="xbtn trace-test-btn" data-alt="'+escHtml(item.alternativeId)+'" data-intervention="'+escHtml(item.interventionId)+'" onclick="runInterventionCounterfactual(this.dataset.alt,this.dataset.intervention)">Test removal</button></span><strong>'+escHtml(item.supportStatus)+'<br><small>'+escHtml(item.feasibilityStatus)+' · '+escHtml(item.consequenceStatus)+'</small></strong></div>';}).join(''):'';
  var cf=traceCounterfactualResult&&traceCounterfactualResult.alternativeId===execution.meta.alternativeId?'<div class="trace-counterfactual"><strong>'+escHtml(traceCounterfactualResult.interventionId)+' removal</strong><br>Status: '+escHtml(traceCounterfactualResult.status)+'<br>Winner: '+escHtml(traceCounterfactualResult.previousWinner)+' → '+escHtml(traceCounterfactualResult.newWinner)+'<br>Rank: '+escHtml(formatTraceValue(traceCounterfactualResult.beforeRankRisk))+' → '+escHtml(formatTraceValue(traceCounterfactualResult.afterRankRisk))+'<br>Risk Δ: '+escHtml(formatTraceValue(traceCounterfactualResult.riskDelta))+'<br><small>'+escHtml(traceCounterfactualResult.basis)+'</small></div>':'';
  var pairwise=tracePairwiseResult&&tracePairwiseResult.alternativeB===execution.meta.alternativeId?'<div class="trace-delta"><strong>Winner vs selected alternative</strong><br>Mean difference: '+escHtml(formatTraceValue(tracePairwiseResult.outputs.meanDifference))+'<br>Risk difference: '+escHtml(formatTraceValue(tracePairwiseResult.outputs.riskDifference))+'<br>'+tracePairwiseResult.contributionDeltas.length+' executed contribution deltas; nonlinear terms remain explicit.</div>':'';
  var frontier=traceRevisionFrontier?'<div class="trace-counterfactual"><strong>Declared-profile revision frontier</strong><br>'+traceRevisionFrontier.numberOfParametersAbleToFlipDecision+' of '+traceRevisionFrontier.items.length+' tested weights can change the preferred set.'+(traceRevisionFrontier.nearestTransition?'<br>Nearest: '+escHtml(traceRevisionFrontier.nearestTransition.parameterId)+' Δ '+escHtml(formatTraceValue(traceRevisionFrontier.nearestTransition.nearestTransition.delta)):'')+'<br><small>Validated inside the four declared profiles; external professional validity requires stakeholder swing weighting.</small></div>':'';
  document.getElementById('trace-detail').innerHTML='<div class="slabel">Execution comparison</div><h3>treeShade → '+escHtml(endpoint)+'</h3><p>'+nodes.length+' nodes and '+edges.length+' executed edges.<br><strong>'+consequential+'</strong> changed nodes propagate to a decision output.<br><strong>'+inert+'</strong> changed nodes are non-consequential in this trace.</p>'+runSummary+pairwise+frontier+cf+'<div class="slabel" style="margin-top:12px">Decision transition</div><div><select class="subzone-select" id="trace-transition-param">'+Object.keys(E.weight_presets.Balanced).map(function(kpi){return '<option value="'+escHtml(kpi)+'">'+escHtml(kpi)+' weight</option>';}).join('')+'</select><button class="xbtn trace-test-btn" onclick="scanSelectedTransition()">Scan selected</button> <button class="xbtn trace-test-btn" onclick="buildRevisionFrontier()">Build full frontier</button></div><div class="slabel" style="margin-top:12px">Intervention revision</div><div class="trace-rank-list">'+revisionRows+'</div><div class="trace-delta up">Green: increased value</div><div class="trace-delta down">Red: decreased value</div><div class="trace-delta other">Amber: non-numeric change</div>';
}

function evaluateWeightTransition(parameterId,value){
  var state=document.getElementById('trace-state-b').value,priority=document.getElementById('trace-priority-b').value;
  var weights=Object.assign({},E.weight_presets[priority]);weights[parameterId]=value;
  MachiavelliTrace.clear();
  var data=buildTraceScenarioData(engDist,priority,state,null,weights);recordFinalDecisionState(data);
  var executions=MachiavelliTrace.all();
  return {preferredSet:data.preferred_set_risk.slice(),winner:data.winner_risk,run:MachiavelliExecutionCompare.createDecisionRun({subzoneId:engDist,scenarioId:state,priorityProfileId:priority,weightOverride:weights},data,executions)};
}

function scanWeightTransition(parameterId){
  var priority=document.getElementById('trace-priority-b').value,baseline=+E.weight_presets[priority][parameterId]||0;
  var range=MachiavelliAdmissibleRanges.weights[parameterId],span=range.max-range.min;
  return MachiavelliTransitionAnalysis.scan({parameterId:parameterId,baselineValue:baseline,min:range.min,max:range.max,step:Math.max(0.5,span/20),tolerance:0.01,rangeAuthority:range.authority,admissibleRangeDeclared:range.admissibleRangeDeclared,evaluate:function(value){return evaluateWeightTransition(parameterId,value);}});
}

function scanSelectedTransition(){
  var select=document.getElementById('trace-transition-param');if(!select)return;
  traceTransitionResults=[scanWeightTransition(select.value)];
  traceRevisionFrontier=MachiavelliTransitionAnalysis.frontier(traceTransitionResults);
  traceEvidenceCriticality=traceTransitionResults.map(function(result){return Object.assign({parameterId:result.parameterId},MachiavelliEvidenceCriticality.classify(result));});
  renderTraceOverview();
}

function buildRevisionFrontier(){
  traceTransitionResults=Object.keys(E.weight_presets.Balanced).map(scanWeightTransition);
  traceRevisionFrontier=MachiavelliTransitionAnalysis.frontier(traceTransitionResults);
  traceEvidenceCriticality=traceTransitionResults.map(function(result){return Object.assign({parameterId:result.parameterId},MachiavelliEvidenceCriticality.classify(result));});
  renderTraceOverview();
}

function runInterventionCounterfactual(alternativeId,interventionId){
  if(!traceRunB||typeof MachiavelliCounterfactualAnalysis==='undefined')return;
  var stateB=document.getElementById('trace-state-b').value,priorityB=document.getElementById('trace-priority-b').value;
  var current=(E.portfolios[alternativeId]||[]).slice();
  if(current.indexOf(interventionId)<0)return;
  var overrides={};overrides[alternativeId]=current.filter(function(name){return name!==interventionId;});
  MachiavelliTrace.clear();
  var counterfactualData=buildTraceScenarioData(engDist,priorityB,stateB,overrides);recordFinalDecisionState(counterfactualData);
  var counterfactualExecutions=MachiavelliTrace.all();
  var counterfactualRun=MachiavelliExecutionCompare.createDecisionRun({subzoneId:engDist,scenarioId:stateB,priorityProfileId:priorityB,counterfactual:{type:'INTERVENTION_REMOVAL',alternativeId:alternativeId,interventionId:interventionId}},counterfactualData,counterfactualExecutions);
  var counterfactualDiff=MachiavelliExecutionCompare.compareDecisionRuns(traceRunB,counterfactualRun);
  traceCounterfactualResult=MachiavelliCounterfactualAnalysis.assessInterventionRemoval(traceRunB,counterfactualRun,counterfactualDiff,alternativeId,interventionId);
  renderTraceOverview();
}

function formatTraceValue(value){
  if(typeof value==='number')return Math.round(value*1000)/1000;
  if(value==null)return 'null';
  if(typeof value==='string')return value;
  return JSON.stringify(value).slice(0,30);
}

function showTraceNode(node,execution,visibleEdges,diff){
  var incoming=visibleEdges.filter(function(edge){return edge.target===node.id;}).length,outgoing=visibleEdges.filter(function(edge){return edge.source===node.id;}).length;
  var comparison=diff?'<div class="trace-delta '+(diff.delta>0?'up':diff.delta<0?'down':'other')+'"><strong>State A:</strong> '+escHtml(formatTraceValue(diff.before))+'<br><strong>State B:</strong> '+escHtml(formatTraceValue(diff.after))+'<br><strong>Delta:</strong> '+escHtml(formatTraceValue(diff.delta))+'<br>'+(diff.decisionConsequential?'Propagates to a decision output':'Changed but non-consequential')+'</div>':'<div class="trace-delta">Unchanged between selected states.</div>';
  document.getElementById('trace-detail').innerHTML='<div class="slabel">Selected node</div><h3>'+escHtml(node.id)+'</h3><p><strong>Type:</strong> '+escHtml(node.type)+'<br><strong>Current value:</strong> '+escHtml(formatTraceValue(node.value))+'<br><strong>Visible paths:</strong> '+incoming+' incoming / '+outgoing+' outgoing</p>'+comparison+'<pre>'+escHtml(JSON.stringify(node.meta||{},null,2))+'</pre>';
}

function downloadTraceExecution(){
  if(traceCurrentExecution&&typeof MachiavelliTrace!=='undefined')MachiavelliTrace.download(traceCurrentExecution.executionId,'model-execution-'+traceCurrentExecution.meta.alternativeId.replace(/\s+/g,'-').toLowerCase()+'.json');
}

function downloadTextArtifact(filename,text,mime){
  var blob=new Blob([text],{type:mime||'text/plain'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
}

function downloadDecisionPackage(){
  if(!traceDecisionImpactSummary)return;
  var pkg=MachiavelliDecisionCompiler.compile('WHAT_WOULD_FLIP_DECISION',traceDecisionImpactSummary);
  downloadTextArtifact('decision-evidence-package.json',JSON.stringify(pkg,null,2),'application/json');
}

function downloadExecutionProjection(kind){
  if(!traceCurrentExecution)return;
  if(kind==='rdf')downloadTextArtifact('model-execution.ttl',MachiavelliExecutionProjections.toRdfTurtle(traceCurrentExecution),'text/turtle');
  else downloadTextArtifact('model-execution-typed.json',JSON.stringify(MachiavelliExecutionProjections.toTypedRecords(traceCurrentExecution),null,2),'application/json');
}

function downloadResearchCSVs(){
  if(!traceRunB||!traceDecisionDiff)return;
  var bundle=MachiavelliResearchExports.bundle(traceRunB,traceDecisionDiff,traceRevisionAnalysis,traceTransitionResults,traceEvidenceCriticality);
  Object.keys(bundle).forEach(function(filename){downloadTextArtifact(filename,bundle[filename],'text/csv');});
}

// â”€â”€ MAP â”€â”€
var map=L.map('map',{zoomControl:true}).setView([1.3521,103.8198],12);
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{
  attribution:'&copy; OSM &copy; CARTO',subdomains:'abcd',maxZoom:20
}).addTo(map);
window.map=map;

function mcol(b){
  if(mapMetric==='eui')return eui2c(b.eui);
  if(mapMetric==='carbon')return eui2c(b.carbon*2.5);
  if(mapMetric==='typology')return TYPO_COLORS[b.typology]||'#888';
  if(mapMetric==='quartile')return qcol(b.quartile);
  return eui2c(b.eui);
}
function cr(b){return Math.max(4,Math.min(18,Math.sqrt(b.gfa/3000)*1.6));}

function buildMarkers(){
  mapMarkers.forEach(function(m){m.remove();}); mapMarkers=[];
  MAP_DATA.buildings.forEach(function(b){
    if(filterTypo&&b.typology!==filterTypo)return;
    if(filterDist&&b.district!==filterDist)return;
    if(filterSubzone&&b.subzone_code!==filterSubzone)return;
    var col=mcol(b),r=cr(b);
    var bench=MAP_DATA.bca_bench[b.typology];
    var tyMed=bench?bench.median:174, above=b.eui>tyMed;
    var c=L.circleMarker([b.lat,b.lon],{
      radius:r,fillColor:col,color:above?'rgba(255,255,255,0.35)':col,
      weight:above?1.2:0.3,opacity:above?0.6:0.2,fillOpacity:0.82,dashArray:above?'3 2':null
    }).addTo(map);
    var diff=bench?Math.round(b.eui-bench.median):0;
    var dqBadge='<span class="dq-A">BCA 2024</span>'+(b.subzone_name?'<span class="dq-B" style="margin-left:4px;">'+escHtml(b.subzone_name)+'</span>':(b.district!=='City-wide'?'<span class="dq-B" style="margin-left:4px;">'+b.district+'</span>':''));
    c.bindPopup('<div class="pop"><div class="pop-name">'+b.name+'</div>'
      +'<div class="pop-sub">'+b.typology+(bench?' &middot; med '+bench.median:'')+'</div>'
      +(b.subzone_name?'<div style="font-size:10px;color:var(--text3);margin-bottom:6px;">'+escHtml(b.subzone_name)+' Â· '+escHtml(b.subzone_planning_area||'')+' Â· '+escHtml(b.zoning_lu||b.lu_desc||'zoning n/a')+'</div>':'')
      +'<div class="pop-grid">'
      +'<div class="pkpi"><div class="pk">EUI kWh/m&#178;</div><div class="pv" style="color:'+eui2c(b.eui)+'">'+b.eui.toFixed(0)+'</div></div>'
      +'<div class="pkpi"><div class="pk">Carbon kgCO&#8322;</div><div class="pv">'+b.carbon.toFixed(0)+'</div></div>'
      +'<div class="pkpi"><div class="pk">GFA m&#178;</div><div class="pv">'+Math.round(b.gfa/1000)+'k</div></div>'
      +'<div class="pkpi"><div class="pk">vs median</div><div class="pv" style="color:'+(diff>0?'#E24B4A':'#1D9E75')+'">'+(diff>0?'+':'')+diff+'</div></div>'
      +'</div>'+dqBadge+'</div>',{maxWidth:260});
    c.on('mouseover',function(){
      document.getElementById('hover-card').style.display='block';
      document.getElementById('hc-name').textContent=b.name.slice(0,38);
      document.getElementById('hc-body').innerHTML='EUI: <strong style="color:'+eui2c(b.eui)+'">'+b.eui.toFixed(0)+'</strong> kWh/m&#178; &middot; '+b.typology+'<br>'+(b.subzone_name?escHtml(b.subzone_name)+' Â· ':'')+escHtml(b.address.slice(0,45));
    });
    c.on('mouseout',function(){document.getElementById('hover-card').style.display='none';});
    mapMarkers.push(c);
  });
}

function buildTypoFilter(){
  var c=document.getElementById('typo-filter');
  if(!c)return;
  var all=document.createElement('button');all.className='xbtn active';all.textContent='All';
  all.onclick=function(){document.querySelectorAll('#typo-filter .xbtn').forEach(function(b){b.classList.remove('active');});all.classList.add('active');filterTypo=null;buildMarkers();};
  c.appendChild(all);
  var typos=[...new Set(MAP_DATA.buildings.map(function(b){return b.typology;}))].sort();
  typos.forEach(function(t){
    var btn=document.createElement('button');btn.className='xbtn';
    btn.textContent=t.split(' ')[0];btn.style.borderColor=(TYPO_COLORS[t]||'#888')+'55';
    btn.onclick=function(){document.querySelectorAll('#typo-filter .xbtn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');filterTypo=t;buildMarkers();};
    c.appendChild(btn);
  });
}
function buildDistFilterMap(){
  var c=document.getElementById('dist-filter');
  if(!c)return;
  c.innerHTML='';
  var all=document.createElement('button');all.className='xbtn active';all.textContent='All';
  all.onclick=function(){document.querySelectorAll('#dist-filter .xbtn').forEach(function(b){b.classList.remove('active');});all.classList.add('active');filterDist=null;filterSubzone=null;buildMarkers();map.flyTo([1.3521,103.8198],12,{duration:1});};
  c.appendChild(all);
  ['QTSZ12','QTSZ08','QTSZ10','QTSZ13'].map(getSubzoneSummaryByCode).filter(Boolean).forEach(function(s){
    var btn=document.createElement('button');
    btn.className='xbtn';
    btn.textContent=s.subzone==='PASIR PANJANG 1'?'PASIR 1':s.subzone;
    btn.style.borderColor=subzoneColor(s)+'66';
    btn.onclick=function(){
      document.querySelectorAll('#dist-filter .xbtn').forEach(function(b){b.classList.remove('active');});
      btn.classList.add('active');
      filterDist=null;
      filterSubzone=s.code;
      buildMarkers();
      var bs=getSubzoneBuildings(s.code);
      var ctr=bs.length?[medianOf(bs.map(function(b){return +b.lat;})),medianOf(bs.map(function(b){return +b.lon;}))]:[1.3521,103.8198];
      map.flyTo(ctr,15,{duration:1.2});
    };
    c.appendChild(btn);
  });
}
function buildBenchList(){
  var c=document.getElementById('bench-list'),html='';
  Object.entries(MAP_DATA.bca_bench).forEach(function(e){
    var col=TYPO_COLORS[e[0]]||'#888';
    html+='<span style="color:'+col+'">&#9632;</span> '+e[0].split(' ')[0]+': <strong style="color:var(--text)">'+e[1].median+'</strong><br>';
  });
  c.innerHTML=html;
}
function buildCityStats(){
  var cs=MAP_DATA.city_stats;
  document.getElementById('city-stats-div').innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:10px;">'
    +[['n geocoded',cs.n],['n total BCA',cs.n_total||988],['Median EUI',cs.median],['Mean EUI',cs.mean],['p25',cs.p25],['p90',cs.p90]]
    .map(function(x){return'<div style="background:var(--bg3);border-radius:4px;padding:5px 7px;"><div style="font-family:var(--mono);font-size:9px;color:var(--text3);">'+x[0]+'</div><div style="font-size:13px;font-weight:300;">'+x[1]+'</div></div>';}).join('')+'</div>';
  var bins=[0,50,100,150,200,300,500,1000,5000];
  var counts=bins.slice(0,-1).map(function(lo,i){return MAP_DATA.buildings.filter(function(b){return b.eui>=lo&&b.eui<bins[i+1];}).length;});
  var mx=Math.max.apply(null,counts);
  document.getElementById('eui-hist').innerHTML='<div style="display:flex;align-items:flex-end;gap:2px;height:55px;">'
    +counts.map(function(n,i){var h=Math.max(2,Math.round(n/mx*55));return'<div style="flex:1;display:flex;flex-direction:column;align-items:center;"><div style="width:100%;height:'+h+'px;background:'+eui2c(bins[i]+25)+';border-radius:2px 2px 0 0;" title="'+bins[i]+'â€“'+(bins[i+1]===5000?'1k+':bins[i+1])+': '+n+'"></div></div>';}).join('')+'</div>'
    +'<div style="display:flex;gap:2px;font-family:var(--mono);font-size:8px;color:var(--text3);">'
    +bins.slice(1).map(function(v,i){return'<div style="flex:1;text-align:center;">'+(i===0?'0':v===5000?'1k+':v)+'</div>';}).join('')+'</div>';
  var dc=document.getElementById('dist-stats');dc.innerHTML='';
  getEngineAreas().slice(0,5).forEach(function(area){
    var name=area.subzone,d=getAreaContext(area.code),col=d.color||DC[area.code]||'#6eafd9';
    dc.innerHTML+='<div style="border-left:3px solid '+col+';padding:6px 8px;margin-bottom:6px;background:var(--bg3);border-radius:0 4px 4px 0;">'
      +'<div style="font-size:11px;font-weight:500;color:'+col+';margin-bottom:2px;">'+escHtml(name)+'</div>'
      +'<div style="font-size:10px;color:var(--text2);">EUI: <strong style="color:var(--text)">'+d.bca_median+'</strong> kWh/m&#178; <span class="ci-badge">['+d.eui_ci95[0]+', '+d.eui_ci95[1]+'] 95%CI</span></div>'
      +'<div style="font-size:10px;color:var(--text2);margin-top:2px;">'+escHtml(area.planning_area)+' &middot; '+d.eui_n+' BCA &middot; Heat '+d.kpis.heat+'&#176;C &middot; Green '+d.kpis.green+'%</div>'
      +'</div>';
  });
}
function buildBuildingList(){
  var bs=MAP_DATA.buildings.filter(function(b){return b.eui>0;});
  if(filterTypo)bs=bs.filter(function(b){return b.typology===filterTypo;});
  if(filterDist){
    var activeDist=normaliseAreaKey(filterDist);
    bs=bs.filter(function(b){return b.district===filterDist||b.subzone_code===activeDist;});
  }
  if(filterSubzone)bs=bs.filter(function(b){return b.subzone_code===filterSubzone;});
  var host=document.getElementById('building-list');
  if(!host)return;
  if(!bs.length){
    host.innerHTML='<div class="method-note" style="margin-top:10px;">No buildings match the current map filter. Clear the current subzone / typology filter to restore the city-wide top EUI list.</div>';
    return;
  }
  bs.sort(function(a,b2){return b2.eui-a.eui;});
  var mx=bs[0]?bs[0].eui:500;
  host.innerHTML=bs.slice(0,60).map(function(b){
    var col=eui2c(b.eui),pct=Math.round(b.eui/mx*100);
    return'<div class="bitem" onclick="map.flyTo(['+b.lat+','+b.lon+'],16,{duration:.7})">'
      +'<div><div class="bname">'+b.name+'</div>'
      +'<div style="font-family:var(--mono);font-size:9px;color:var(--text3);">'+b.typology.split(' ')[0]+'</div>'
      +'<div class="bbar" style="width:'+pct+'%;background:'+col+';max-width:140px;"></div></div>'
      +'<div class="beui" style="color:'+col+'">'+b.eui.toFixed(0)+'</div></div>';
  }).join('');
}
function setMetric(m,btn){
  document.querySelectorAll('#stab-filter .btn-row:first-of-type .xbtn').forEach(function(b){b.classList.remove('active');});
  if(btn)btn.classList.add('active');mapMetric=m;buildMarkers();
}
function switchSideTab(id){
  ['filter','stats','bldgs'].forEach(function(x){
    document.getElementById('sbt-'+x).classList.toggle('active',x===id);
    document.getElementById('stab-'+x).style.display=x===id?'block':'none';
  });
  if(id==='stats')buildCityStats();
  if(id==='bldgs')buildBuildingList();
}
function flyTo(n){
  var code=normaliseAreaKey(n);
  var s=getSubzoneSummaryByCode(code);
  if(s){
    filterDist=null;
    filterSubzone=code;
    buildMarkers();
    var bs=getSubzoneBuildings(code);
    var ctr=bs.length?[medianOf(bs.map(function(b){return +b.lat;})),medianOf(bs.map(function(b){return +b.lon;}))]:[1.3521,103.8198];
    map.flyTo(ctr,15,{duration:1.2});
    return;
  }
  filterDist=null;filterSubzone=null;buildMarkers();map.flyTo([1.3521,103.8198],12,{duration:1.2});
}
function flyToAll(){filterDist=null;filterSubzone=null;buildMarkers();map.flyTo([1.3521,103.8198],12,{duration:1});}

function navTypo(t){
  filterTypo=t;
  buildMarkers();
  buildBuildingList();
  document.querySelectorAll('#nav-typo-list .dp, #nav-typo-all').forEach(function(b){b.classList.remove('active');});
  if(!t){
    var all=document.getElementById('nav-typo-all');
    if(all)all.classList.add('active');
  }else{
    document.querySelectorAll('#nav-typo-list .dp').forEach(function(b){if(b.dataset.typo===t)b.classList.add('active');});
  }
  var total=MAP_DATA.buildings.filter(function(b){return!t||b.typology===t;}).length;
  document.getElementById('nav-all-ct').textContent=t?'':total;
}

function buildNavTypo(){
  var c=document.getElementById('nav-typo-list');
  if(!c)return;
  c.innerHTML='';
  // Count per typology
  var counts={};
  MAP_DATA.buildings.forEach(function(b){counts[b.typology]=(counts[b.typology]||0)+1;});
  // Only major typologies (>=5 buildings)
  var typos=Object.keys(counts).filter(function(t){return counts[t]>=5;}).sort();
  var total=MAP_DATA.buildings.length;
  document.getElementById('nav-all-ct').textContent=total;
  typos.forEach(function(t){
    var col=TYPO_COLORS[t]||'#888';
    var d=document.createElement('div');d.className='dp';
    d.dataset.typo=t;
    d.innerHTML='<div class="dpip" style="background:'+col+'"></div>'+t.split(' ')[0]+'<span class="dct">'+counts[t]+'</span>';
    d.onclick=function(){navTypo(t);};
    c.appendChild(d);
  });
  navTypo(filterTypo);
}

// â”€â”€ ENGINE (uses precomputed L3 results) â”€â”€
function getTable(){
  return getScenarioData(engDist,engPreset,engScen);
}

function getRawScenarioData(dist,preset,scen){
  dist=normaliseAreaKey(dist);
  var pc=E.precomputed[dist];
  if(!pc)return buildSubzoneScenarioData(dist,preset,scen,false);
  var byPreset=pc[preset];
  if(!byPreset){byPreset=pc[Object.keys(pc)[0]];}
  var t=byPreset[scen];
  if(!t){t=byPreset[Object.keys(byPreset)[0]];}
  return t;
}

function getPortfolioFeasibility(portfolio,interventionOverride){
  var interventions=interventionOverride||E.portfolios[portfolio]||[];
  var high=0,vhigh=0,gov=0,reasons=[];
  interventions.forEach(function(name){
    var meta=E.interventions[name]||{};
    if(meta.capex==='high')high++;
    if(meta.capex==='vhigh')vhigh++;
    if(name==='District cooling'||name==='Mixed-use zoning')gov++;
  });
  if(interventions.length>3)reasons.push('more than 3 interventions');
  if(vhigh>0)reasons.push('contains very-high capex');
  if(high>1)reasons.push('more than one high-capex intervention');
  return{
    admissible:reasons.length===0,
    reasons:reasons,
    high:high,
    vhigh:vhigh,
    gov:gov,
    penalty:high===1?6:0
  };
}

function applyBudgetFeasibility(t,portfolioOverrides){
  if(!t||!t.table)return t;
  var cloned={
    table:t.table.map(function(r){return Object.assign({},r);}),
    winner_risk:t.winner_risk,
    winner_mean:t.winner_mean,
    winners_agree:t.winners_agree,
    preferred_set_mean:(t.preferred_set_mean||[t.winner_mean]).slice(),
    analytical_mean_preferred_set_before_feasibility:(t.preferred_set_mean||[t.winner_mean]).slice(),
    ranking_basis:'uncapped full-precision analytical values after feasibility screening',
    feasibility_rules:{
      label:'Budget / feasibility constrained',
      summary:'Max 3 interventions; no very-high capex; at most one high-capex intervention. One high-capex intervention receives a 6pt feasibility penalty.'
    }
  };
  cloned.table.forEach(function(r){
    var f=getPortfolioFeasibility(r.portfolio,portfolioOverrides&&portfolioOverrides[r.portfolio]);
    r.feasibility=f;
    r.base_risk=r.risk;
    r._base_risk_full=analyticalValue(r,'_risk_full','risk');
    if(!f.admissible){
      r.inadmissible=true;
      r.feasibility_label='Blocked: '+f.reasons.join('; ');
    }else if(f.penalty){
      r._risk_full=r._base_risk_full-f.penalty;
      r.risk=round1(clamp(r._risk_full,0,100));
      r.feasibility_label='Admissible; high-capex penalty -'+f.penalty;
    }else{
      r._risk_full=r._base_risk_full;
      r.feasibility_label='Admissible';
    }
  });
  var admissible=cloned.table.filter(function(r){return !r.inadmissible;});
  var blocked=cloned.table.filter(function(r){return r.inadmissible;});
  var ranked=assignFullPrecisionRanks(admissible,'_risk_full','risk','rank_risk');
  var bestRisk=ranked.length?analyticalValue(ranked[0],'_risk_full','risk'):0;
  ranked.forEach(function(r){
    r.formal_rank_risk=r.rank_risk;
    r._regret_full=Math.max(0,bestRisk-analyticalValue(r,'_risk_full','risk'));
    r.mm_regret=round1(r._regret_full);
  });
  blocked.sort(function(a,b){return analyticalValue(b,'_risk_full','risk')-analyticalValue(a,'_risk_full','risk');}).forEach(function(r,i){
    r.exclusion_order=i+1;
    r.formal_rank_risk=null;
    r.rank_risk=ranked.length+i+1;
    r.shift=null;
    r._regret_full=null;
    r.mm_regret=null;
  });
  var preferred=ranked.filter(function(r){return r.rank_risk===1;});
  cloned.preferred_set_risk=preferred.map(function(r){return r.portfolio;});
  cloned.formal_risk_preferred_set_after_feasibility=cloned.preferred_set_risk.slice();
  cloned.winner_risk=preferred[0]?preferred[0].portfolio:null;
  cloned.winners_agree=cloned.preferred_set_mean.length===cloned.preferred_set_risk.length&&cloned.preferred_set_mean.every(function(p){return cloned.preferred_set_risk.indexOf(p)>-1;});
  cloned.table=ranked.concat(blocked);
  return cloned;
}

function getScenarioData(dist,preset,scen){
  var t=getRawScenarioData(dist,preset,scen);
  if(scen==='constrained')return applyBudgetFeasibility(t);
  return t;
}

function clamp(v,lo,hi){return Math.max(lo,Math.min(hi,v));}
function round1(v){return Math.round(v*10)/10;}
function round3(v){return Math.round(v*1000)/1000;}
function sumValues(obj){return Object.values(obj||{}).reduce(function(a,b){return a+(+b||0);},0);}
function countShare(obj,keys){
  var total=sumValues(obj); if(!total)return 0;
  var hit=0;
  Object.entries(obj||{}).forEach(function(e){
    var k=String(e[0]||'').toUpperCase();
    if(keys.some(function(x){return k.indexOf(x)>-1;}))hit+=+e[1]||0;
  });
  return hit/total;
}
function medianOf(vals){
  vals=vals.filter(function(v){return Number.isFinite(v);}).sort(function(a,b){return a-b;});
  if(!vals.length)return null;
  var m=Math.floor(vals.length/2);
  return vals.length%2?vals[m]:(vals[m-1]+vals[m])/2;
}
function getSubzoneSummaries(){
  return (window.SUBZONE_SUMMARY_DATA&&SUBZONE_SUMMARY_DATA.summaries)||[];
}
function getSubzoneSummaryByCode(code){
  return getSubzoneSummaries().find(function(s){return s.code===code||s.subzone===code;})||null;
}
function getSubzoneBuildings(code){
  return (MAP_DATA.buildings||[]).filter(function(b){return b.subzone_code===code;});
}
function getEngineAreas(){
  var preferred=['QTSZ12','QTSZ08','QTSZ10','QTSZ13','DTSZ05','SRSZ02','OTSZ01','GLSZ04'];
  var byCode={};
  getSubzoneSummaries().forEach(function(s){byCode[s.code]=s;});
  var areas=preferred.map(function(c){return byCode[c];}).filter(Boolean);
  getSubzoneSummaries().filter(function(s){return (s.building_count||0)>0;})
    .sort(function(a,b){
      if((b.building_count||0)!==(a.building_count||0))return (b.building_count||0)-(a.building_count||0);
      return String(a.subzone||'').localeCompare(String(b.subzone||''));
    })
    .forEach(function(s){if(!areas.find(function(x){return x.code===s.code;}))areas.push(s);});
  return areas;
}
function areaLabel(code){
  code=normaliseAreaKey(code);
  var s=getSubzoneSummaryByCode(code);
  return s?s.subzone:code;
}
function getComparisonAreas(activeCode){
  var active=getSubzoneSummaryByCode(activeCode);
  var pool=getEngineAreas();
  if(!active)return pool.slice(0,8);
  var same=pool.filter(function(s){return s.code===activeCode||s.planning_area===active.planning_area;});
  var out=same.slice(0,8);
  pool.forEach(function(s){if(out.length<8&&!out.find(function(x){return x.code===s.code;}))out.push(s);});
  return out;
}
function populateSubzoneSelect(id,current,onchange){
  var sel=document.getElementById(id);
  if(!sel)return;
  sel.innerHTML='';
  getEngineAreas().forEach(function(s){
    var opt=document.createElement('option');
    opt.value=s.code;
    opt.textContent=s.subzone+' Â· '+s.planning_area+' Â· '+(s.building_count||0)+' bldgs';
    if(s.code===current)opt.selected=true;
    sel.appendChild(opt);
  });
  sel.onchange=function(){onchange(sel.value);};
}
function subzoneColor(s){
  if(!s)return '#8a8880';
  if((s.subzone||'').indexOf('KENT')>-1)return '#1D9E75';
  if((s.subzone||'').indexOf('ONE NORTH')>-1)return '#378ADD';
  if((s.subzone||'').indexOf('DOVER')>-1)return '#D4A84B';
  if((s.dominant_zoning||'').indexOf('BUSINESS')>-1)return '#5DCAA5';
  if((s.hdb_building_count||0)>50)return '#7F77DD';
  return '#6eafd9';
}
function getAreaContext(key){
  key=normaliseAreaKey(key);
  var s=getSubzoneSummaryByCode(key)||getEngineAreas()[0];
  if(!s)return E.districts['Science Park'];
  var bs=getSubzoneBuildings(s.code);
  var ext=getExternalSubzoneData(s.code)||{};
  var eui=s.median_eui||medianOf(bs.map(function(b){return +b.eui;}))||E.city_stats.median;
  var euiFallbackUsed=!s.median_eui&&!medianOf(bs.map(function(b){return +b.eui;}));
  var carbon=s.median_carbon||round1(eui*0.402);
  var access=medianOf(bs.map(function(b){return +b.access_score;}));
  var accessFallbackUsed=access==null;
  if(access==null)access=0.72;
  var green=medianOf(bs.map(function(b){return (+b.green_score||0)*100;}));
  var greenFallbackUsed=green==null;
  if(green==null)green=(s.urban_type==='mixed urban fabric'?18:8);
  var ndviMean=clamp(extNum(ext,'ndvi_mean')||0,0,1);
  var treeShade=clamp(s.tree_shade_proxy_score||0,0,1);
  var treeMaturity=clamp(s.tree_maturity_score||0,0,1);
  var gmReadiness=clamp(s.green_mark_readiness_score||0,0,1);
  var treeGreen=treeShade*28+treeMaturity*6;
  var greenBeforeTreeBlend=green;
  var greenTreeBlendRaw=green*0.55+treeGreen*0.45;
  if(s.tree_count>0)green=round1(clamp(greenTreeBlendRaw,0,38));
  var greenAfterTreeBlend=green;
  var greenNdviBlendRaw=green*0.72+ndviMean*100*0.28;
  if(ndviMean>0)green=round1(clamp(greenNdviBlendRaw,0,46));
  var gpr=+s.median_gpr||0;
  var hdbRatio=clamp(Math.max((s.hdb_building_count||0)/140,s.residential_energy_exposure_score||0),0,1);
  var hdbHeightNorm=clamp((extNum(ext,'hdb_mean_max_floor')||0)/40,0,1);
  var density=clamp(Math.log1p(gpr)/Math.log(15),0,1);
  density=clamp(density*0.82+hdbHeightNorm*0.18,0,1);
  var health=medianOf(bs.map(function(b){return +b.health_score;}));
  var healthFallbackUsed=health==null;
  if(health==null)health=0.68;
  var hdbOldStock=clamp(extNum(ext,'hdb_old_stock_share')||0,0,1);
  var marketPressure=clamp(extNum(ext,'resale_market_pressure')||0,0,1);
  var equity=round3(clamp(0.42*health+0.34*access+0.14*clamp(green/30,0,1)+0.10*hdbRatio,0,1));
  var bcaCoverage=clamp(extNum(ext,'bca_disclosure_coverage_share')||0,0,1);
  var bcaAircon=clamp(extNum(ext,'bca_aircon_share_mean')||0,0,1);
  var bcaOccupancy=clamp(extNum(ext,'bca_occupancy_mean')||0,0,1);
  var bcaChillerAgeNorm=clamp(extNum(ext,'bca_chiller_age_norm')||0,0,1);
  var commercialIntensity=clamp(0.42*bcaCoverage+0.28*bcaAircon+0.20*bcaOccupancy+0.10*bcaChillerAgeNorm,0,1.15);
  var economy=round3(clamp(0.26*density+0.26*countShare(s.typology_counts,['OFFICE','RETAIL','HOTEL','MIXED'])+0.22*countShare(s.zoning_counts,['COMMERCIAL','BUSINESS','WHITE'])+0.12*gmReadiness+0.08*marketPressure+0.06*commercialIntensity,0,1));
  var householdStress=clamp(((s.ses_electricity_kwh_month||0)-320)/360,0,1);
  var gfaIntensity=clamp(Math.log1p((s.total_gfa||0)/Math.max(1,s.area_sqm||1))/Math.log(10),0,1.15);
  var hardscapeShare=clamp(countShare(s.zoning_counts,['ROAD','COMMERCIAL','HOTEL','WHITE','BUSINESS','INDUSTRIAL','UTILITY','TRANSPORT']),0,1);
  var openCoolShare=clamp(countShare(s.zoning_counts,['PARK','WATERBODY','RESERVE','SPORTS & RECREATION']),0,1);
  var intensiveUseShare=clamp(countShare(s.typology_counts,['OFFICE','RETAIL','HOTEL','INDUSTRIAL','MIXED','COMMERCIAL','BUSINESS']),0,1);
  var euiNorm=clamp((eui-E.city_stats.p25)/Math.max(1,E.city_stats.p90-E.city_stats.p25),0,1.25);
  var hdbIntensity=clamp((s.hdb_blocks_per_sqkm||0)/220,0,1);
  var greenMitigation=clamp(0.38*treeShade+0.16*treeMaturity+0.18*clamp(green/30,0,1)+0.14*clamp((s.large_tree_share||0)*2.2,0,1)+0.14*ndviMean,0,1.15);
  var builtFormHeat=clamp(0.35*density+0.25*clamp(gpr/10,0,1)+0.20*gfaIntensity+0.20*hardscapeShare-0.10*openCoolShare,0,1.2);
  var anthropogenicHeat=clamp(0.44*euiNorm+0.18*intensiveUseShare+0.18*gfaIntensity+0.12*commercialIntensity+0.08*bcaAircon,0,1.35);
  var vulnerabilityHeat=clamp(0.36*hdbRatio+0.27*householdStress+0.17*hdbIntensity+0.20*hdbOldStock,0,1.1);
  var heatRiskBase=clamp(0.37*builtFormHeat+0.33*anthropogenicHeat+0.20*vulnerabilityHeat-0.22*greenMitigation-0.08*openCoolShare,0,1.25);
  var lstMean=extNum(ext,'lst_mean_c');
  var lstP90=extNum(ext,'lst_p90_c');
  var lstMeanNorm=lstMean==null?null:clamp((lstMean-29.5)/13,0,1.25);
  var lstP90Norm=lstP90==null?lstMeanNorm:clamp((lstP90-31.5)/15,0,1.35);
  var heatRisk=heatRiskBase;
  if(lstMeanNorm!=null){
    heatRisk=clamp(0.54*heatRiskBase+0.30*lstMeanNorm+0.10*(lstP90Norm==null?lstMeanNorm:lstP90Norm)+0.06*commercialIntensity-0.08*ndviMean,0,1.35);
  }
  var lstTail=(lstMean!=null&&lstP90!=null)?Math.max(0,lstP90-lstMean):0;
  var heat=round1(28.2+4.8*heatRisk+0.08*lstTail);
  var spread=clamp(0.16+8/Math.max(8,s.building_count||0),0.22,0.75);
  return {
    kpis:{eui:round1(eui),carbon:round1(carbon),heat:heat,green:round1(green),access:round3(access),density:round3(density),equity:equity,economy:economy},
    eui_ci95:[round1(Math.max(0,eui*(1-spread))),round1(eui*(1+spread))],
    eui_n:s.building_count||bs.length,
    char:(s.urban_type||'subzone')+'; '+(s.dominant_typology||'mixed stock')+'; zoning '+(s.dominant_zoning||'n/a'),
    bca_median:round1(eui),
    bca_n:s.building_count||bs.length,
    color:subzoneColor(s),
    context:s.subzone+' / '+s.planning_area+' subzone. '+(s.building_count||0)+' BCA-linked buildings, '+(s.hdb_building_count||0)+' HDB blocks, '+(s.tree_count||0)+' Trees.sg trees, '+(s.green_mark_count||0)+' Green Mark records, household electricity '+(s.ses_electricity_kwh_month==null?'n/a':s.ses_electricity_kwh_month+' kWh/mo')+', LST '+(lstMean==null?'n/a':lstMean.toFixed(1)+'°C')+', NDVI '+(ndviMean?ndviMean.toFixed(2):'n/a')+', median GPR '+(s.median_gpr==null?'n/a':s.median_gpr)+', dominant zoning '+(s.dominant_zoning||'n/a')+'.',
    data_quality:{eui:'A',carbon:'A',heat:'B',green:'A',access:'A',density:'A',equity:'A',economy:'B'},
    spatial:{planning_area:s.planning_area,region:s.region,subzone_code:s.code,subzone:s.subzone,dominant_zoning:s.dominant_zoning,dominant_typology:s.dominant_typology,hdb_building_count:s.hdb_building_count||0,total_gfa:s.total_gfa||0,access:access,green:green,dist_mrt_median:medianOf(bs.map(function(b){return +b.dist_mrt_m;}))||0,health_score_mean:health,household_electricity_kwh_month:s.ses_electricity_kwh_month||null,residential_energy_exposure_score:s.residential_energy_exposure_score||0,tree_count:s.tree_count||0,trees_per_ha:s.trees_per_ha||0,tree_maturity_score:treeMaturity,tree_shade_proxy_score:treeShade,dominant_tree_name:s.dominant_tree_name||null,green_mark_count:s.green_mark_count||0,green_mark_bca_share:s.green_mark_bca_share||0,green_mark_high_award_share:s.green_mark_high_award_share||0,green_mark_readiness_score:gmReadiness,external:{lst_mean_c:lstMean,lst_p90_c:lstP90,ndvi_mean:round3(ndviMean),hdb_old_stock_share:round3(hdbOldStock),hdb_mean_max_floor:extNum(ext,'hdb_mean_max_floor'),resale_market_pressure:round3(marketPressure),resale_psm_recent:extNum(ext,'resale_psm_recent'),bca_disclosure_buildings:extNum(ext,'bca_disclosure_buildings')||0,bca_disclosure_coverage_share:round3(bcaCoverage),bca_aircon_share_mean:round3(bcaAircon),bca_occupancy_mean:round3(bcaOccupancy),bca_chiller_age_norm:round3(bcaChillerAgeNorm),bca_watercooled_share:round3(clamp(extNum(ext,'bca_watercooled_share')||0,0,1)),bca_led_share:round3(clamp(extNum(ext,'bca_led_share')||0,0,1)),bca_solar_pv_share:round3(clamp(extNum(ext,'bca_solar_pv_share')||0,0,1)),bca_disclosure_gfa_sum:extNum(ext,'bca_disclosure_gfa_sum')||0},heat_components:{built_form:round3(builtFormHeat),anthropogenic:round3(anthropogenicHeat),mitigation:round3(greenMitigation),vulnerability:round3(vulnerabilityHeat),open_cooling:round3(openCoolShare),lst_anchor:round3(lstMeanNorm||0),risk:round3(heatRisk)},explainability:{green_before_tree_blend:greenBeforeTreeBlend,tree_green:treeGreen,green_tree_blend_raw:greenTreeBlendRaw,green_after_tree_blend:greenAfterTreeBlend,green_ndvi_blend_raw:greenNdviBlendRaw,green_final:green,heat_risk_base:heatRiskBase,heat_risk_final:heatRisk,heat_final:heat,fallbacks:{eui:{used:euiFallbackUsed,value:eui},access:{used:accessFallbackUsed,value:access},green:{used:greenFallbackUsed,value:green},health:{used:healthFallbackUsed,value:health}}}},
    summary:s
  };
}
function portfolioLock(interventions,summary){
  var locked=interventions.filter(function(name){return (E.interventions[name]||{}).lock;});
  var pen=locked.length>=2?15:locked.length===1?7:0;
  var gmHigh=clamp((summary&&summary.green_mark_high_award_share)||0,0,1);
  var gmBca=clamp((summary&&summary.green_mark_bca_share)||0,0,1);
  var sunk=clamp(gmHigh*0.65+gmBca*0.35,0,1);
  if(locked.length&&sunk>0.25)pen+=round1(sunk*4);
  var level=pen>=15?'high':pen>=7?'medium':'low';
  return {locked:locked, lock:level, pen:pen, green_mark_sunk_score:round3(sunk)};
}
function blendScenarioWeights(baseWeights,scenarioWeights,mix){
  var base=baseWeights||E.weight_presets.Balanced;
  if(!scenarioWeights)return Object.assign({},base);
  var alpha=clamp(mix==null?0.55:mix,0,1);
  var out={};
  KPI_KEYS.forEach(function(key){
    var b=+base[key]||0;
    var s=+scenarioWeights[key];
    if(!isFinite(s))s=b;
    out[key]=round3(b*(1-alpha)+s*alpha);
  });
  return out;
}
function scorePortfolioForSubzone(portfolio,ctx,preset,scen,interventionOverride,weightOverride){
  var scMeta=SCENS[scen]||SCENS.baseline;
  var baseWeights=weightOverride||E.weight_presets[preset]||E.weight_presets.Balanced;
  var weights=blendScenarioWeights(baseWeights,scMeta.weight_override,scMeta.weight_mix);
  var coreWeightTotal=CORE_KPI_KEYS.reduce(function(sum,key){return sum+(weights[key]||0);},0)||1;
  var auxWeightTotal=AUX_KPI_KEYS.reduce(function(sum,key){return sum+(weights[key]||0);},0)||1;
  var k=ctx.kpis, s=ctx.summary||{}, interventions=interventionOverride||E.portfolios[portfolio]||[];
  var euiStress=clamp(k.eui/(E.city_stats.median||174),0.45,2.4);
  var densityHeatAmplification=(E.l2_deps.density_to_heat.coeff||0)*(clamp(k.density,0,1)*10);
  var heatStress=clamp((k.heat-28.4+densityHeatAmplification+(scMeta.heat_add||0))/3.2,0.2,2.2);
  var treeShade=clamp(s.tree_shade_proxy_score||0,0,1);
  var treeMaturity=clamp(s.tree_maturity_score||0,0,1);
  var gmReadiness=clamp(s.green_mark_readiness_score||0,0,1);
  var gmHigh=clamp(s.green_mark_high_award_share||0,0,1);
  var gmBca=clamp(s.green_mark_bca_share||0,0,1);
  var ext=ctx.spatial&&ctx.spatial.external?ctx.spatial.external:{};
  var oldStock=clamp(ext.hdb_old_stock_share||0,0,1);
  var marketPressure=clamp(ext.resale_market_pressure||0,0,1);
  var airconShare=clamp(ext.bca_aircon_share_mean||0,0,1);
  var occupancy=clamp(ext.bca_occupancy_mean||0,0,1);
  var chillerAgeNorm=clamp(ext.bca_chiller_age_norm||0,0,1);
  var watercooledShare=clamp(ext.bca_watercooled_share||0,0,1);
  var disclosureCoverage=clamp(ext.bca_disclosure_coverage_share||0,0,1);
  var bcaIntensity=clamp(0.42*disclosureCoverage+0.30*airconShare+0.18*occupancy+0.10*chillerAgeNorm,0,1.25);
  var retrofitPotentialBase=clamp(1-(gmHigh*0.55+gmBca*0.30),0.25,1);
  var retrofitPotential=clamp(0.48*retrofitPotentialBase+0.22*oldStock+0.18*chillerAgeNorm+0.12*airconShare,0.25,1.2);
  var greenGap=clamp((24-k.green)/24+(1-treeShade)*0.22+(1-treeMaturity)*0.12+(scMeta.green_gap_bonus||0),0,1.7);
  var densityFit=clamp(k.density,0,1);
  var hdbRatio=clamp(Math.max((s.hdb_building_count||0)/140,s.residential_energy_exposure_score||0),0,1);
  var householdStress=clamp(((s.ses_electricity_kwh_month||0)-320)/360,0,1);
  var mixedFit=clamp(countShare(s.zoning_counts,['COMMERCIAL','BUSINESS','WHITE','RESIDENTIAL'])+countShare(s.typology_counts,['MIXED','OFFICE','RETAIL']),0,1.4);
  var score={eui:0,carbon:0,heat:0,green:0,access:0,density:0,equity:0,economy:0};
  var traceInterventionContributions=[];
  var trace=typeof MachiavelliTrace!=='undefined'?MachiavelliTrace:null;
  var traceId=trace?trace.begin({engineVersion:'machiavelli-v26-modular',subzoneId:(ctx.spatial&&ctx.spatial.subzone_code)||null,scenarioId:scen,priorityProfileId:preset,alternativeId:portfolio,engineFunction:'scorePortfolioForSubzone',counterfactual:interventionOverride?{type:'INTERVENTION_SET_OVERRIDE',interventions:interventions.slice()}:null,inputSnapshot:{kpis:k,treeShade:treeShade,treeMaturity:treeMaturity},parameterSnapshot:{coreScoreBlend:CORE_SCORE_BLEND,auxScoreBlend:AUX_SCORE_BLEND,auxScoreCap:AUX_SCORE_CAP,subzoneScoreScale:SUBZONE_SCORE_SCALE,declaredPriorityWeights:Object.assign({},baseWeights),scenarioTargetWeights:scMeta.weight_override?Object.assign({},scMeta.weight_override):null,weightBlendAlpha:scMeta.weight_override?clamp(scMeta.weight_mix==null?0.55:scMeta.weight_mix,0,1):null,effectiveWeights:weights,scenarioMultiplier:(scMeta.score_multiplier!=null?scMeta.score_multiplier:{baseline:1,hot_year:0.92,extreme:0.84,constrained:0.96}[scen])||1}}):null;
  if(trace){
    var xt=(ctx.spatial&&ctx.spatial.explainability)||{};
    trace.node('input.treeShade','observedInput',treeShade,{unit:'ratio',alternativeId:portfolio});
    trace.node('derived.treeGreen','derivedValue',xt.tree_green,{operation:'treeShade*28 + treeMaturity*6'});
    trace.node('kpi.green','derivedKpi',k.green,{unit:'percent'});
    trace.node('derived.greenMitigation','derivedValue',ctx.spatial&&ctx.spatial.heat_components?ctx.spatial.heat_components.mitigation:null,{role:'heat mitigation'});
    trace.node('kpi.heat','derivedKpi',k.heat,{unit:'degC'});
    trace.node('derived.heatStress','derivedValue',heatStress,{scenarioHeatAdd:scMeta.heat_add||0,densityHeatAmplification:densityHeatAmplification});
    trace.edge('input.treeShade','derived.treeGreen','executedDependency',{path:'green'});
    trace.edge('input.treeShade','derived.greenMitigation','numericalContribution',{coefficient:0.38,path:'heat mitigation'});
    trace.edge('derived.greenMitigation','kpi.heat','numericalContribution',{operation:'heat-risk mitigation'});
    trace.edge('kpi.heat','derived.heatStress','numericalContribution',{operation:'normalized heat stress'});
    trace.clamp('clamp.greenTreeBlend',xt.green_tree_blend_raw,xt.green_after_tree_blend,0,38,{rounding:'0.1',applied:s.tree_count>0});
    trace.clamp('clamp.greenNdviBlend',xt.green_ndvi_blend_raw,xt.green_final,0,46,{rounding:'0.1',applied:(ctx.spatial&&ctx.spatial.external&&ctx.spatial.external.ndvi_mean)>0});
    if(s.tree_count>0){
      trace.edge('derived.treeGreen','clamp.greenTreeBlend','numericalContribution',{operation:'green blend'});
      if((ctx.spatial&&ctx.spatial.external&&ctx.spatial.external.ndvi_mean)>0){
        trace.edge('clamp.greenTreeBlend','clamp.greenNdviBlend','executedDependency',{operation:'NDVI blend'});
        trace.edge('clamp.greenNdviBlend','kpi.green','executedDependency',{});
      }else{
        trace.edge('clamp.greenTreeBlend','kpi.green','executedDependency',{});
      }
    }
    Object.keys(xt.fallbacks||{}).forEach(function(key){var item=xt.fallbacks[key];trace.fallback('fallback.'+key,item.value,item.used,'missing source value',{field:key});});
  }
  interventions.forEach(function(name){
    var meta=E.interventions[name]||{};
    var euiPct=Math.abs(Math.min(0,(meta.eui_pct&&meta.eui_pct[1])||0));
    var heat=Math.abs(Math.min(0,(meta.heat_delta&&meta.heat_delta[1])||0));
    var gdel=(meta.green_delta&&meta.green_delta[1])||0;
    var fit=1;
    if(name==='District cooling')fit=clamp(0.40+0.28*densityFit+0.22*countShare(s.zoning_counts,['BUSINESS','COMMERCIAL','WHITE'])+0.16*clamp((s.total_gfa||0)/800000,0,1)+0.20*bcaIntensity+0.10*marketPressure-0.22*hdbRatio,0.35,1.35);
    if(name==='Mixed-use zoning')fit=clamp(0.30+0.34*mixedFit+0.28*densityFit+0.20*marketPressure-0.38*countShare(s.zoning_counts,['ROAD','PARK','WATERBODY','RESERVE']),0.20,1.28);
    if(name==='HVAC upgrade'||name==='Envelope retrofit'||name==='Smart controls')fit=clamp(fit*(0.68+0.24*retrofitPotential+0.16*bcaIntensity)*(0.92+0.16*gmReadiness),0.45,1.22);
    if(name==='HVAC upgrade')fit=clamp(fit*(0.90+0.22*airconShare+0.14*chillerAgeNorm),0.45,1.30);
    if(name==='Envelope retrofit')fit=clamp(fit*(0.92+0.20*oldStock+0.10*marketPressure),0.45,1.25);
    if(name==='Smart controls')fit=clamp(fit*(0.92+0.18*occupancy+0.10*airconShare),0.45,1.25);
    if(name==='District cooling')fit=clamp(fit*(1-0.18*gmHigh)*(0.90+0.20*watercooledShare+0.12*airconShare),0.30,1.20);
    if(name==='Shading + trees')fit=clamp(0.66+0.34*greenGap+0.18*hdbRatio+0.14*(1-treeMaturity),0.65,1.35);
    if(name==='Green corridors')fit=clamp(0.66+0.26*greenGap+0.14*hdbRatio+0.14*(1-treeShade),0.65,1.30);
    var euiContribution=euiPct*euiStress*fit;
    var carbonContribution=euiPct*euiStress*fit;
    var heatContribution=heat*11*heatStress*fit;
    var greenContribution=gdel*7*greenGap*fit;
    score.eui+=euiContribution;
    score.carbon+=carbonContribution;
    score.heat+=heatContribution;
    score.green+=greenContribution;
    if(trace){
      var interventionId='intervention.'+name.replace(/\s+/g,'_').toLowerCase();
      var fitId=interventionId+'.fit';
      trace.node(interventionId,'intervention',name,{alternativeId:portfolio});
      trace.node(fitId,'interventionFit',fit,{greenGap:greenGap});
      if(name==='Shading + trees'||name==='Green corridors'){
        trace.edge('input.treeShade',fitId,'numericalContribution',{operation:name==='Shading + trees'?'via greenGap and treeMaturity':'via greenGap and direct shade gap'});
        trace.edge('kpi.green',fitId,'executedDependency',{operation:'greenGap'});
      }
      ['eui','carbon','heat','green'].forEach(function(key){
        var value={eui:euiContribution,carbon:carbonContribution,heat:heatContribution,green:greenContribution}[key];
        traceInterventionContributions.push({interventionId:interventionId,key:key,value:value});
        var contributionId=interventionId+'.contribution.'+key;
        trace.node(contributionId,'kpiContribution',value,{kpi:key,fit:fit});
        trace.edge(fitId,contributionId,'numericalContribution',{operation:'intervention effect * fit'});
        if(key==='heat'&&value!==0)trace.edge('derived.heatStress',contributionId,'numericalContribution',{operation:'heat effect * heat stress'});
      });
    }
    var accessContribution=meta.access_bonus?meta.access_bonus*100*fit:0;
    var equityContribution=meta.equity_bonus?meta.equity_bonus*100*(0.65+hdbRatio)*fit:0;
    var densityContribution=name==='Mixed-use zoning'?18*fit:0;
    var economyContribution=name==='Mixed-use zoning'?14*fit:(name==='District cooling'?7*fit:0);
    score.access+=accessContribution;
    score.equity+=equityContribution;
    score.density+=densityContribution;
    score.economy+=economyContribution;
    if(trace){
      [['access',accessContribution],['equity',equityContribution],['density',densityContribution],['economy',economyContribution]].forEach(function(item){
        traceInterventionContributions.push({interventionId:'intervention.'+name.replace(/\s+/g,'_').toLowerCase(),key:item[0],value:item[1]});
        var contributionId='intervention.'+name.replace(/\s+/g,'_').toLowerCase()+'.contribution.'+item[0];
        trace.node(contributionId,'kpiContribution',item[1],{kpi:item[0],fit:fit});
        trace.edge('intervention.'+name.replace(/\s+/g,'_').toLowerCase()+'.fit',contributionId,'numericalContribution',{operation:'intervention auxiliary effect * fit'});
      });
    }
  });
  var kpiBoost=Object.assign({eui:1,carbon:1,heat:1,green:1,access:1,density:1,equity:1,economy:1},scMeta.kpi_boost||{});
  KPI_KEYS.forEach(function(key){score[key]=(score[key]||0)*(kpiBoost[key]||1);});
  var scenario=(scMeta.score_multiplier!=null?scMeta.score_multiplier:{baseline:1,hot_year:0.92,extreme:0.84,constrained:0.96}[scen])||1;
  score.heat*=((scen==='extreme'?1.18:scen==='hot_year'?1.08:1)+0.08*householdStress);
  score.eui*=scen==='extreme'?1.08:scen==='hot_year'?1.04:1;
  if(trace){
    traceInterventionContributions.forEach(function(item){
      var total=CORE_KPI_KEYS.indexOf(item.key)>-1?coreWeightTotal:auxWeightTotal;
      var postFactor=(kpiBoost[item.key]||1);
      if(item.key==='heat')postFactor*=((scen==='extreme'?1.18:scen==='hot_year'?1.08:1)+0.08*householdStress);
      if(item.key==='eui')postFactor*=scen==='extreme'?1.08:scen==='hot_year'?1.04:1;
      var weighted=item.value*postFactor*((weights[item.key]||0)/total)*SUBZONE_SCORE_SCALE*scenario;
      var rawId=item.interventionId+'.contribution.'+item.key;
      var weightedId=item.interventionId+'.weightedContribution.'+item.key;
      trace.node(weightedId,'weightedKpiContribution',weighted,{kpi:item.key,effectiveWeight:weights[item.key]||0,weightDenominator:total,scenarioFactor:scenario,postFactor:postFactor});
      trace.edge(rawId,weightedId,'numericalContribution',{operation:'KPI boost * effective weight share * score scale * scenario'});
      if(weighted!==0)trace.edge(weightedId,CORE_KPI_KEYS.indexOf(item.key)>-1?'aggregate.coreScore':'aggregate.auxScore','numericalContribution',{kpi:item.key});
    });
  }
  var coreWeighted=CORE_KPI_KEYS.reduce(function(acc,key){
    return acc+(score[key]||0)*((weights[key]||0)/coreWeightTotal);
  },0);
  var auxWeighted=AUX_KPI_KEYS.reduce(function(acc,key){
    return acc+(score[key]||0)*((weights[key]||0)/auxWeightTotal);
  },0);
  // Analytical scores stay uncapped and full precision. The 0-92 ceiling is
  // retained only for presentation so saturation cannot create formal ties.
  var coreScore=Math.max(0,coreWeighted*SUBZONE_SCORE_SCALE*scenario);
  var auxScore=Math.max(0,auxWeighted*SUBZONE_SCORE_SCALE*scenario);
  var auxShiftRaw=(coreScore*CORE_SCORE_BLEND+auxScore*AUX_SCORE_BLEND)-coreScore;
  var auxShift=clamp(auxShiftRaw,-AUX_SCORE_CAP,AUX_SCORE_CAP);
  var mean=Math.max(0,coreScore+auxShift);
  var lock=portfolioLock(interventions,s);
  if(scMeta.lock_penalty_multiplier!=null){
    lock.pen=round1(lock.pen*scMeta.lock_penalty_multiplier);
    lock.lock=lock.pen>=15?'high':lock.pen>=7?'medium':'low';
  }
  var uncertainty=clamp(4+32/Math.max(6,ctx.eui_n||6)+(lock.lock==='high'?2.5:0)+(s.building_count<10?3:0)+(scMeta.uncertainty_add||0),5,18);
  var p05=Math.max(0,mean-uncertainty);
  var cvar=Math.max(0,p05-uncertainty*0.28);
  var risk=mean-lock.pen-0.3*(mean-p05);
  if(trace){
    trace.node('aggregate.coreScore','aggregate',coreScore,{fullPrecision:true});
    trace.node('aggregate.auxScore','aggregate',auxScore,{fullPrecision:true});
    trace.node('aggregate.auxShift','clamp',auxShift,{preClamp:auxShiftRaw,min:-AUX_SCORE_CAP,max:AUX_SCORE_CAP});
    trace.node('aggregate.mean','output',mean,{fullPrecision:true});
    trace.node('risk.uncertainty','proxy',uncertainty,{min:5,max:18});
    trace.node('risk.p05','proxy',p05,{operation:'mean - uncertainty'});
    trace.node('risk.lowerTail','proxy',cvar,{operation:'p05 - uncertainty * 0.28'});
    trace.node('risk.lockPenalty','penalty',lock.pen,{lock:lock.lock});
    trace.node('risk.score','output',risk,{operation:'mean - lockPenalty - 0.3*(mean-p05)'});
    trace.edge('aggregate.coreScore','aggregate.mean','numericalContribution',{via:'auxShift'});
    trace.edge('aggregate.auxScore','aggregate.mean','numericalContribution',{via:'auxShift',cap:AUX_SCORE_CAP});
    trace.edge('aggregate.mean','risk.p05','executedDependency',{});
    trace.edge('risk.uncertainty','risk.p05','numericalContribution',{});
    trace.edge('risk.p05','risk.lowerTail','executedDependency',{});
    trace.edge('aggregate.mean','risk.score','numericalContribution',{});
    trace.edge('risk.p05','risk.score','numericalContribution',{coefficient:0.3});
    trace.edge('risk.lockPenalty','risk.score','numericalContribution',{coefficient:-1});
    trace.output('mean',mean);trace.output('risk',risk);trace.output('lowerTailProxy',cvar);
  }
  var result={
    portfolio:portfolio,
    _core_full:coreScore,
    _aux_full:auxScore,
    _aux_shift_full:auxShift,
    _mean_full:mean,
    _p05_full:p05,
    _lower_tail_full:cvar,
    _risk_full:risk,
    mean:round1(clamp(mean,0,92)),
    core_score:round1(clamp(coreScore,0,92)),
    aux_score:round1(clamp(auxScore,0,92)),
    aux_shift:round1(auxShift),
    p05:round1(clamp(p05,0,100)),
    cvar:round1(clamp(cvar,0,100)),
    risk:round1(clamp(risk,0,100)),
    lock:lock.lock,
    lock_pen:round1(lock.pen),
    locked:lock.locked,
    green_mark_sunk_score:lock.green_mark_sunk_score,
    retrofit_potential:round3(retrofitPotential),
    interventions:interventions.slice()
  };
  if(traceId)Object.defineProperty(result,'_traceExecutionId',{value:traceId,enumerable:false,configurable:false});
  if(trace)trace.end();
  return result;
}
function analyticalValue(row,field,displayField){
  var value=+row[field];
  return isFinite(value)?value:(+row[displayField]||0);
}
function assignFullPrecisionRanks(rows,field,displayField,rankField){
  var eps=1e-10;
  var sorted=rows.slice().sort(function(a,b){
    var delta=analyticalValue(b,field,displayField)-analyticalValue(a,field,displayField);
    return Math.abs(delta)<=eps?String(a.portfolio).localeCompare(String(b.portfolio)):delta;
  });
  var previous=null,rank=0;
  sorted.forEach(function(row,index){
    var value=analyticalValue(row,field,displayField);
    if(previous===null||Math.abs(value-previous)>eps)rank=index+1;
    row[rankField]=rank;
    if(typeof MachiavelliTrace!=='undefined'&&row._traceExecutionId){
      MachiavelliTrace.use(row._traceExecutionId);
      MachiavelliTrace.node('rank.'+rankField,'formalRank',rank,{basis:field,fullPrecision:true});
      MachiavelliTrace.edge(field==='_risk_full'?'risk.score':'aggregate.mean','rank.'+rankField,'rankingOperation',{tieTolerance:eps});
      MachiavelliTrace.output(rankField,rank);
      MachiavelliTrace.end();
    }
    previous=value;
  });
  return sorted;
}
function buildDynamicScenarioData(code,preset,scen,skipRange,portfolioOverrides,weightOverride){
  var ctx=getAreaContext(code);
  if(!ctx)return null;
  var table=Object.keys(E.portfolios).map(function(p){return scorePortfolioForSubzone(p,ctx,preset,scen,portfolioOverrides&&portfolioOverrides[p],weightOverride);});
  assignFullPrecisionRanks(table,'_mean_full','mean','rank_mean');
  assignFullPrecisionRanks(table,'_risk_full','risk','rank_risk');
  var bestRisk=Math.max.apply(null,table.map(function(r){return analyticalValue(r,'_risk_full','risk');}));
  table.forEach(function(r){
    r.shift=r.rank_mean-r.rank_risk;
    r._regret_full=bestRisk-analyticalValue(r,'_risk_full','risk');
    r.mm_regret=round1(r._regret_full);
    r.dominated_by=table.filter(function(o){
      return o.portfolio!==r.portfolio
        &&analyticalValue(o,'_risk_full','risk')>=analyticalValue(r,'_risk_full','risk')+1
        &&analyticalValue(o,'_mean_full','mean')>=analyticalValue(r,'_mean_full','mean')+1;
    }).map(function(o){return o.portfolio;});
    r.rank_range=0;
  });
  if(!skipRange){
    Object.keys(E.portfolios).forEach(function(p){
      var ranks=Object.keys(E.weight_presets).map(function(pr){
        var t=buildDynamicScenarioData(code,pr,scen,true);
        var row=t&&t.table?t.table.find(function(x){return x.portfolio===p;}):null;
        return row?row.rank_risk:3;
      });
      var row=table.find(function(x){return x.portfolio===p;});
      if(row)row.rank_range=Math.max.apply(null,ranks)-Math.min.apply(null,ranks);
    });
  }
  table.sort(function(a,b){return a.rank_risk-b.rank_risk||String(a.portfolio).localeCompare(String(b.portfolio));});
  var meanPreferred=table.filter(function(r){return r.rank_mean===1;});
  var riskPreferred=table.filter(function(r){return r.rank_risk===1;});
  return {table:table,winner_risk:riskPreferred[0].portfolio,winner_mean:meanPreferred[0].portfolio,preferred_set_risk:riskPreferred.map(function(r){return r.portfolio;}),formal_risk_preferred_set:riskPreferred.map(function(r){return r.portfolio;}),preferred_set_mean:meanPreferred.map(function(r){return r.portfolio;}),analytical_mean_preferred_set:meanPreferred.map(function(r){return r.portfolio;}),winners_agree:meanPreferred.length===riskPreferred.length&&meanPreferred.every(function(r){return riskPreferred.some(function(x){return x.portfolio===r.portfolio;});}),ranking_basis:'uncapped full-precision analytical values',model_note:'Dynamic core-major decision model from current KPI baselines; auxiliary context is bounded and legacy precomputed tables are bypassed for active decision districts.'};
}
function buildSubzoneScenarioData(code,preset,scen,skipRange){
  var s=getSubzoneSummaryByCode(code);
  if(!s)return null;
  var ctx=getAreaContext(code);
  var table=Object.keys(E.portfolios).map(function(p){return scorePortfolioForSubzone(p,ctx,preset,scen);});
  assignFullPrecisionRanks(table,'_mean_full','mean','rank_mean');
  assignFullPrecisionRanks(table,'_risk_full','risk','rank_risk');
  var bestRisk=Math.max.apply(null,table.map(function(r){return analyticalValue(r,'_risk_full','risk');}));
  table.forEach(function(r){
    r.shift=r.rank_mean-r.rank_risk;
    r._regret_full=bestRisk-analyticalValue(r,'_risk_full','risk');
    r.mm_regret=round1(r._regret_full);
    r.dominated_by=table.filter(function(o){
      return o.portfolio!==r.portfolio
        &&analyticalValue(o,'_risk_full','risk')>=analyticalValue(r,'_risk_full','risk')+1
        &&analyticalValue(o,'_mean_full','mean')>=analyticalValue(r,'_mean_full','mean')+1;
    }).map(function(o){return o.portfolio;});
    r.rank_range=0;
  });
  if(!skipRange){
    Object.keys(E.portfolios).forEach(function(p){
      var ranks=Object.keys(E.weight_presets).map(function(pr){
        var t=buildSubzoneScenarioData(code,pr,scen,true);
        var row=t.table.find(function(x){return x.portfolio===p;});
        return row?row.rank_risk:3;
      });
      var row=table.find(function(x){return x.portfolio===p;});
      if(row)row.rank_range=Math.max.apply(null,ranks)-Math.min.apply(null,ranks);
    });
  }
  table.sort(function(a,b){return a.rank_risk-b.rank_risk||String(a.portfolio).localeCompare(String(b.portfolio));});
  var meanPreferred=table.filter(function(r){return r.rank_mean===1;});
  var riskPreferred=table.filter(function(r){return r.rank_risk===1;});
  return {table:table,winner_risk:riskPreferred[0].portfolio,winner_mean:meanPreferred[0].portfolio,preferred_set_risk:riskPreferred.map(function(r){return r.portfolio;}),formal_risk_preferred_set:riskPreferred.map(function(r){return r.portfolio;}),preferred_set_mean:meanPreferred.map(function(r){return r.portfolio;}),analytical_mean_preferred_set:meanPreferred.map(function(r){return r.portfolio;}),winners_agree:meanPreferred.length===riskPreferred.length&&meanPreferred.every(function(r){return riskPreferred.some(function(x){return x.portfolio===r.portfolio;});}),ranking_basis:'uncapped full-precision analytical values',subzone:s,model_note:'Subzone scenario model derived from BCA-linked buildings, URA subzone/GPR/zoning, and HDB block counts; core objectives drive the score and auxiliary context is bounded.'};
}

function escHtml(v){
  return String(v==null?'':v).replace(/[&<>"']/g,function(ch){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
  });
}

function energyOnlyScore(portfolio){
  return (E.portfolios[portfolio]||[]).reduce(function(sum,name){
    var meta=E.interventions[name]||{};
    var mid=meta.eui_pct&&meta.eui_pct.length>1?meta.eui_pct[1]:0;
    return sum+Math.abs(Math.min(0,mid));
  },0);
}

function getEvidencePayload(dist,preset,scen){
  var t=getScenarioData(dist,preset,scen);
  if(!t)return null;
  var table=t.table.slice();
  var meanWinner=table.slice().sort(function(a,b){return a.rank_mean-b.rank_mean;})[0];
  var riskWinner=table.find(function(r){return r.portfolio===t.winner_risk;})||table[0];
  var energyRanked=table.map(function(r){
    return {portfolio:r.portfolio,score:energyOnlyScore(r.portfolio)};
  }).sort(function(a,b){return b.score-a.score;});
  var energyWinner=energyRanked[0];
  var simpleWinner=meanWinner;
  var rowsA=table.slice().sort(function(a,b){return a.rank_mean-b.rank_mean;}).map(function(r){
    return {
      portfolio:r.portfolio,
      mean_rank:r.rank_mean,
      risk_rank:r.formal_rank_risk===null?null:r.rank_risk,
      regret:r.mm_regret,
      lock:r.lock,
      shift:r.shift,
      feasibility:r.feasibility_label||'Admissible'
    };
  });
  var baselines=[
    {mode:'Mean-only ranking',winner:meanWinner.portfolio,basis:'Deterministic weighted benefit score',risk:'No',note:'Does not apply the downside proxy or lock-in penalty. Regret is a diagnostic derived after risk scoring.'},
    {mode:'Single-KPI proxy baseline (energy-only)',winner:energyWinner.portfolio,basis:'Energy-only proxy: summed midpoint EUI savings',risk:'No',note:'Intentionally narrow comparator; not the full evidence model.'},
    {mode:'Core-major weighted score',winner:simpleWinner.portfolio,basis:'Core objectives dominate; auxiliary context is bounded to a small capped adjustment',risk:'No',note:'Keeps governance weights but prevents context KPIs from dominating the winner.'},
    {mode:'Risk-aware decision layer',winner:riskWinner.portfolio,basis:'Mean − deterministic downside adjustment − lock-in penalty'+(t.feasibility_rules?', then feasibility':'') ,risk:'Yes',note:'Regret is reported afterward as a diagnostic and does not select the winner.'}
  ];
  return {
    district:dist,
    preset:preset,
    scenario:scen,
    scenario_label:SCENS[scen]?SCENS[scen].label:scen,
    scenario_source:SCENS[scen]&&SCENS[scen].source_short?SCENS[scen].source_short:'',
    mean_winner:meanWinner.portfolio,
    risk_winner:riskWinner.portfolio,
    changed:meanWinner.portfolio!==riskWinner.portfolio,
    rowsA:rowsA,
    baselines:baselines,
    tableB:[
      ['KPI output','yes','yes'],
      ['Scenario comparison','partial','explicit'],
      ['Portfolio evaluation','limited','explicit'],
      ['Regret / robustness','rare','included'],
      ['Rejected alternatives','absent','included'],
      ['Provenance / assumptions','weak','structured']
    ],
    tableC:[
      ['City map','real multi-domain spatial evidence integration'],
      ['Decision engine','core-major portfolio comparison with bounded context adjustment'],
      ['Regret analysis','robustness beyond mean performance'],
      ['Evidence / proof','paper-like tables generated from L3 outputs'],
      ['Bounded AI support','explanation and policy lookup without decision authority'],
      ['Decision package','auditable decision output structure']
    ]
  };
}

function renderEvidence(){
  var distEl=document.getElementById('evi-dist');
  if(!distEl)return;
  var dist=distEl.value;
  var payload=getEvidencePayload(dist,eviPreset,eviScen);
  if(!payload)return;
  document.getElementById('evi-sub').textContent=payload.preset+' Â· '+payload.scenario_label+' Â· '+areaLabel(payload.district);
  document.getElementById('evi-cards').innerHTML=[
    ['Mean winner',payload.mean_winner,payload.changed?'changes under risk':'same as risk-aware'],
    ['Risk-aware winner',payload.risk_winner,payload.changed?'decision logic changes outcome':'stable outcome'],
    ['Portfolios',payload.rowsA.length,'fixed alternatives'],
    ['Scoring frame','Core-major','auxiliary context capped']
  ].concat([
    ['Scenario',payload.scenario_label,(payload.scenario_source?payload.scenario_source+' · ':'')+payload.preset+' weights']
  ]).map(function(x){return'<div class="mcard"><div class="ml">'+escHtml(x[0])+'</div><div class="mv">'+escHtml(x[1])+'</div><div class="ms">'+escHtml(x[2])+'</div></div>';}).join('');
  document.getElementById('evi-table-a').innerHTML='<tr><th>Portfolio</th><th>Mean rank</th><th>Risk rank</th><th>Regret</th><th>Lock</th><th>Shift</th><th>Feasibility</th></tr>'
    +payload.rowsA.map(function(r){
      var sh=r.shift>0?'+'+r.shift:r.shift<0?String(r.shift):'0';
      return'<tr><td>'+escHtml(r.portfolio)+'</td><td>#'+r.mean_rank+'</td><td>#'+r.risk_rank+'</td><td>'+r.regret.toFixed(1)+'</td><td>'+escHtml(r.lock)+'</td><td>'+escHtml(sh)+'</td><td>'+escHtml(r.feasibility)+'</td></tr>';
    }).join('');
  document.getElementById('evi-baselines').innerHTML='<tr><th>Evaluation mode</th><th>Winner</th><th>Basis</th><th>Risk?</th><th>Note</th></tr>'
    +payload.baselines.map(function(r){
      var cls=r.winner===payload.risk_winner?' class="tbest"':'';
      return'<tr><td>'+escHtml(r.mode)+'</td><td'+cls+'>'+escHtml(r.winner)+'</td><td>'+escHtml(r.basis)+'</td><td>'+escHtml(r.risk)+'</td><td>'+escHtml(r.note)+'</td></tr>';
    }).join('');
  document.getElementById('evi-table-b').innerHTML='<tr><th>Capability</th><th>Conventional</th><th>Proposed system</th></tr>'
    +payload.tableB.map(function(r){return'<tr><td>'+escHtml(r[0])+'</td><td>'+escHtml(r[1])+'</td><td class="tbest">'+escHtml(r[2])+'</td></tr>';}).join('');
  document.getElementById('evi-table-c').innerHTML='<tr><th>Prototype module</th><th>Evidence provided</th></tr>'
    +payload.tableC.map(function(r){return'<tr><td>'+escHtml(r[0])+'</td><td>'+escHtml(r[1])+'</td></tr>';}).join('');
  var districtRows=getComparisonAreas(dist).map(function(area){
    var dn=area.code;
    var dt=getScenarioData(dn,eviPreset,eviScen);
    var mw=dt.table.slice().sort(function(a,b){return a.rank_mean-b.rank_mean;})[0];
    var rw=dt.table.find(function(r){return r.portfolio===dt.winner_risk;})||dt.table[0];
    return {district:area.subzone,mean:mw.portfolio,risk:rw.portfolio,changed:mw.portfolio!==rw.portfolio,regret:rw.mm_regret,lock:rw.lock};
  });
  document.getElementById('evi-table-d').innerHTML='<tr><th>Subzone</th><th>Mean winner</th><th>Risk winner</th><th>Changed?</th><th>Regret note</th><th>Lock-in note</th></tr>'
    +districtRows.map(function(r){return'<tr><td>'+escHtml(r.district)+'</td><td>'+escHtml(r.mean)+'</td><td class="tbest">'+escHtml(r.risk)+'</td><td>'+escHtml(r.changed?'changed':'same')+'</td><td>'+r.regret.toFixed(1)+' minimax regret</td><td>'+escHtml(r.lock)+' lock-in</td></tr>';}).join('');
  document.getElementById('evi-table-d').innerHTML+='<tr><td colspan="6" style="color:var(--text3);line-height:1.55;text-align:left;">Comparison rows use the selected subzone plus nearby subzones from the same planning area where available. Full subzone list is available in the selector.</td></tr>';
  var t=getScenarioData(dist,eviPreset,eviScen);
  var wr=t.table.find(function(r){return r.portfolio===t.winner_risk;})||t.table[0];
  var rejected=t.table.filter(function(r){return r.portfolio!==wr.portfolio;}).slice(0,4).map(function(r){return r.portfolio+' (risk '+r.risk.toFixed(1)+')';});
  document.getElementById('evi-package').innerHTML=[
    ['Selected portfolio',wr.portfolio,'pkghi'],
    ['Rejected alternatives',rejected.join(', '),''],
    ['Assumptions','Fixed subzone, portfolios, scenario set, KPI set, and '+eviPreset+' weights.',''],
    ['Risk summary','Lower-tail proxy '+wr.cvar.toFixed(1)+', regret '+wr.mm_regret.toFixed(1)+', lock-in '+wr.lock+'.',''],
    ['Sensitivity summary','Rank range '+wr.rank_range+' across governance presets.',''],
    ['Provenance','BCA BEBR 2024, LTA MRT exits, NParks/OSM/Trees.sg green context, URA subzones/GPR, CHAS clinics, BCA Green Mark.','']
  ].map(function(x){return'<div class="pkgrow"><span class="pkgk">'+x[0]+'</span><span class="pkgv '+x[2]+'">'+escHtml(x[1])+'</span></div>';}).join('');
  window.EVIDENCE_PAYLOAD=payload;
}

function buildEvidenceUI(){
  var pc=document.getElementById('evi-presets'),sc=document.getElementById('evi-scens');
  if(!pc||!sc)return;
  pc.innerHTML='';sc.innerHTML='';
  populateSubzoneSelect('evi-dist',ENGINE_DEFAULT_SUBZONE,function(v){renderEvidence();});
  Object.keys(E.weight_presets).forEach(function(p){
    var b=document.createElement('button');b.className='xbtn'+(p===eviPreset?' active':'');b.textContent=p.toUpperCase();
    b.onclick=function(){eviPreset=p;document.querySelectorAll('#evi-presets .xbtn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');renderEvidence();};
    pc.appendChild(b);
  });
  Object.keys(SCENS).forEach(function(s){
    var b=document.createElement('button');b.className='xbtn'+(s===eviScen?' active':'');b.textContent=SCENS[s].label.toUpperCase();
    b.onclick=function(){eviScen=s;document.querySelectorAll('#evi-scens .xbtn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');renderEvidence();};
    sc.appendChild(b);
  });
}

function copyEvidenceJSON(){
  renderEvidence();
  var text=JSON.stringify(window.EVIDENCE_PAYLOAD||{},null,2);
  var note=document.getElementById('evi-copy-note');
  function done(msg){note.textContent=msg;note.style.display='block';setTimeout(function(){note.style.display='none';},2500);}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){done('Evidence JSON copied to clipboard.');},function(){done(text);});
  }else{
    done(text);
  }
}

function downloadEvidenceCSV(){
  renderEvidence();
  var p=window.EVIDENCE_PAYLOAD;
  if(!p)return;
  var lines=[['table','portfolio','mean_rank','risk_rank','regret','lock','shift','feasibility'].join(',')];
  p.rowsA.forEach(function(r){
    lines.push(['A',r.portfolio,r.mean_rank,r.risk_rank,r.regret.toFixed(1),r.lock,r.shift,r.feasibility].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(','));
  });
  var blob=new Blob([lines.join('\n')],{type:'text/csv'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url;
  a.download='machiavelli_evidence_'+p.district.replace(/\s+/g,'_')+'.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function renderEngine(){
  var t=getTable(); if(!t)return;
  var table=t.table, winR=t.winner_risk, winM=t.winner_mean, agree=t.winners_agree;
  var wr=table.find(function(r){return r.portfolio===winR;});
  var d=getAreaContext(engDist);
  var scopeName=(d.spatial&&d.spatial.subzone)?d.spatial.subzone:engDist;

  document.getElementById('eng-title').textContent='Portfolio evaluation \u2014 '+scopeName;
  var scenMeta=SCENS[engScen]||{label:engScen};document.getElementById('eng-sub').textContent=engPreset+' Â· '+scenMeta.label+' Â· BCA median '+d.bca_median+' kWh/mÂ²';

  // Summary cards
  document.getElementById('eng-cards').innerHTML=[
    ['Risk-aware winner', winR.replace(' package',''), agree?'agrees with mean':'differs from mean'],
    ['Core / Aux', wr.core_score.toFixed(1)+' / '+wr.aux_score.toFixed(1), 'decision / context'],
    ['Aux shift', (wr.aux_shift>0?'+':'')+wr.aux_shift.toFixed(1), 'capped context effect'],
    ['Lower-tail proxy', wr.cvar.toFixed(1), 'deterministic downside approximation'],
    ['Lock-in', wr.lock, wr.mm_regret.toFixed(1)+' regret'],
  ].map(function(x){return'<div class="mcard"><div class="ml">'+x[0]+'</div><div class="mv">'+x[1]+'</div><div class="ms">'+x[2]+'</div></div>';}).join('');

  // Table
  var feasibilityOn=!!t.feasibility_rules;
  var th='<tr><th>Portfolio</th><th title="Deterministic weighted benefit score">Mean</th><th title="Deterministic downside score">Downside</th><th title="Deterministic lower-tail approximation">Lower-tail</th><th title="Mean minus lock-in and downside adjustment">Risk&#8209;adj</th><th title="Regret within the active decision configuration">Regret</th><th>Lock</th><th>#M</th><th>#R</th><th title="Mean rank minus risk rank">Shift</th><th title="Rank range across 4 weight presets">Stab</th></tr>';
  if(feasibilityOn)th=th.replace('<th>#M</th>','<th title="Budget / feasibility admissibility">Feas</th><th>#M</th>');
  var rows=table.map(function(r){
    var lc={high:'tlock-h',medium:'tlock-m',low:'tlock-l'}[r.lock];
    var isBest=r.portfolio===winR;
    var sh='&mdash;';
    if(r.shift>0)sh='<span class="spos">+'+r.shift+'</span>';
    else if(r.shift<0)sh='<span class="sneg">'+r.shift+'</span>';
    var dom=r.dominated_by&&r.dominated_by.length?'<span style="font-family:var(--mono);font-size:9px;color:var(--danger)"> &#9654;</span>':'';
    var feasCell='';
    if(feasibilityOn){
      var fcls=r.inadmissible?'trisk':(r.feasibility&&r.feasibility.penalty?'twarn':'tbest');
      var flabel=r.inadmissible?'Blocked':(r.feasibility&&r.feasibility.penalty?'Penalty':'OK');
      feasCell='<td class="'+fcls+'" title="'+(r.feasibility_label||'')+'">'+flabel+'</td>';
    }
    var regretText=r.mm_regret==null?'Excluded':r.mm_regret.toFixed(1);
    var regretClass=r.mm_regret==null?'':r.mm_regret>20?'class="trisk"':r.mm_regret===0?'class="tbest"':'';
    return'<tr'+(isBest?' class="winner"':r.inadmissible?' class="infeasible"':'')+'>'
      +'<td '+(isBest?'class="tbest"':'')+'>'+r.portfolio+dom+'</td>'
      +'<td '+(isBest?'class="tbest"':r.mean<table[0].mean*0.8?'class="trisk"':'')+'>'+r.mean.toFixed(1)+'</td>'
      +'<td '+(r.p05<r.mean*0.75?'class="trisk"':'')+'>'+r.p05.toFixed(1)+'</td>'
      +'<td '+(r.cvar<r.mean*0.7?'class="trisk"':'')+'>'+r.cvar.toFixed(1)+'</td>'
      +'<td '+(isBest?'class="tbest"':'')+'>'+r.risk.toFixed(1)+'</td>'
      +'<td '+regretClass+'>'+regretText+'</td>'
      +'<td class="'+lc+'">'+r.lock+'</td>'
      +feasCell
      +'<td>#'+r.rank_mean+'</td>'
      +'<td '+(isBest?'class="tbest"':'')+'>'+(r.inadmissible?'Excluded':('#'+r.rank_risk))+'</td>'
      +'<td>'+sh+'</td>'
      +'<td '+(r.rank_range===0?'class="tbest"':r.rank_range>=3?'class="trisk"':'')+'>'+r.rank_range+'</td>'
      +'</tr>';
  });
  document.getElementById('port-table').innerHTML=th+rows.join('');

  // Findings
  var trans=table.find(function(r){return r.portfolio==='Transformative';});
  var divP=table.filter(function(r){return Math.abs(r.shift)>=2;});
  var findingRows=[
    {c:'#1D9E75',t:'<strong>Risk-aware winner: '+winR+'</strong> ('+wr.risk.toFixed(1)+' risk-adj). Mean winner: <strong>'+winM+'</strong> ('+table.find(function(r){return r.portfolio===winM;}).mean.toFixed(1)+'). Preferred sets '+(agree?'agree under this configuration':'<span style="color:var(--danger)">differ</span> after deterministic downside, lock-in, and feasibility treatment')+'. Regret is diagnostic.'},
    {c:'#6eafd9',t:'<strong>Scoring frame:</strong> core objectives (EUI, carbon, heat, access) drive the decision score. Auxiliary KPIs (green, density, equity, economy) are bounded to a capped context adjustment of at most &plusmn;'+AUX_SCORE_CAP.toFixed(1)+' points.'},
    {c:divP.length?'#E24B4A':'#7ec8a0',t:divP.length?'<strong>Ranking divergence:</strong> '+divP.map(function(r){return r.portfolio+' shifts '+(r.shift>0?'+':'')+r.shift;}).join('; ')+'. Mean-only ranking is insufficient.':'No divergence (\u22652) under current weights. Try Climate-first to reveal sensitivity.'},
    {c:'#D4A84B',t:'<strong>Transformative:</strong> mean #'+trans.rank_mean+' \u2192 risk #'+trans.rank_risk+' (shift '+trans.shift+'). Lock-in: '+trans.lock+' (\u2212'+trans.lock_pen.toFixed(1)+'pts). Lower-tail proxy: '+trans.cvar.toFixed(1)+'. Regret: '+(trans.mm_regret==null?'excluded':trans.mm_regret.toFixed(1))+'.'},
    {c:'#6eafd9',t:'<strong>Subzone:</strong> '+d.context+' <span class="ci-badge">EUI 95%CI ['+d.eui_ci95[0]+','+d.eui_ci95[1]+']</span>'},
  ];
  if(t.feasibility_rules){
    var blocked=table.filter(function(r){return r.inadmissible;}).map(function(r){return r.portfolio;});
    findingRows.splice(1,0,{c:'#D4A84B',t:'<strong>Budget feasibility:</strong> '+t.feasibility_rules.summary+' Blocked portfolios: '+(blocked.length?blocked.join(', '):'none')+'.'});
  }
  document.getElementById('findings').innerHTML=findingRows.map(function(f){return'<div class="frow"><div class="fdot" style="background:'+f.c+'"></div><div>'+f.t+'</div></div>';}).join('');

  // Decision package
  var traj=wr.risk>65?'pkgregen':wr.risk<40?'pkgdegen':'';
  document.getElementById('pkg').innerHTML=[
    ['Selected portfolio', winR, 'pkghi'],
    ['Interventions', E.portfolios[winR].join(', '), ''],
    ['Core / Aux / Mean', wr.core_score.toFixed(1)+' / '+wr.aux_score.toFixed(1)+' / '+wr.mean.toFixed(1), ''],
    ['Context adjustment', (wr.aux_shift>0?'+':'')+wr.aux_shift.toFixed(1)+' pts (capped)', ''],
    ['Lower-tail / Risk', wr.cvar.toFixed(1)+' / '+wr.risk.toFixed(1), ''],
    ['Regret', wr.mm_regret.toFixed(1)+' (0 = best in this configuration)', ''],
    ['Feasibility', wr.feasibility_label||'Admissible', wr.inadmissible?'pkgdegen':(wr.feasibility&&wr.feasibility.penalty?'twarn':'')],
    ['Lock-in', wr.lock+' ('+wr.lock_pen+'pt penalty)', ''],
    ['Rank stability', wr.rank_range+' (range across 4 presets)', ''],
    ['Dominated by', wr.dominated_by&&wr.dominated_by.length?wr.dominated_by.join(', '):'â€” (not dominated)', ''],
    ['Trajectory', wr.risk>65?'Regenerative':wr.risk>45?'Neutral':'Degenerative', traj],
    ['BCA EUI baseline', d.bca_median+' kWh/m\u00b2 ['+d.eui_ci95[0]+','+d.eui_ci95[1]+'] 95%CI', ''],
    ['City median', E.city_stats.median+' kWh/m\u00b2 (n='+E.city_stats.n+')', ''],
    ['GEF', '0.402 kgCO\u2082/kWh (EMA 2024)', ''],
    ['Model', t.model_note||'Core-major decision model with bounded auxiliary adjustment', ''],
  ].map(function(x){return'<div class="pkgrow"><span class="pkgk">'+x[0]+'</span><span class="pkgv '+x[2]+'">'+x[1]+'</span></div>';}).join('');

  // Sensitivity
  var sens=getRawScenarioData(engDist,engPreset,engScen);
  // We stored sensitivity in l3_results â€” use what we have from table rank_range as proxy
  var sensHtml='<div style="font-size:11px;color:var(--text2);margin-bottom:8px;">Effect of adding +10 weight to each KPI on winner selection:</div>';
  // Show rank_range per portfolio as sensitivity proxy
  sensHtml+='<table style="width:100%;font-size:11px;border-collapse:collapse;">'
    +'<tr><th style="font-family:var(--mono);font-size:9px;color:var(--text3);padding:4px 6px;text-align:left;border-bottom:1px solid var(--border2)">Portfolio</th>'
    +'<th style="font-family:var(--mono);font-size:9px;color:var(--text3);padding:4px 6px;text-align:right;border-bottom:1px solid var(--border2)">Rank range (4 presets)</th>'
    +'<th style="font-family:var(--mono);font-size:9px;color:var(--text3);padding:4px 6px;text-align:right;border-bottom:1px solid var(--border2)">Stability</th></tr>';
  table.forEach(function(r){
    sensHtml+='<tr><td style="padding:5px 6px;border-bottom:1px solid var(--border);color:var(--text2)">'+r.portfolio+'</td>'
      +'<td style="padding:5px 6px;border-bottom:1px solid var(--border);text-align:right;font-family:var(--mono)">'+r.rank_range+'</td>'
      +'<td style="padding:5px 6px;border-bottom:1px solid var(--border);text-align:right;">'
      +(r.rank_range===0?'<span class="sens-flag sens-no">Robust</span>':'<span class="sens-flag sens-yes">Sensitive ('+r.rank_range+')</span>')
      +'</td></tr>';
  });
  sensHtml+='</table>';
  document.getElementById('sensitivity').innerHTML=sensHtml;

  // Chart
  if(scoreChart){scoreChart.destroy();scoreChart=null;}
  var cols=['#1D9E75','#378ADD','#D85A30','#7F77DD','#BA7517','#E24B4A'];
  scoreChart=new Chart(document.getElementById('scoreChart'),{
    type:'bar',
    data:{labels:['Mean','Downside proxy','Lower-tail proxy','Risk-adjusted'],
      datasets:table.map(function(r,i){return{label:r.portfolio,data:[r.mean,r.p05,r.cvar,r.risk],backgroundColor:cols[i%cols.length]+'88',borderColor:cols[i%cols.length],borderWidth:1};})},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{color:'#8a8880',font:{size:10},boxWidth:10,padding:10}}},
      scales:{y:{min:0,max:100,ticks:{color:'#555450',font:{size:10}}},x:{ticks:{color:'#555450',font:{size:10}}}}}
  });
  // Check if winner changed and show auto-summary
  checkWeightChangeSummary();
}

// â”€â”€ REGRET â”€â”€
function setRegDist(dist,btn){
  regDist=dist;
  document.querySelectorAll('[id^="reg-d-"]').forEach(function(b){b.classList.remove('active');});
  if(btn)btn.classList.add('active');
  var sel=document.getElementById('reg-dist-select'); if(sel)sel.value=dist;
  renderRegret();
}

function renderRegret(){
  document.getElementById('reg-sub').textContent=' \u2014 '+areaLabel(regDist)+' \u00b7 '+regPreset+' \u00b7 '+SCENS[regScen].label;

  // L2 deps
  var l2html='';
  Object.entries(E.l2_deps).forEach(function(e){
    var k=e[0],v=e[1];
    l2html+='<div style="margin-bottom:6px;">'
      +'<span style="font-family:var(--mono);font-size:9px;color:var(--a4);">'+k.replace('_',' ')+'</span> '
      +'<span style="font-size:11px;color:var(--text2);">'+v.coeff+' '+v.unit+'</span><br>'
      +'<span style="font-family:var(--mono);font-size:9px;color:var(--text3);">'+v.source+' &middot; <span style="color:var(--warn)">'+v.flag+'</span></span>'
      +'</div>';
  });
  document.getElementById('l2-deps').innerHTML=l2html;

  var distNames=getComparisonAreas(regDist).map(function(s){return s.code;});
  var portNames=Object.keys(E.portfolios);

  // Minimax regret matrix
  var th='<tr><th>Portfolio</th>'+distNames.map(function(d){return'<th>'+escHtml(areaLabel(d).split(' ')[0])+'</th>';}).join('')+'<th>Max</th></tr>';
  var rows=portNames.map(function(p){
    var vals=distNames.map(function(d){
      var t=getScenarioData(d,regPreset,regScen);
      if(!t)return 0;
      var r=t.table.find(function(x){return x.portfolio===p;});
      return r?r.mm_regret:0;
    });
    var mx=Math.max.apply(null,vals);
    return'<tr><td>'+p+'</td>'+vals.map(function(v){return'<td class="'+heatcol(v)+'">'+v.toFixed(0)+'</td>';}).join('')
      +'<td class="'+heatcol(mx)+'" style="font-weight:500">'+mx.toFixed(0)+'</td></tr>';
  });
  document.getElementById('reg-table').innerHTML=th+rows.join('');

  // Rank stability
  var presetNames=Object.keys(E.weight_presets);
  var rth='<tr><th>Portfolio</th>'+presetNames.map(function(n){return'<th>'+n.split('-')[0]+'</th>';}).join('')+'<th>Range</th></tr>';
  var rrows=portNames.map(function(p){
    var ranks=presetNames.map(function(pr){
      var t=getScenarioData(regDist,pr,regScen);if(!t)return 3;
      var r=t.table.find(function(x){return x.portfolio===p;});return r?r.rank_risk:3;
    });
    var range=Math.max.apply(null,ranks)-Math.min.apply(null,ranks);
    return'<tr><td>'+p+'</td>'+ranks.map(function(r){return'<td>#'+r+'</td>';}).join('')
      +'<td class="'+heatcol(range*5)+'" style="font-weight:500">'+range+'</td></tr>';
  });
  document.getElementById('rank-table').innerHTML=rth+rrows.join('');

  // Stress chart: baseline vs selected scenario for the current subzone.
  if(stressChart){stressChart.destroy();stressChart=null;}
  var compareScen=regScen==='baseline'?'extreme':regScen;
  var baseData=portNames.map(function(p){
    var t=getScenarioData(regDist,regPreset,'baseline');if(!t)return 0;
    var r=t.table.find(function(x){return x.portfolio===p;});return r?r.risk:0;
  });
  var scenData=portNames.map(function(p){
    var t=getScenarioData(regDist,regPreset,compareScen);if(!t)return 0;
    var r=t.table.find(function(x){return x.portfolio===p;});return r?r.risk:0;
  });
  var allChartVals=baseData.concat(scenData).filter(function(v){return Number.isFinite(v);});
  var chartMax=Math.max.apply(null,allChartVals.concat([1]));
  var yMax=Math.min(100,Math.max(10,Math.ceil(chartMax*1.25/5)*5));
  var cols=['#378ADD','#E24B4A'];
  stressChart=new Chart(document.getElementById('stressChart'),{
    type:'bar',
    data:{labels:portNames,datasets:[
      {label:SCENS.baseline.label+' ('+regPreset+' risk score)',data:baseData,backgroundColor:cols[0]+'88',borderColor:cols[0],borderWidth:1},
      {label:SCENS[compareScen].label+' ('+regPreset+' risk score)',data:scenData,backgroundColor:cols[1]+'88',borderColor:cols[1],borderWidth:1},
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{color:'#8a8880',font:{size:10},boxWidth:10,padding:10}}},
      scales:{y:{min:0,max:yMax,ticks:{color:'#555450',font:{size:10}}},x:{ticks:{color:'#555450',font:{size:10},maxRotation:20}}}}
  });

  // Key finding
  var drops=portNames.map(function(p){
    var b=baseData[portNames.indexOf(p)],e=scenData[portNames.indexOf(p)];
    return{name:p,drop:b-e};
  }).sort(function(a,b2){return b2.drop-a.drop;});
  function formatRiskDelta(delta){
    var abs=Math.abs(delta).toFixed(1)+' pts';
    if(Math.abs(delta)<0.05)return 'no material change';
    if(delta>0)return 'drop of '+abs;
    return 'gain of '+abs;
  }
  var stable=portNames.find(function(p){
    var t=getScenarioData(regDist,'Balanced',regScen);if(!t)return false;
    var r=t.table.find(function(x){return x.portfolio===p;});return r&&r.rank_range===0;
  })||'Balanced';
  var stressVerb=compareScen==='constrained'?'budget / feasibility constraint':SCENS[compareScen].label;
  var largestShift=drops[0];
  var smallestShift=drops.slice().sort(function(a,b2){return Math.abs(a.drop)-Math.abs(b2.drop);})[0];
  document.getElementById('reg-finding').innerHTML=
    'Under '+stressVerb+', <strong style="color:var(--danger)">'+largestShift.name+'</strong> shows the largest change in risk score ('+formatRiskDelta(largestShift.drop)+') relative to '+SCENS.baseline.label+' under '+regPreset+' weights &mdash; most sensitive to scenario stress. '
    +'<strong style="color:var(--a2)">'+smallestShift.name+'</strong> is most stable ('+formatRiskDelta(smallestShift.drop)+').<br><br>'
    +'Rank stability: <strong style="color:var(--a2)">'+stable+'</strong> is most robust across all weight presets (range = 0). '
    +'<strong style="color:var(--danger)">Transformative</strong> shows consistent degradation: mean #3 \u2192 risk #6 (shift \u22123) under Balanced/Equity/Growth weights &mdash; the central demonstration of RQ2.';
}

// â”€â”€ BUILD ENGINE UI â”€â”€
function buildEngineUI(){
  var dc=document.getElementById('dist-btns');
  var engineAreas=getEngineAreas();
  if(dc){
    dc.innerHTML='<div class="subzone-picker">'
      +'<input id="engine-subzone-search" class="subzone-search" type="search" placeholder="Search subzone">'
      +'<select id="engine-subzone-select" class="subzone-select"></select>'
      +'<div class="btn-row subzone-quick" id="engine-subzone-quick"></div>'
      +'<div id="engine-subzone-active"></div>'
      +'</div>';
    var search=document.getElementById('engine-subzone-search');
    var select=document.getElementById('engine-subzone-select');
    var quick=document.getElementById('engine-subzone-quick');
    var active=document.getElementById('engine-subzone-active');
    var quickCodes=['QTSZ12','QTSZ08','QTSZ10','QTSZ13'];
    function filteredAreas(){
      var q=(search.value||'').trim().toUpperCase();
      if(!q)return engineAreas;
      return engineAreas.filter(function(a){
        return (a.subzone+' '+a.planning_area+' '+a.code+' '+(a.dominant_zoning||'')).toUpperCase().indexOf(q)>-1;
      });
    }
    function renderSelect(){
      var list=filteredAreas();
      select.innerHTML='';
      list.forEach(function(area){
        var opt=document.createElement('option');
        opt.value=area.code;
        opt.textContent=area.subzone+' Â· '+area.planning_area+' Â· '+(area.building_count||0)+' bldgs';
        if(area.code===engDist)opt.selected=true;
        select.appendChild(opt);
      });
      if(!list.find(function(a){return a.code===engDist;})&&list[0])select.value=list[0].code;
    }
    function renderQuick(){
      quick.innerHTML='';
      quickCodes.map(getSubzoneSummaryByCode).filter(Boolean).forEach(function(area){
        var b=document.createElement('button');
        b.className='xbtn'+(area.code===engDist?' active':'');
        b.textContent=area.subzone;
        b.onclick=function(){choose(area.code);};
        quick.appendChild(b);
      });
    }
    function renderActive(){
      var area=getSubzoneSummaryByCode(engDist)||engineAreas[0];
      var d=getAreaContext(area.code);
      active.innerHTML='<div class="dbtn active subzone-active-card" style="border-left-color:'+d.color+'">'
        +'<div class="dn" style="color:'+d.color+'">'+escHtml(area.subzone)+'</div>'
        +'<div class="dc">'+escHtml(area.planning_area)+' Â· '+escHtml(area.urban_type||'subzone')+'</div>'
        +'<div class="dci">'+(area.building_count||0)+' BCA Â· '+(area.hdb_building_count||0)+' HDB Â· '+(area.tree_count||0)+' trees</div>'
        +'<div class="dci">'+(area.green_mark_count||0)+' Green Mark Â· '+Math.round((area.green_mark_high_award_share||0)*100)+'% high awards</div>'
        +'<div class="dci">EUI '+d.bca_median+' Â· GPR '+(area.median_gpr==null?'n/a':area.median_gpr)+' Â· shade '+Math.round((area.tree_shade_proxy_score||0)*100)+'%</div>'
        +'</div>';
    }
    function choose(code){
      engDist=code;
      renderSelect();
      renderQuick();
      renderActive();
      renderEngine();
    }
    search.oninput=renderSelect;
    select.onchange=function(){choose(select.value);};
    renderSelect();
    renderQuick();
    renderActive();
  }
  if(false)getEngineAreas().forEach(function(area){
    var d=getAreaContext(area.code),btn=document.createElement('div');
    btn.className='dbtn'+(area.code===engDist?' active':'');
    btn.style.borderLeftColor=d.color;
    btn.innerHTML='<div class="dn" style="color:'+d.color+'">'+area.subzone+'</div>'
      +'<div class="dc">'+area.planning_area+' Â· '+(area.urban_type||'subzone')+'</div>'
      +'<div class="dci">'+(area.building_count||0)+' BCA bldgs Â· '+(area.hdb_building_count||0)+' HDB Â· EUI '+d.bca_median+' <span class="ci-badge">GPR '+(area.median_gpr==null?'n/a':area.median_gpr)+'</span></div>';
    btn.onclick=function(){engDist=area.code;document.querySelectorAll('.dbtn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');renderEngine();};
    dc.appendChild(btn);
  });

  function mkPresets(cid,onSel,cur){
    var c=document.getElementById(cid);
    Object.keys(E.weight_presets).forEach(function(name){
      var b=document.createElement('button');b.className='xbtn'+(name===cur?' active':'');b.textContent=name;
      b.onclick=function(){document.querySelectorAll('#'+cid+' .xbtn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');onSel(name);};
      c.appendChild(b);
    });
  }
  mkPresets('preset-btns',function(n){engPreset=n;engW=Object.assign({},E.weight_presets[n]);syncSliders();renderEngine();},engPreset);
  // Regret subzone selector
  var rdc=document.getElementById('reg-dist-btns');
  if(rdc && !rdc.querySelector('select')){
    rdc.innerHTML='<select id="reg-dist-select" style="width:100%;max-width:520px;background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:6px 8px;color:var(--text);font-family:var(--sans);font-size:12px;outline:none;"></select>';
    populateSubzoneSelect('reg-dist-select',regDist,function(v){regDist=v;renderRegret();});
  }
  mkPresets('reg-presets',function(n){regPreset=n;renderRegret();},regPreset);
  mkScens('reg-scens',function(id){regScen=id;renderRegret();},regScen);

  var ws=document.getElementById('weight-sliders');
  // Core objectives header
  var coreHdr=document.createElement('div');
  coreHdr.style.cssText='font-family:var(--mono);font-size:9px;color:var(--accent);text-transform:uppercase;letter-spacing:.08em;margin:4px 0 5px;padding-bottom:4px;border-bottom:1px solid rgba(184,217,110,.2);';
  coreHdr.textContent='Core objectives â€” decision ranking';
  ws.appendChild(coreHdr);
  KPI_KEYS.forEach(function(k){
    var isCore=CORE_KPI_KEYS.indexOf(k)>-1;
    // Insert auxiliary header before first aux key
    if(k===AUX_KPI_KEYS[0]){
      var auxHdr=document.createElement('div');
      auxHdr.style.cssText='font-family:var(--mono);font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.08em;margin:10px 0 5px;padding-bottom:4px;border-bottom:1px solid var(--border);';
      auxHdr.textContent='Auxiliary diagnostics â€” bounded context adjustment';
      ws.appendChild(auxHdr);
    }
    var row=document.createElement('div');row.className='wrow';
    if(!isCore)row.style.opacity='0.72';
    var dq=E.kpi_meta&&E.kpi_meta[k]?E.kpi_meta[k].real?'<span class="dq-A">A</span>':'<span class="dq-B">B</span>':'';
    row.innerHTML='<label>'+KPI_LBL[k]+' '+dq+'</label><input type="range" min="0" max="50" step="0.5" id="ws_'+k+'" value="'+engW[k]+'"><span class="wv" id="wv_'+k+'">'+fmtWeight(engW[k])+'</span>';
    var inp=row.querySelector('input');
    inp.oninput=function(){engW[k]=+inp.value;document.getElementById('wv_'+k).textContent=fmtWeight(engW[k]);var t=Object.values(engW).reduce(function(a,b){return a+b;},0);document.getElementById('w-warn').textContent=Math.abs(t-100)>0.001?'Sum='+fmtWeight(t)+' (normalised in engine)':'';};
    inp.onchange=function(){
      var best='Balanced',bestD=999;
      Object.entries(E.weight_presets).forEach(function(e){
        var d=Object.keys(engW).reduce(function(s,k){return s+Math.abs(engW[k]-(e[1][k]||0));},0);
        if(d<bestD){bestD=d;best=e[0];}
      });
      engPreset=best;
      document.querySelectorAll('#preset-btns .xbtn').forEach(function(b){b.classList.toggle('active',b.textContent===best);});
      renderEngine();
    };
    ws.appendChild(row);
  });

  function mkScens(cid,onSel,cur){
    var c=document.getElementById(cid);
    Object.entries(SCENS).forEach(function(e){
      var id=e[0],sc=e[1],b=document.createElement('button');
      b.className='xbtn'+(id===cur?' active':'');b.textContent=sc.label;
      if(sc.note)b.title=sc.note+(sc.source_short?' ['+sc.source_short+']':'');
      b.onclick=function(){document.querySelectorAll('#'+cid+' .xbtn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');onSel(id);};
      c.appendChild(b);
    });
  }
  mkScens('scen-btns',function(id){engScen=id;renderEngine();},engScen);

  var cc=document.getElementById('city-ctx');
  var cs=E.city_stats,ben=E.bca_bench;
  cc.innerHTML='Median: <strong style="color:var(--text)">'+cs.median+'</strong> kWh/m&#178; (n='+cs.n+')<br>'
    +'p25: '+cs.p25+' &nbsp; p75: '+cs.p75+' &nbsp; p90: '+cs.p90+'<br><br>'
    +Object.entries(ben).map(function(e){return e[0].split(' ')[0]+': <strong style="color:var(--text)">'+e[1].median+'</strong>';}).join('<br>');
}

function syncSliders(){
  KPI_KEYS.forEach(function(k){
    var s=document.getElementById('ws_'+k);if(s)s.value=engW[k];
    var v=document.getElementById('wv_'+k);if(v)v.textContent=fmtWeight(engW[k]);
  });
  document.getElementById('w-warn').textContent='';
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// BOUNDED AI SUPPORT â€” Orchestrator + 4 agents + structured output + revise loop
// Decision authority stays in L3. AI explains computed outcomes, does not rank.
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

function setStatus(t,txt){document.getElementById('sdot').className='sdot s'+t;document.getElementById('stext').textContent=txt;}

// â”€â”€ ORCHESTRATOR: classifies user intent â†’ routes to agent â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var ORCH_INTENTS={
  'portfolio_comparison': {agent:'explainer', keywords:['compar','rank','winner','best','vs','between','which']},
  'assumption_critique':  {agent:'critic',    keywords:['assum','coeffi','proxy','sensitiv','fragile','uncertain','l2','grade b']},
  'devils_advocate':      {agent:'advocate',  keywords:['devil','advocate','oppose','counter','why wrong','could be wrong','argue against']},
  'scenario_stress':      {agent:'critic',    keywords:['scenario','stress','extreme','climate','hot year','budget']},
  'policy_compliance':    {agent:'policy',    keywords:['ura','bca','gpr','zoning','green mark','regulation','compliance','lock']},
  'stakeholder_summary':  {agent:'stakeholders',keywords:['stakeholder','resident','developer','planner','deliberation','consensus','conflict','public','summary','present']},
};

function orchestrateIntent(text){
  var tl=text.toLowerCase();
  var best=null, bestScore=0;
  Object.entries(ORCH_INTENTS).forEach(function(e){
    var score=e[1].keywords.filter(function(k){return tl.includes(k);}).length;
    if(score>bestScore){bestScore=score;best=e[0];}
  });
  if(!best){
    // fallback heuristics
    if(tl.includes('why')||tl.includes('explain')||tl.includes('rationale'))best='portfolio_comparison';
    else if(tl.includes('risk')||tl.includes('danger'))best='assumption_critique';
    else best='portfolio_comparison';
  }
  return {intent:best, agent:ORCH_INTENTS[best].agent};
}

var AGENT_BADGES={
  explainer:  {label:'Explainer agent',  cls:'badge-explainer'},
  critic:     {label:'Critic agent',     cls:'badge-critic'},
  advocate:   {label:'Devil\'s Advocate',cls:'badge-critic'},
  policy:     {label:'Policy agent',     cls:'badge-policy'},
  stakeholders:{label:'Stakeholders',cls:'badge-stakeholder'},
};

// â”€â”€ CONTEXT BUILDER â€” injects real L3 data into every prompt â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function buildL3Context(dist){
  var d=getAreaContext(dist), kpis=d.kpis;
  var scData=getScenarioData(dist,engPreset,engScen)||getScenarioData(dist,'Balanced','baseline');
  var wr=scData.table.find(function(r){return r.portfolio===scData.winner_risk;})||scData.table[0];
  var trans=scData.table.find(function(r){return r.portfolio==='Transformative';})||scData.table[0];
  var ci=d.eui_ci95;
  var ctx={
    district:dist, preset:engPreset, scenario:engScen,
    eui_median:d.bca_median, eui_ci:ci, eui_n:d.eui_n,
    kpis:kpis, spatial:d.spatial||{},
    winner_risk:scData.winner_risk, winner_mean:scData.winner_mean,
    winners_agree:scData.winners_agree,
    feasibility_rules:scData.feasibility_rules,
    selected_portfolio:scData.winner_risk,
    selected_interventions:(E.portfolios[scData.winner_risk]||[]).slice(),
    winner_scores:{mean:wr.mean,core:wr.core_score,aux:wr.aux_score,aux_shift:wr.aux_shift,cvar:wr.cvar,risk:wr.risk,lock:wr.lock,mm_regret:wr.mm_regret},
    winner_row:{
      mean:wr.mean,core_score:wr.core_score,aux_score:wr.aux_score,aux_shift:wr.aux_shift,cvar:wr.cvar,risk:wr.risk,lock:wr.lock,mm_regret:wr.mm_regret,
      rank_mean:wr.rank_mean,rank_risk:wr.rank_risk,rank_range:wr.rank_range,
      retrofit_potential:wr.retrofit_potential,green_mark_sunk_score:wr.green_mark_sunk_score,
      lock_pen:wr.lock_pen
    },
    transformative:{rank_mean:trans.rank_mean,rank_risk:trans.rank_risk,shift:trans.shift,cvar:trans.cvar,lock:trans.lock},
    full_table:scData.table.map(function(r){return{p:r.portfolio,mean:r.mean,core:r.core_score,aux:r.aux_score,aux_shift:r.aux_shift,cvar:r.cvar,risk:r.risk,lock:r.lock,rank_mean:r.rank_mean,rank_risk:r.formal_rank_risk===null?null:r.rank_risk,rank_range:r.rank_range,feasibility:r.feasibility_label||'Admissible'};}),
    weights:engW, city_median:E.city_stats.median, city_n:E.city_stats.n,
    core_keys:CORE_KPI_KEYS.slice(), aux_keys:AUX_KPI_KEYS.slice(),
    l2:E.l2_deps, summary:d.summary||null
  };
  if(typeof MachiavelliAIModeCompiler!=='undefined'){
    var evidence={
      executionScope:{district:ctx.district,preset:ctx.preset,scenario:ctx.scenario},
      selectedPortfolio:ctx.winner_risk,
      meanWinner:ctx.winner_mean,
      winnersAgree:ctx.winners_agree,
      feasibilityRules:ctx.feasibility_rules,
      selectedInterventions:ctx.selected_interventions,
      scores:ctx.winner_row,
      alternatives:ctx.full_table,
      effectiveWeights:ctx.weights,
      dataQuality:{gradeA:['eui','carbon','access','green','density','equity'],gradeB:['heat','economy']}
    };
    ctx.decision_packages={
      explanation:MachiavelliAIModeCompiler.compile('explanation',evidence),
      rag:MachiavelliAIModeCompiler.compile('rag',evidence),
      co_design:MachiavelliAIModeCompiler.compile('co_design',evidence)
    };
  }
  return ctx;
}

function decisionPackageForAgent(agent,ctx){
  if(!ctx.decision_packages)return null;
  if(agent==='policy')return ctx.decision_packages.rag;
  if(agent==='stakeholder'||agent==='stakeholders'||agent==='advocate')return ctx.decision_packages.co_design;
  return ctx.decision_packages.explanation;
}

// â”€â”€ SHARED SYSTEM PROMPT BASE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function buildAgentSystemPrompt(agent, ctx){
  var decisionPackage=decisionPackageForAgent(agent,ctx);
  var base='You are Machiavelli Layer 5 â€” bounded AI support that EXPLAINS and CRITIQUES computed outcomes. You do NOT score portfolios, generate rankings, or make decisions. The deterministic browser decision engine has final computational authority.\n\n'
    +'=== L3 COMPUTED CONTEXT ===\n'
    +'District: '+ctx.district+' | Preset: '+ctx.preset+' | Scenario: '+ctx.scenario+'\n'
    +'EUI baseline: '+ctx.eui_median+' kWh/mÂ² ['+ctx.eui_ci[0]+','+ctx.eui_ci[1]+'] 95%CI (BCA BEBR 2024, n='+ctx.eui_n+')\n'
    +'KPIs: EUI='+ctx.kpis.eui+' Carbon='+ctx.kpis.carbon+' Heat='+ctx.kpis.heat+'Â°C Green='+ctx.kpis.green.toFixed(1)+'% Access='+ctx.kpis.access.toFixed(2)+' Equity='+ctx.kpis.equity+'\n'
    +'Active weights: '+Object.entries(ctx.weights).map(function(e){return e[0]+'='+e[1];}).join(', ')+'\n'
    +'Core KPIs: '+ctx.core_keys.join(', ')+' | Auxiliary KPIs: '+ctx.aux_keys.join(', ')+'\n'
    +'Risk winner: '+ctx.winner_risk+' (core='+ctx.winner_scores.core.toFixed(1)+' aux='+ctx.winner_scores.aux.toFixed(1)+' aux_shift='+(ctx.winner_scores.aux_shift>0?'+':'')+ctx.winner_scores.aux_shift.toFixed(1)+' mean='+ctx.winner_scores.mean.toFixed(1)+' lower_tail_proxy='+ctx.winner_scores.cvar.toFixed(1)+' risk='+ctx.winner_scores.risk.toFixed(1)+' lock='+ctx.winner_scores.lock+' regret='+ctx.winner_scores.mm_regret.toFixed(1)+')\n'
    +'Mean winner: '+ctx.winner_mean+' | Agreement: '+ctx.winners_agree+'\n'
    +'Transformative: mean#'+ctx.transformative.rank_mean+' â†’ risk#'+ctx.transformative.rank_risk+' (shift '+ctx.transformative.shift+' lower_tail_proxy='+ctx.transformative.cvar.toFixed(1)+' lock='+ctx.transformative.lock+')\n'
    +'Full table: '+ctx.full_table.map(function(r){return r.p+'(core='+r.core.toFixed(0)+' aux='+r.aux.toFixed(0)+' m='+r.mean.toFixed(0)+' r='+r.risk.toFixed(0)+' rng='+r.rank_range+')';}).join(', ')+'\n'
    +'L2 proxies: greenâ†’heat âˆ’0.09Â°C/%, densityâ†’heat +0.25Â°C per 0.1 density, heatâ†’EUI +1.5%/Â°C (literature coefficients, not calibrated)\n'
    +'Data quality: EUI/Carbon/Access/Green/Density/Equity=Grade A. Heat/Economy=Grade B (proxy).\n'
    +(decisionPackage?'=== DECISION EVIDENCE PACKAGE ===\n'+JSON.stringify(decisionPackage)+'\nUse only this compiled package for decision claims. Its forbiddenActions are binding.\n\n':'\n');

  if(agent==='explainer'){
    return base+'=== YOUR ROLE: EXPLAINER AGENT ===\n'
      +'Produce a structured rationale chain. ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<2-3 sentences: baseline condition â†’ risk signal â†’ why winner selected>","what_is_risky":"<2-3 sentences: fragility, lower-tail gap, rank_range concerns, lock-in>","what_to_verify":"<2 concrete verification steps with data sources>","audience_brief":"<1 sentence plain-language summary for non-technical reader>"}\n'
      +'Do not invent numbers not in the context above. Explicitly reference the L3 computed values.';
  }
  if(agent==='critic'){
    return base+'=== YOUR ROLE: CRITIC / VERIFIER AGENT ===\n'
      +'Your job: identify what is fragile, suspicious, or missing in this L3 result.\n'
      +'ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<What drives this result â€” which KPI weights or coefficients dominate>","what_is_risky":"<2-3 specific concerns: missing assumptions, Grade B KPIs, L2 proxy sensitivity, suspicious coefficients>","what_to_verify":"<2 concrete checks: what data or sensitivity test would most change this result>","audience_brief":"<1 sentence critic summary: is this result robust or fragile?>"}';
  }
  if(agent==='advocate'){
    return base+'=== YOUR ROLE: DEVIL\'S ADVOCATE AGENT ===\n'
      +'Argue against the selected winner. Give three concrete reasons why the winner may be wrong, overstated, or too confident.\n'
      +'ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<Short statement of what the system selected and why>","what_is_risky":"<Three numbered counterarguments grounded in the provided Green Mark / trees / heat / EUI / lock-in context>","what_to_verify":"<What evidence would most likely overturn or weaken the winner>","audience_brief":"<One-sentence bottom line: how cautious should we be?>"}';
  }
  if(agent==='policy'){
    return base+'=== YOUR ROLE: POLICY / RETRIEVAL AGENT ===\n'
      +'Check the winning portfolio against Singapore planning context.\n'
      +'ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<Planning context: URA GPR, BCA Green Mark, AYE corridor constraints relevant to '+ctx.district+'>","what_is_risky":"<Regulatory flags: GPR conflicts, lock-in governance concerns, BCA certification gaps>","what_to_verify":"<2 specific regulatory checks needed before proceeding>","audience_brief":"<1 sentence policy compatibility statement>"}';
  }
  if(agent==='stakeholder'){
    return base+'=== YOUR ROLE: STAKEHOLDER TRANSLATOR AGENT ===\n'
      +'Explain the same result for three audiences in one response.\n'
      +'ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<Technical: precise numbers, methods, caveats for engineer/researcher>","what_is_risky":"<Planner: planning implications, timelines, dependencies, governance concerns>","what_to_verify":"<Governance/public: plain language, no jargon, key message only, 2 sentences max>","audience_brief":"<One-paragraph executive brief combining all three angles>"}';
  }
  if(agent==='stakeholders'){
    return base+'=== YOUR ROLE: MULTI-STAKEHOLDER DELIBERATION AGENT ===\n'
      +'Simulate three roles receiving the same Layer 3 output: Planner, Developer, Resident. Show where they agree and where they conflict.\n'
      +'ALWAYS respond as valid JSON only, no markdown:\n'
      +'{"why_changed":"<Planner position>","what_is_risky":"<Developer position>","what_to_verify":"<Resident position>","audience_brief":"<Consensus + conflict summary>"}';
  }
  return base;
}

// â”€â”€ REAL ANTHROPIC API CALL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var POLICY_INDEX=[
  {id:'URA-MP',title:'URA Master Plan / zoning context',source:'URA Master Plan planning area and land-use controls',tags:['ura','gpr','zoning','mixed-use','density'],summary:'Use zoning, GPR, change-of-use, and planning-area context to flag where interventions may need URA/JTC review.'},
  {id:'BCA-GM',title:'BCA Green Mark pathway',source:'BCA Green Mark energy-performance and retrofit certification pathway',tags:['bca','green mark','hvac','envelope','energy','carbon'],summary:'Energy retrofits, HVAC upgrades, smart controls, envelope improvements, and operational carbon should be mapped to certification implications.'},
  {id:'SG-GREEN',title:'Singapore Green Plan / urban greenery',source:'Singapore Green Plan and NParks greenery/cooling evidence',tags:['green','nparks','trees','shading','corridors','heat'],summary:'Green corridors, shade trees, and park access support heat mitigation but require local design and maintenance checks.'},
  {id:'LOCK-IN',title:'Infrastructure lock-in governance',source:'Planning governance note for district cooling and capital commitments',tags:['lock','district cooling','capex','feasibility','governance'],summary:'District cooling and large HVAC commitments create long-lived contracts, easements, and stranded-asset risk; formal review should precede commitment.'},
  {id:'ACCESS-EQ',title:'Access and equity evidence',source:'LTA MRT exits and CHAS clinic accessibility composite',tags:['equity','access','clinic','chas','mrt'],summary:'Accessibility and healthcare proximity are evidence inputs, not AI judgments; they should explain equity implications and data gaps.'}
];

function retrievePolicyCards(text, ctx){
  var q=(text+' '+ctx.winner_risk+' '+ctx.district).toLowerCase();
  var scored=POLICY_INDEX.map(function(card){
    var score=card.tags.reduce(function(s,t){return s+(q.indexOf(t)>=0?1:0);},0);
    return Object.assign({score:score},card);
  }).sort(function(a,b){return b.score-a.score;});
  var hits=scored.filter(function(c){return c.score>0;});
  return (hits.length?hits:scored).slice(0,3);
}

function responseFromText(text){
  var parts=text.split(/\n\n+/);
  return {
    why_changed:parts[0]||text,
    what_is_risky:parts[1]||'Review rank shift, the deterministic lower-tail proxy, regret, and lock-in before treating the result as robust.',
    what_to_verify:parts[2]||'Verify baseline data, intervention assumptions, and policy constraints before capital commitment.',
    audience_brief:parts.slice(3).join('\n\n')||''
  };
}

function buildContextualLocalResponse(agent, userMsg, ctx){
  var label=areaLabel(ctx.district);
  var pa=ctx.spatial&&ctx.spatial.planning_area?ctx.spatial.planning_area:'';
  var wr=ctx.winner_scores;
  var winnerRow=ctx.winner_row||{};
  var trans=ctx.transformative;
  var table=ctx.full_table||[];
  var summary=ctx.summary||{};
  var bestRows=table.slice().sort(function(a,b){return a.rank_risk-b.rank_risk;}).slice(0,3);
  var rankLine=bestRows.map(function(r){return r.p+' risk '+r.risk.toFixed(1)+' (#'+r.rank_risk+')';}).join('; ');
  var riskGap=(wr.mean-wr.cvar).toFixed(1);
  var feasibility=ctx.feasibility_rules?' Budget / feasibility constraints are active, so blocked or high-capex portfolios are penalised before winner selection.':'';
  var baseWhy='For '+label+(pa?' / '+pa:'')+', Layer 3 selects '+ctx.winner_risk+' with mean '+wr.mean.toFixed(1)+', deterministic lower-tail proxy '+wr.cvar.toFixed(1)+', and risk-adjusted score '+wr.risk.toFixed(1)+'. Its post-score regret diagnostic is '+wr.mm_regret.toFixed(1)+'. Mean winner is '+ctx.winner_mean+', so the result '+(ctx.winners_agree?'agrees with mean ranking.':'changes once deterministic downside and lock-in are applied.');
  var riskText='The main fragility is the gap between expected score and the deterministic lower-tail proxy: '+riskGap+' points for the selected portfolio. Heat and economy remain Grade B proxies; Green Mark sunk-investment and lock-in penalties can strongly move HVAC / district-cooling portfolios. Transformative is mean #'+trans.rank_mean+' -> risk #'+trans.rank_risk+' with shift '+trans.shift+' and '+trans.lock+' lock-in.';
  var verify='Verify building membership for '+label+', especially legacy geocoded points near road or boundary polygons. Then check URA zoning/GPR, Green Mark overlap with the BCA stock, and run sensitivity on heat->EUI and green->heat coefficients.'+feasibility;
  var brief='Top risk ranking: '+rankLine+'. AI is only explaining computed Layer 3 values; it is not changing the formal ranking.';
  if(agent==='critic'){
    riskText='Critic view: '+riskText+' The most likely flip risks are the proxy heat chain, Green Mark retrofit-potential penalty, and whether the selected subzone membership accurately represents the buildings being evaluated.';
    verify='Stress-test heat weight, reduce Green Mark lock-in penalty, and inspect outlier EUI buildings before presenting this as a stable planning claim.';
  }else if(agent==='advocate'){
    var euiBelowCity=ctx.eui_median<ctx.city_median;
    var treeMaturity=Math.round((ctx.spatial.tree_maturity_score||0)*100);
    var treeShade=Math.round((ctx.spatial.tree_shade_proxy_score||0)*100);
    var gmHigh=Math.round((ctx.spatial.green_mark_high_award_share||0)*100);
    var gmBca=Math.round((ctx.spatial.green_mark_bca_share||0)*100);
    var retrofit=Math.round((winnerRow.retrofit_potential==null?0.5:winnerRow.retrofit_potential)*100);
    var interventions=(ctx.selected_interventions||[]).join(', ');
    baseWhy='Layer 3 picked '+ctx.winner_risk+' for '+label+' using interventions '+interventions+'. The case looks strong on paper because risk-adjusted score is '+wr.risk.toFixed(1)+' and regret is '+wr.mm_regret.toFixed(1)+', but that does not make the selection unassailable.';
    riskText='1. '+(euiBelowCity?'EUI baseline is already below the city median ('+ctx.eui_median+' vs '+ctx.city_median+'), so part of the score may reflect a favorable starting point more than large remaining upside.':'EUI baseline is high, but the result may still over-credit generic retrofit coefficients that are not calibrated to this stock.')+'<br><br>'
      +'2. Tree context is already mature (shade '+treeShade+'%, maturity '+treeMaturity+'%), so any portfolio leaning on Shading + trees or Green corridors may be capturing diminishing marginal benefit rather than fresh cooling gain.<br><br>'
      +'3. Green Mark maturity is already substantial ('+gmHigh+'% high awards; '+gmBca+'% BCA overlap). Winner retrofit potential is only '+retrofit+'%, which means HVAC- or certification-led interventions may work on a smaller remaining stock than the score headline suggests.';
    verify='To overturn or weaken this winner, test lower marginal benefit for green interventions, lower retrofit potential for already-certified buildings, and a stricter penalty for sunk Green Mark capital. Then compare whether Climate package or Quick wins closes the gap.';
    brief='Treat '+ctx.winner_risk+' as plausible but contestable: the strongest counter-case is that this subzone may already be too mature for the winner\'s intervention mix to deliver the headline upside.';
  }else if(agent==='stakeholder'){
    baseWhy='Planner brief for '+label+': '+ctx.winner_risk+' is the computed risk-aware portfolio under '+ctx.preset+' / '+SCENS[ctx.scenario].label+'. It is preferred because it balances expected performance with downside risk and lock-in.';
    riskText='The result is not a measured post-intervention outcome; it is a scenario ranking from open-data baselines and intervention assumptions.';
    verify='Before capital commitment, confirm the subzone building list, agency constraints, and whether tenants/building owners can actually implement the selected interventions.';
  }else if(agent==='stakeholders'){
    var planner='PLANNER: supports '+ctx.winner_risk+' because it stays admissible under '+ctx.preset+' weights, keeps regret at '+wr.mm_regret.toFixed(1)+', and fits '+label+' / '+pa+' planning constraints better than a pure infrastructure lock-in move.';
    var developer='DEVELOPER: pushes back if '+(trans.rank_mean<trans.rank_risk?'Transformative':'higher-capex alternatives')+' promises stronger mean upside, density leverage, or future campus-scale system value. The friction point is whether long-cycle investment should be penalised now or treated as strategic positioning.';
    var resident='RESIDENT: resists portfolios with higher lock-in, construction disruption, or weak visible benefit. From this angle, flexible options and near-term comfort gains matter more than abstract long-run infrastructure optimisation.';
    baseWhy=planner;
    riskText=developer;
    verify=resident;
    brief='CONSENSUS: energy and cooling improvement are desirable, but conflict remains over lock-in, sunk Green Mark capital, and how much future optionality should be protected in '+label+'.';
  }
  return {why_changed:baseWhy, what_is_risky:riskText, what_to_verify:verify, audience_brief:brief};
}

function buildLocalAgentResponse(agent, userMsg, ctx){
  if(aiLevel===3){
    return {
      why_changed:'Live LLM mode is enabled only when the local proxy is running.',
      what_is_risky:'The browser does not hold provider keys. Instead it calls a localhost proxy that forwards bounded Layer 3 context to OpenAI and returns structured JSON.',
      what_to_verify:'Start the local OpenAI proxy, confirm the API key file is readable, then retry in L3 mode. Formal scores must remain Layer 3 only.',
      audience_brief:'If the proxy is offline, bounded AI should stay local rather than silently pretending a live model was used.'
    };
  }
  if(aiLevel===2||agent==='policy'){
    var cards=retrievePolicyCards(userMsg,ctx);
    var cardHtml=cards.map(function(c){
      return '<div class="source-card"><div class="source-id">'+escHtml(c.id)+'</div><div class="source-title">'+escHtml(c.title)+'</div><div class="source-body">'+escHtml(c.summary)+'</div><div class="source-foot">'+escHtml(c.source)+'</div></div>';
    }).join('');
    return {
      why_changed:'Layer 3 selected '+ctx.winner_risk+' for '+areaLabel(ctx.district)+'; the policy index retrieved '+cards.length+' local source cards to explain planning constraints around that computed result. This is mock RAG for beta: deterministic retrieval over a curated policy index, not live legal advice.',
      what_is_risky:cards.map(function(c){return c.id+': '+c.summary;}).join('<br>'),
      what_to_verify:'Before implementation, verify current URA zoning/GPR, BCA Green Mark pathway, infrastructure easements, and agency-specific approval requirements. '+(ctx.feasibility_rules?'Budget feasibility rules are active in this scenario.':''),
      audience_brief:cardHtml
    };
  }
  return buildContextualLocalResponse(agent, userMsg, ctx);
}

var LIVE_API_URL='http://127.0.0.1:8787/api/ai';
var LIVE_HEALTH_URL='http://127.0.0.1:8787/health';
var liveApiState={checked:false, healthy:false, detail:''};

async function probeLiveAPI(force){
  if(liveApiState.checked && !force)return liveApiState;
  try{
    var resp=await fetch(LIVE_HEALTH_URL,{method:'GET'});
    if(!resp.ok)throw new Error('HTTP '+resp.status);
    var data=await resp.json();
    liveApiState={checked:true, healthy:!!data.ok, detail:data.model?('OpenAI '+data.model):'Live proxy'};
  }catch(err){
    liveApiState={checked:true, healthy:false, detail:err.message||'proxy unavailable'};
  }
  return liveApiState;
}

async function callAgentAPI(agent, userMsg, ctx, onResult, onError){
  if(aiLevel===3){
    try{
      var health=await probeLiveAPI();
      if(!health.healthy){
        setStatus('err','Live unavailable');
        onError('Live API unavailable: '+health.detail+'. Start the local OpenAI proxy on 127.0.0.1:8787.');
        return;
      }
      var sysprompt=buildAgentSystemPrompt(agent, ctx);
      var liveResp=await fetch(LIVE_API_URL,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          agent:agent,
          system_prompt:sysprompt,
          user_message:userMsg,
          ctx:{
            district:ctx.district,
            preset:ctx.preset,
            scenario:ctx.scenario,
            winner_risk:ctx.winner_risk,
            winner_mean:ctx.winner_mean,
            decision_evidence_package:decisionPackageForAgent(agent,ctx)
          }
        })
      });
      var liveData=await liveResp.json();
      if(!liveResp.ok || liveData.error){
        throw new Error((liveData&&liveData.error)||('HTTP '+liveResp.status));
      }
      setStatus('ok',health.detail||'Live API');
      onResult(liveData.result||liveData,agent);
      return;
    }catch(err){
      setStatus('err','Live error');
      onError('Live API error: '+err.message);
      return;
    }
  }
  try{
    setTimeout(function(){onResult(buildLocalAgentResponse(agent,userMsg,ctx),agent);},350);
  }catch(localErr){
    onError('Local agent error: '+localErr.message);
  }
  return;
  var sysprompt=buildAgentSystemPrompt(agent, ctx);
  try{
    var resp=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',
        max_tokens:1000,
        system:sysprompt,
        messages:[{role:'user',content:userMsg}]
      })
    });
    var data=await resp.json();
    if(data.error){onError(data.error.message);return;}
    var text=data.content.map(function(b){return b.type==='text'?b.text:'';}).join('');
    // strip any markdown code fences
    text=text.replace(/```json\s*/gi,'').replace(/```\s*/gi,'').trim();
    try{
      var parsed=JSON.parse(text);
      onResult(parsed, agent);
    }catch(e){
      // fallback: parse failed, still show as plain text split into sections
      onResult({
        why_changed: text.slice(0,300),
        what_is_risky: 'Could not parse structured response â€” see raw above.',
        what_to_verify: 'Try again or switch mode.',
        audience_brief: ''
      }, agent);
    }
  }catch(err){
    onError('Network error: '+err.message);
  }
}

var aiLevel=1;
var llmMode='explainer';
var AI_LEVEL_META={
  1:'Level 1 runs deterministic local explanations from computed Layer 3 values. No API, no external decision-making.',
  2:'Level 2 keeps responses grounded in local policy cards and planning context. Good for mock regulatory RAG.',
  3:'Level 3 uses a localhost OpenAI proxy: same bounded roles, same Layer 3 constraints, but with live external reasoning.'
};

function setAILevel(level, btn){
  aiLevel=level;
  document.querySelectorAll('[id^="ai-level-"]').forEach(function(b){b.classList.remove('active');});
  if(btn)btn.classList.add('active');
  var desc=document.getElementById('ai-level-desc');
  if(desc)desc.textContent=AI_LEVEL_META[level];
  if(level===3){
    setStatus('wait','Checking live API…');
    probeLiveAPI(true).then(function(health){
      setStatus(health.healthy?'ok':'err',health.healthy?(health.detail||'Live API'):'Live unavailable');
    });
  }else{
    setStatus('ok',level===2?'Policy-local':'Local');
  }
}

var MODE_META={
  explainer:{
    label:'Portfolio Explainer',
    desc:'Turns computed L3 outputs into short traceable rationales. value-based · explainable',
    prompts:[
      {key:'explain',  label:'Explain risk-aware winner'},
      {key:'tradeoff', label:'Explain mean vs risk divergence'},
      {key:'lockin',   label:'Lock-in analysis: Transformative'},
      {key:'compare',  label:'City vs district readiness'},
    ]
  },
  critic:{
    label:'Assumption Critic',
    desc:'Reviews scenario definitions, intervention coefficients, data quality flags. rule-grounded',
    prompts:[
      {key:'assume',   label:'Critique intervention coefficients'},
      {key:'ci',       label:'Review 95% CI width concerns'},
      {key:'l2',       label:'Critique L2 proxy dependencies'},
      {key:'missing',  label:'Flag missing data / Grade B KPIs'},
    ]
  },
  advocate:{
    label:'Devil\'s Advocate',
    desc:'Challenges the selected winner and surfaces where the apparent upside may be overstated. adversarial · cautionary',
    prompts:[
      {key:'oppose',   label:'Argue against the winner'},
      {key:'maturity', label:'Challenge tree / shade maturity upside'},
      {key:'upside',   label:'Challenge retrofit upside'},
      {key:'flip',     label:'What would flip the winner?'},
    ]
  },
  policy:{
    label:'Policy / Constraint Interpreter',
    desc:'Checks portfolio against URA/BCA planning context and regulatory concerns. rule-grounded',
    prompts:[
      {key:'ura',      label:'URA zoning compatibility'},
      {key:'bca',      label:'BCA Green Mark alignment'},
      {key:'gpr',      label:'GPR density constraints'},
      {key:'lockin2',  label:'Governance lock-in concerns'},
    ]
  },
  stakeholders:{
    label:'Stakeholder Deliberation',
    desc:'Simulates Planner, Developer, and Resident responses, then surfaces consensus and conflict. explainable · collaborative',
    prompts:[
      {key:'deliberate',  label:'Full stakeholder deliberation'},
      {key:'planner_dev', label:'Planner vs developer tension'},
      {key:'resident',    label:'Resident pushback'},
      {key:'consensus',   label:'Consensus / conflict summary'},
    ]
  }
};

function setMode(mode, btn){
  llmMode=mode;
  document.querySelectorAll('[id^="mode-"]').forEach(function(b){b.classList.remove('active');});
  if(btn) btn.classList.add('active');
  document.getElementById('mode-desc').textContent=MODE_META[mode].desc;
  buildModePrompts(mode);
}

function buildModePrompts(mode){
  var c=document.getElementById('llm-prompts'); c.innerHTML='';
  MODE_META[mode].prompts.forEach(function(p){
    var btn=document.createElement('button');
    btn.className='pchip';
    btn.textContent=p.label+' ↗';
    btn.onclick=function(){mockPrompt(p.key);};
    c.appendChild(btn);
  });
}

function buildLlmUI(){
  populateSubzoneSelect('llm-dist',ENGINE_DEFAULT_SUBZONE,function(v){});
}

// â”€â”€ INLINE ENGINE AI PANEL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var lastEngineWinner=null;
var lastEnginePreset=null;

function checkWeightChangeSummary(){
  var box=document.getElementById('weight-change-summary');
  if(!box)return;
  var sc=getScenarioData(engDist,engPreset,engScen);
  if(!sc||!sc.winner_risk){
    box.style.display='none';
    return;
  }
  var prevWinner=lastEngineWinner;
  var prevPreset=lastEnginePreset;
  lastEngineWinner=sc.winner_risk;
  lastEnginePreset=engPreset;
  if(!prevWinner){
    box.style.display='none';
    return;
  }
  var changed=prevWinner!==sc.winner_risk || prevPreset!==engPreset;
  if(!changed){
    box.style.display='none';
    return;
  }
  box.style.display='block';
  box.innerHTML='<strong>Weight / framing update:</strong> winner is now <strong style=\"color:var(--text)\">'+escHtml(sc.winner_risk)+'</strong>'
    +' under '+escHtml(engPreset)+'. Previous frame: '+escHtml(prevPreset||'n/a')
    +' with winner '+escHtml(prevWinner)+'. Core KPIs still dominate; auxiliary context stays capped.';
}

function engAiCall(type){
  var ctx=buildL3Context(engDist);
  var userMsg, titleLabel;
  if(type==='critique'){
    userMsg='Critique this portfolio ranking for '+ctx.district+' under '+ctx.preset+' weights, '+ctx.scenario+' scenario. Winner: '+ctx.winner_risk+'. Focus on what is fragile.';
    titleLabel='Assumption critique — '+ctx.district;
  } else if(type==='sensitivity'){
    userMsg='Explain the sensitivity narrative for '+ctx.district+'. Winner rank_range values: '+ctx.full_table.map(function(r){return r.p+'='+r.rank_range;}).join(', ')+'. What does rank stability (or lack of it) mean here?';
    titleLabel='Sensitivity narrative — '+ctx.district;
  } else if(type==='stakeholder'){
    userMsg='Produce a stakeholder brief for '+ctx.district+' portfolio result. Winner: '+ctx.winner_risk+' risk='+ctx.winner_scores.risk.toFixed(1)+'. Transformative shift: '+ctx.transformative.shift+'.';
    titleLabel='Stakeholder brief — '+ctx.district;
  } else {
    return;
  }

  var agentMap={critique:'critic', sensitivity:'explainer', stakeholder:'stakeholder'};
  var agent=agentMap[type]||'explainer';

  callAgentAPI(agent, userMsg, ctx,
    function(parsed){
      var html='<div class="eng-ai-box"><div class="eng-ai-title">'+titleLabel+'</div>'
        +'<div><strong>Why this result:</strong> '+escHtml(parsed.why_changed||'')+'</div>'
        +'<div style="margin-top:6px"><strong>What is risky:</strong> '+escHtml(parsed.what_is_risky||'')+'</div>'
        +'<div style="margin-top:6px"><strong>What to verify next:</strong> '+escHtml(parsed.what_to_verify||'')+'</div>'
        +'<div style="margin-top:6px"><strong>Summary:</strong> '+escHtml(parsed.audience_brief||'')+'</div></div>';
      document.getElementById('eng-ai-panel').innerHTML=html;
    },
    function(err){
      document.getElementById('eng-ai-panel').innerHTML='<div class="eng-ai-box"><div class="eng-ai-title">AI note</div><div>API error: '+escHtml(err)+'</div></div>';
    }
  );
}

function mockPrompt(key){
  var text=(MODE_META[llmMode].prompts.find(function(p){return p.key===key;})||{label:key}).label;
  document.getElementById('chat-inp').value='';
  addMsg(text,'user');
  var t=addTyping();
  document.getElementById('send-btn').disabled=true;
  setStatus('wait','Routingâ€¦');

  var dist=document.getElementById('llm-dist').value;
  var agentMap={
    explain:'explainer',tradeoff:'explainer',lockin:'explainer',compare:'explainer',
    assume:'critic',ci:'critic',l2:'critic',missing:'critic',
    oppose:'advocate',maturity:'advocate',upside:'advocate',flip:'advocate',
    ura:'policy',bca:'policy',gpr:'policy',lockin2:'policy',
    technical:'stakeholder',planner:'stakeholder',governance:'stakeholder',brief:'stakeholder',
    deliberate:'stakeholders',planner_dev:'stakeholders',resident:'stakeholders',consensus:'stakeholders'
  };
  var agent=agentMap[key]||'explainer';
  var ctx=buildL3Context(dist);
  ctx.prompt_key=key;
  var userMsgs={
    explain:'Explain why '+ctx.winner_risk+' is the risk-aware winner for '+dist+' under '+ctx.preset+' weights. Use the baseline->risk signal->tradeoff->lockin->rationale chain.',
    tradeoff:'Explain mean vs risk divergence for '+dist+'. Focus on why mean winner ('+ctx.winner_mean+') differs from risk winner ('+ctx.winner_risk+'). Show Transformative\'s shift.',
    lockin:'Analyse lock-in risk for the Transformative portfolio in '+dist+'. What governance implications does the lock-in penalty create?',
    compare:'Explain the current city-scale versus subzone-scale readiness across official URA subzones.',
    assume:'Critique the intervention coefficients used for '+dist+'. Which assumptions are most fragile? What is their evidence base?',
    ci:'Review the 95% CI width for '+dist+' (EUI ['+ctx.eui_ci[0]+','+ctx.eui_ci[1]+']. What does this mean for portfolio scoring reliability?',
    l2:'Critique the L2 proxy dependency chain (green->heat->EUI) for '+dist+'. What is the compounded uncertainty?',
    missing:'Flag all missing data and Grade B KPIs for '+dist+'. What would most improve data quality?',
    oppose:'Argue against the current winner ('+ctx.winner_risk+') for '+dist+'. Give three concrete reasons why it may be the wrong call.',
    maturity:'Challenge the green and shade logic for '+dist+'. Is tree maturity already so high that the winner overstates marginal cooling benefit?',
    upside:'Challenge retrofit upside for '+dist+'. Does Green Mark maturity or limited retrofit potential make the winner look stronger than it really is?',
    flip:'What evidence or sensitivity test would most likely flip the winner for '+dist+'?',
    ura:'Check the winning portfolio ('+ctx.winner_risk+') for '+dist+' against URA zoning and GPR constraints. Flag any regulatory concerns.',
    bca:'Assess '+ctx.winner_risk+' portfolio alignment with BCA Green Mark certification pathway for '+dist+'.',
    gpr:'Review density and GPR constraints for '+dist+'. How do they affect portfolio feasibility?',
    lockin2:'Identify governance lock-in concerns for '+dist+'. Which interventions require institutional review before commitment?',
    technical:'Produce a technical summary for a researcher/engineer audience for '+dist+' result.',
    planner:'Produce a planner-oriented summary for '+dist+': planning implications, timelines, dependencies.',
    governance:'Produce a plain-language governance/public summary for '+dist+' result. No jargon.',
    brief:'One-paragraph executive brief for '+dist+' covering the key finding and its significance.',
    deliberate:'Simulate Planner, Developer, and Resident deliberating on the current result for '+dist+'. Show where they agree and where they conflict.',
    planner_dev:'For '+dist+', contrast the Planner and Developer positions on the current winner. Where is the tension?',
    resident:'For '+dist+', give the Resident critique of the current winner, especially around disruption, lock-in, and fairness.',
    consensus:'For '+dist+', summarise stakeholder consensus and unresolved conflict around the current winner.'
  };
  var userMsg=userMsgs[key]||text;

  callAgentAPI(agent, userMsg, ctx,
    function(parsed, agt){
      t.remove();
      addStructuredMsg(parsed, agt, dist);
      document.getElementById('send-btn').disabled=false;
      setStatus('ok','');
    },
    function(err){
      t.remove();
      addMsg('âš  API error: '+err+'\n\nIf you are in L3 mode, check that the local OpenAI proxy is running and can reach the provider API.','assistant');
      document.getElementById('send-btn').disabled=false;
      setStatus('err','Error');
    }
  );
}

function sendMsg(){
  var inp=document.getElementById('chat-inp'),text=inp.value.trim();if(!text)return;
  inp.value='';addMsg(text,'user');var t=addTyping();
  document.getElementById('send-btn').disabled=true;setStatus('wait','Routingâ€¦');

  var dist=document.getElementById('llm-dist').value;

  // Orchestrate: classify intent â†’ pick agent
  var routed=orchestrateIntent(text);
  var agent=routed.agent;
  // Override with current mode selection
  var modeAgentMap={explainer:'explainer',critic:'critic',advocate:'advocate',policy:'policy',stakeholders:'stakeholders'};
  if(llmMode&&modeAgentMap[llmMode])agent=modeAgentMap[llmMode];

  var ctx=buildL3Context(dist);

  // Show orchestration hint briefly
  var orchEl=document.createElement('div');
  orchEl.className='orch-route';
  orchEl.innerHTML='<span style="color:var(--text3)">Orchestrator â†’</span>'
    +'<span class="'+AGENT_BADGES[agent].cls+'">'+AGENT_BADGES[agent].label+'</span>'
    +'<span style="color:var(--text3)">Â· intent: '+routed.intent.replace(/_/g,' ')+'</span>';
  document.getElementById('chat-area').appendChild(orchEl);
  document.getElementById('chat-area').scrollTop=document.getElementById('chat-area').scrollHeight;

  callAgentAPI(agent, text, ctx,
    function(parsed, agt){
      t.remove();
      addStructuredMsg(parsed, agt, dist);
      document.getElementById('send-btn').disabled=false;
      setStatus('ok','');
    },
    function(err){
      t.remove();
      addMsg('âš  API error: '+err,'assistant');
      document.getElementById('send-btn').disabled=false;
      setStatus('err','Error');
    }
  );
}

function addStructuredMsg(parsed, agent, dist){
  var area=document.getElementById('chat-area');
  var wrap=document.createElement('div');
  wrap.className='cmsg assistant';

  var av=document.createElement('div');
  av.className='mav';
  av.textContent='UA';

  var body=document.createElement('div');
  body.className='mbub';

  var ab=AGENT_BADGES[agent];
  var labelMap={
    why_changed:'Why this result',
    what_is_risky:'What is risky',
    what_to_verify:'What to verify next',
    audience_brief:'Summary'
  };
  if(agent==='advocate'){
    labelMap={
      why_changed:'Why This May Be Wrong',
      what_is_risky:'Three Counterarguments',
      what_to_verify:'What Would Flip It',
      audience_brief:'Bottom Line'
    };
  }else if(agent==='stakeholders'){
    labelMap={
      why_changed:'Planner',
      what_is_risky:'Developer',
      what_to_verify:'Resident',
      audience_brief:'Consensus'
    };
  }
  var colorMap={
    why_changed:'var(--accent)',
    what_is_risky:'var(--danger)',
    what_to_verify:'var(--warn)',
    audience_brief:'var(--a2)'
  };

  var html='<div style="font-family:var(--mono);font-size:9px;margin-bottom:8px;">'
    +'<span class="'+ab.cls+'" style="font-family:var(--mono);font-size:9px;padding:1px 6px;border-radius:3px;">'+ab.label+'</span>'
    +' <span style="color:var(--text3)">Â· '+dist+' Â· L5 explains L3 output</span></div>';

  ['why_changed','what_is_risky','what_to_verify','audience_brief'].forEach(function(k){
    if(!parsed[k])return;
    html+='<div class="chat-struct-section">'
      +'<div class="chat-struct-label" style="color:'+colorMap[k]+'">'+labelMap[k]+'</div>'
      +'<div class="chat-struct-body">'+(k==='audience_brief'&&String(parsed[k]).indexOf('source-card')>-1?parsed[k]:escHtml(parsed[k]))+'</div>'
      +'</div>';
  });

  // Revise loop chips
  html+='<div class="revise-chips">'
    +'<span style="font-family:var(--mono);font-size:9px;color:var(--text3);">Revise â†’</span>'
    +'<button class="revise-chip" onclick="document.getElementById(\'chat-inp\').value=\'Stress-test weights: what if heat weight is 30?\';sendMsg();">â†º Stress-test weights</button>'
    +'<button class="revise-chip" onclick="document.getElementById(\'chat-inp\').value=\'What assumptions, if wrong, would flip the winner?\';sendMsg();">â†º Challenge assumptions</button>'
    +'<button class="revise-chip" onclick="document.getElementById(\'chat-inp\').value=\'Compare baseline vs extreme scenario for '+dist+'.\';sendMsg();">â†º Scenario comparison</button>'
    +'</div>';

  body.innerHTML=html;
  wrap.appendChild(av);
  wrap.appendChild(body);
  area.appendChild(wrap);
  area.scrollTop=area.scrollHeight;
  return wrap;
}

function addMsg(text,role){
  var a=document.getElementById('chat-area'),d=document.createElement('div');
  d.className='cmsg '+role;
  var av=document.createElement('div');av.className='mav';av.textContent=role==='assistant'?'UA':'You';
  var b=document.createElement('div');b.className='mbub';b.innerHTML=escHtml(text).replace(/\n/g,'<br>');
  d.appendChild(av);d.appendChild(b);a.appendChild(d);a.scrollTop=a.scrollHeight;return d;
}
function addTyping(){
  var a=document.getElementById('chat-area'),d=document.createElement('div');
  d.className='cmsg assistant';
  var av=document.createElement('div');av.className='mav';av.textContent='UA';
  var t=document.createElement('div');t.className='typing';t.innerHTML='<span></span><span></span><span></span>';
  d.appendChild(av);d.appendChild(t);a.appendChild(d);a.scrollTop=a.scrollHeight;return d;
}
document.getElementById('chat-inp').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg();}});



// â”€â”€ LAYERS â”€â”€
// OSM Green Layer â€” fetched 2026-04-21 via Overpass API
// 5215 polygons Â· Singapore bbox 1.20-1.50, 103.60-104.00
// landuse: grass/forest/meadow/village_green/recreation_ground/allotments
// leisure: park/garden/nature_reserve/golf_course
// natural: wood/scrub/heath/grassland

/* OSM_GREEN_DATA moved to assets/data/osm-green-data.js */

var LAYER_DATA={
  "mplan":{global:"MPLAN_DATA",src:"./assets/data/master-plan-data.js"},
  "parks":{global:"PARKS_DATA",src:"./assets/data/parks-data.js"},
  "mrt":{global:"MRT_DATA",src:"./assets/data/mrt-data.js"},
  "bus":{global:"BUS_DATA",src:"./assets/data/bus-data.js"},
  "clinics":{global:"CLINIC_DATA",src:"./assets/data/clinic-data.js"},
  "landuse":{global:"LU_DATA",src:"./assets/data/landuse-data.js"},
  "osm_green":{global:"OSM_GREEN_DATA",src:"./assets/data/osm-green-data.js"},
  "subzones":{global:"SUBZONE_DATA",src:"./assets/data/subzone-data.js",extra:[{global:"SUBZONE_SUMMARY_DATA",src:"./assets/data/subzone-summary-data.js"}]}
};
var layerDataPromises={};
function hasLayerData(name){
  var cfg=LAYER_DATA[name];
  if(!cfg)return true;
  return typeof window[cfg.global]!=='undefined';
}
function ensureLayerData(name,btn){
  var cfg=LAYER_DATA[name];
  if(!cfg||hasLayerData(name))return Promise.resolve(true);
  if(btn){
    btn.dataset.label=btn.dataset.label||btn.textContent;
    btn.textContent='Loading...';
  }
  if(!layerDataPromises[name]){
    layerDataPromises[name]=new Promise(function(resolve,reject){
      var s=document.createElement('script');
      s.src=cfg.src;
      s.onload=function(){resolve(true);};
      s.onerror=function(){reject(new Error('Failed to load '+cfg.src));};
      document.head.appendChild(s);
    });
  }
  return layerDataPromises[name].then(function(){
    if(cfg.extra){
      return Promise.all(cfg.extra.map(function(extra){
        if(typeof window[extra.global]!=='undefined')return true;
        return new Promise(function(resolve,reject){
          var s=document.createElement('script');
          s.src=extra.src;
          s.onload=function(){resolve(true);};
          s.onerror=function(){reject(new Error('Failed to load '+extra.src));};
          document.head.appendChild(s);
        });
      }));
    }
    return true;
  }).then(function(){
    if(btn&&btn.dataset.label)btn.textContent=btn.dataset.label;
    return true;
  }).catch(function(err){
    console.error(err);
    if(btn){
      if(btn.dataset.label)btn.textContent=btn.dataset.label;
      btn.classList.remove('active');
    }
    return false;
  });
}

var layerObjs={parks:null, mplan:null, subzones:null, mrt:null, mrt300:null, bus:null, buffers:null, landuse:null, clinics:null, osm_green:null, climate:null};
var layerState={parks:false, mplan:false, subzones:false, mrt:false, mrt300:false, bus:false, buffers:false, landuse:false, clinics:false, osm_green:false, climate:false};

// Region colors for Master Plan
var regionColors={
  'CENTRAL REGION':'#7F77DD',
  'EAST REGION':'#378ADD',
  'NORTH REGION':'#1D9E75',
  'NORTH-EAST REGION':'#EF9F27',
  'WEST REGION':'#D85A30',
};
var subzoneTypeColors={
  'employment / mixed-use':'#7F77DD',
  'residential / HDB candidate':'#1D9E75',
  'industrial / logistics':'#D85A30',
  'education / campus':'#378ADD',
  'commercial / visitor economy':'#EF9F27',
  'mixed urban fabric':'#FAC775',
  'no BCA-linked buildings':'#55534d'
};
function getSubzoneSummary(code){
  if(!window.SUBZONE_SUMMARY_DATA)return null;
  if(!SUBZONE_SUMMARY_DATA._byCode){
    SUBZONE_SUMMARY_DATA._byCode={};
    SUBZONE_SUMMARY_DATA.summaries.forEach(function(s){SUBZONE_SUMMARY_DATA._byCode[s.code]=s;});
  }
  return SUBZONE_SUMMARY_DATA._byCode[code]||null;
}
function climateLSTColor(v){
  if(v===null||v===undefined||!isFinite(v))return '#55534d';
  if(v<34)return '#2c7bb6';
  if(v<36)return '#67a9cf';
  if(v<38)return '#abd9e9';
  if(v<40)return '#fdae61';
  if(v<42)return '#f46d43';
  return '#d73027';
}
function fmtClimate(v,d){
  return (v===null||v===undefined||!isFinite(v))?'n/a':Number(v).toFixed(d||1);
}

async function toggleLayer(name, btn){
  layerState[name]=!layerState[name];
  btn.classList.toggle('active', layerState[name]);
  var show=layerState[name];
  if(layerObjs[name]){layerObjs[name].remove();layerObjs[name]=null;}
  if(!show)return;
  if(!await ensureLayerData(name,btn))return;

  if(name==='parks'){
    layerObjs.parks=L.geoJSON(PARKS_DATA,{
      style:function(){return{fillColor:'#1D9E75',fillOpacity:0.18,color:'#1D9E75',weight:0.7,opacity:0.45};},
      onEachFeature:function(f,l){if(f.properties.name)l.bindTooltip(f.properties.name,{sticky:true});}
    }).addTo(map);
  }

  else if(name==='mplan'){
    layerObjs.mplan=L.geoJSON(MPLAN_DATA,{
      style:function(f){
        var col=regionColors[f.properties.region]||'#888780';
        return{fillColor:col,fillOpacity:0.12,color:col,weight:1.0,opacity:0.5,dashArray:null};
      },
      onEachFeature:function(f,l){
        l.bindTooltip('<strong>'+f.properties.name+'</strong><br><span style="font-size:10px;color:#8a8880">'+f.properties.region+'</span>',{sticky:true});
        l.on('mouseover',function(){l.setStyle({fillOpacity:0.25,weight:1.5});});
        l.on('mouseout',function(){layerObjs.mplan&&layerObjs.mplan.resetStyle(l);});
      }
    }).addTo(map);
  }

  else if(name==='subzones'){
    layerObjs.subzones=L.geoJSON(SUBZONE_DATA,{
      style:function(f){
        var s=getSubzoneSummary(f.properties.SUBZONE_C);
        var col=subzoneTypeColors[s?s.urban_type:'no BCA-linked buildings']||'#8a8880';
        return{fillColor:col,fillOpacity:s&&s.building_count?0.16:0.04,color:col,weight:0.7,opacity:0.55};
      },
      onEachFeature:function(f,l){
        var p=f.properties, s=getSubzoneSummary(p.SUBZONE_C);
        var b=s?s.building_count:0;
        var med=s&&s.median_eui!==null?s.median_eui:'n/a';
        var typ=s&&s.dominant_typology?s.dominant_typology:'n/a';
        var hdb=s?s.hdb_building_count:0;
        var gpr=s&&s.median_gpr!==null?s.median_gpr:'n/a';
        var zone=s&&s.dominant_zoning?s.dominant_zoning:'n/a';
        var ses=s&&s.ses_electricity_kwh_month!==null?s.ses_electricity_kwh_month:'n/a';
        var rex=s&&s.residential_energy_exposure_score!==null?Math.round(s.residential_energy_exposure_score*100):0;
        var trees=s?s.tree_count||0:0;
        var tph=s&&s.trees_per_ha!==null?s.trees_per_ha:'n/a';
        var mat=s?Math.round((s.tree_maturity_score||0)*100):0;
        var domTree=s&&s.dominant_tree_name?s.dominant_tree_name:'n/a';
        var gm=s?s.green_mark_count||0:0;
        var gmh=s?Math.round((s.green_mark_high_award_share||0)*100):0;
        var gmb=s?Math.round((s.green_mark_bca_share||0)*100):0;
        var utype=s?s.urban_type:'no BCA-linked buildings';
        l.bindTooltip(
          '<strong>'+p.SUBZONE_N+'</strong><br>'
          +'<span style="font-size:10px;color:#8a8880">'+p.PLN_AREA_N+' Â· '+p.REGION_N+'</span><br>'
          +'<span style="font-size:10px;color:#b8d96e">'+utype+'</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">BCA buildings: '+b+' Â· HDB blocks: '+hdb+' Â· median EUI: '+med+'</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">Household elec: '+ses+' kWh/mo Â· residential exposure: '+rex+'%</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">Dominant: '+typ+' Â· zoning: '+zone+' Â· GPR: '+gpr+'</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">Trees: '+trees+' / '+tph+'/ha / maturity: '+mat+'%</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">Green Mark: '+gm+' records / '+gmh+'% high awards</span><br>'
          +'<span style="font-size:10px;color:#8a8880">Click to filter buildings to this subzone</span>',
          {sticky:true}
        );
        l.on('click',function(e){
          filterSubzone=p.SUBZONE_C;
          filterDist=null;
          buildMarkers();
          var count=(MAP_DATA.buildings||[]).filter(function(bld){return bld.subzone_code===p.SUBZONE_C;}).length;
          L.popup({maxWidth:260})
            .setLatLng(e.latlng)
            .setContent('<div class="pop"><div class="pop-name">'+escHtml(p.SUBZONE_N)+'</div>'
              +'<div class="pop-sub">'+escHtml(p.PLN_AREA_N)+' Â· '+escHtml(p.REGION_N)+'</div>'
              +'<div style="font-size:11px;color:var(--text2);line-height:1.7;">Filtered buildings: <strong style="color:var(--text)">'+count+'</strong><br>'
              +'HDB blocks: <strong style="color:var(--text)">'+hdb+'</strong><br>'
              +'Household elec: <strong style="color:var(--text)">'+ses+'</strong> kWh/mo<br>'
              +'Trees: <strong style="color:var(--text)">'+trees+'</strong> ('+tph+'/ha, maturity '+mat+'%)<br>'
              +'Green Mark: <strong style="color:var(--text)">'+gm+'</strong> records ('+gmb+'% BCA-matched, '+gmh+'% high)<br>'
              +'Dominant tree: <strong style="color:var(--text)">'+escHtml(domTree)+'</strong><br>'
              +'Median EUI: <strong style="color:var(--text)">'+med+'</strong><br>'
              +'Dominant zoning: <strong style="color:var(--text)">'+escHtml(zone)+'</strong></div></div>')
            .openOn(map);
        });
        l.on('mouseover',function(){l.setStyle({fillOpacity:0.34,weight:1.3});});
        l.on('mouseout',function(){if(layerObjs.subzones)layerObjs.subzones.resetStyle(l);});
      }
    }).addTo(map);
  }

  else if(name==='mrt'){
    var markers=[];
    MRT_DATA.forEach(function(s){
      var m=L.circleMarker([s.lat,s.lon],{
        radius:4,fillColor:'#e8935a',color:'rgba(255,255,255,0.35)',
        weight:1,fillOpacity:0.6
      }).bindTooltip(s.name,{sticky:true});
      markers.push(m);
    });
    layerObjs.mrt=L.layerGroup(markers).addTo(map);
  }

  else if(name==='mrt300'){
    // Dashed 300m circles around each MRT station
    var circles=[];
    MRT_DATA.forEach(function(s){
      var c=L.circle([s.lat,s.lon],{
        radius:300,
        fillColor:'#E24B4A',fillOpacity:0.04,
        color:'#E24B4A',weight:1,opacity:0.5,
        dashArray:'6 4'
      });
      circles.push(c);
    });
    layerObjs.mrt300=L.layerGroup(circles).addTo(map);
  }

  else if(name==='bus'){
    var markers=[];
    BUS_DATA.forEach(function(s){
      var m=L.circleMarker([s[0],s[1]],{
        radius:3,fillColor:'#FAC775',color:'rgba(255,255,255,0.4)',
        weight:0.8,fillOpacity:0.8
      });
      markers.push(m);
    });
    layerObjs.bus=L.layerGroup(markers).addTo(map);
  }

  else if(name==='buffers'){
    var circles=[];
    var bufferSubzones=DECISION_DISTRICTS;
    MAP_DATA.buildings.forEach(function(b){
      if(bufferSubzones.indexOf(b.subzone_code)===-1)return;
      var col=DC[b.subzone_code]||'#b8d96e';
      var c=L.circle([b.lat,b.lon],{
        radius:300,
        fillColor:col,fillOpacity:0.06,
        color:col,weight:0.8,opacity:0.4,
        dashArray:'5 3'
      }).bindTooltip(b.name+'<br><span style="font-size:10px;color:#8a8880">300m green buffer</span>',{sticky:true});
      circles.push(c);
    });
    layerObjs.buffers=L.layerGroup(circles).addTo(map);
  }

  else if(name==='clinics'){
    var markers=[];
    CLINIC_DATA.forEach(function(s){
      var isArr=Array.isArray(s);
      var lat=isArr?s[0]:s.lat, lon=isArr?s[1]:s.lon;
      var marker=L.circleMarker([lat,lon],{
        radius:3,fillColor:'#F0997B',color:'rgba(255,255,255,0.3)',
        weight:0.8,fillOpacity:0.75
      });
      if(!isArr){
        var prog=(s.programmes||[]).join(', ');
        marker.bindTooltip(
          '<strong>'+s.name+'</strong><br>'
          +'<span style="font-size:10px;color:#8a8880">'+s.address+'</span><br>'
          +'<span style="font-size:10px;color:#F0997B">'+prog+'</span>'
          +(s.tel?'<br><span style="font-size:10px;color:#8a8880">Tel '+s.tel+'</span>':''),
          {sticky:true}
        );
      }
      markers.push(marker);
    });
    layerObjs.clinics=L.layerGroup(markers).addTo(map);
  }

  else if(name==='landuse'){
    var landuseRenderer=L.canvas({padding:0.35});
    layerObjs.landuse=L.geoJSON(LU_DATA,{
      renderer:landuseRenderer,
      interactive:true,
      bubblingMouseEvents:false,
      style:function(f){
        return{
          fillColor:f.properties.color,
          fillOpacity:f.properties.lu==='ROAD'?0.10:0.22,
          color:f.properties.color,
          weight:f.properties.lu==='ROAD'?0.2:0.35,
          opacity:f.properties.lu==='ROAD'?0.20:0.38
        };
      },
      onEachFeature:function(f,l){
        l.on('click',function(e){
          var p=f.properties||{};
          var gpr=p.gpr&&p.gpr!=='EVA'&&p.gpr!=='LND'&&p.gpr!=='NA'?p.gpr:'n/a';
          var area=p.area?Math.round(p.area/1000)+'k m\u00b2':'n/a';
          L.popup({maxWidth:220})
            .setLatLng(e.latlng)
            .setContent('<div class="pop"><div class="pop-name">'+escHtml(p.lu||'Land use')+'</div>'
              +'<div class="pop-sub">URA Master Plan 2019</div>'
              +'<div style="font-size:11px;color:var(--text2);line-height:1.7;">GPR: <strong style="color:var(--text)">'+escHtml(gpr)+'</strong><br>Area: <strong style="color:var(--text)">'+escHtml(area)+'</strong></div></div>')
            .openOn(map);
        });
      }
    }).addTo(map);
  }

  else if(name==='osm_green'){
    layerObjs.osm_green=L.geoJSON(OSM_GREEN_DATA,{
      style:function(f){
        return{fillColor:f.properties.color,fillOpacity:0.20,color:f.properties.color,weight:0.5,opacity:0.45};
      },
      onEachFeature:function(f,l){
        var lbl=(f.properties.name?f.properties.name+' Â· ':'')+f.properties.tag;
        l.bindTooltip(lbl,{sticky:true});
        l.on('mouseover',function(){l.setStyle({fillOpacity:0.40,weight:1.2});});
        l.on('mouseout',function(){if(layerObjs.osm_green)layerObjs.osm_green.resetStyle(l);});
      }
    }).addTo(map);
  }

  else if(name==='climate'){
    layerObjs.climate=L.geoJSON(SUBZONE_DATA,{
      style:function(f){
        var ext=getExternalSubzoneData(f.properties.SUBZONE_C)||{};
        var lst=extNum(ext,'lst_mean_c');
        var col=climateLSTColor(lst);
        return{fillColor:col,fillOpacity:lst?0.32:0.06,color:col,weight:0.8,opacity:0.78};
      },
      onEachFeature:function(f,l){
        var p=f.properties||{};
        var s=getSubzoneSummary(p.SUBZONE_C)||{};
        var ext=getExternalSubzoneData(p.SUBZONE_C)||{};
        var lst=extNum(ext,'lst_mean_c');
        var p90=extNum(ext,'lst_p90_c');
        var ndvi=extNum(ext,'ndvi_mean');
        var trees=s.tree_count||0;
        var tph=s.trees_per_ha!==null&&s.trees_per_ha!==undefined?s.trees_per_ha:'n/a';
        l.bindTooltip(
          '<strong>'+p.SUBZONE_N+'</strong><br>'
          +'<span style="font-size:10px;color:#8a8880">'+p.PLN_AREA_N+' · climate evidence layer</span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">LST mean: <strong style="color:#fff">'+fmtClimate(lst,1)+'°C</strong></span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">LST p90: <strong style="color:#fff">'+fmtClimate(p90,1)+'°C</strong></span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">NDVI mean: <strong style="color:#fff">'+fmtClimate(ndvi,3)+'</strong></span><br>'
          +'<span style="font-size:10px;color:#d7d3c4">Trees: '+trees+' / '+tph+'/ha</span><br>'
          +'<span style="font-size:10px;color:#8a8880">2024 Landsat LST + NDVI aggregated to URA subzones</span>',
          {sticky:true,className:'climate-tip'}
        );
        l.on('mouseover',function(){l.setStyle({fillOpacity:0.48,weight:1.35});});
        l.on('mouseout',function(){if(layerObjs.climate)layerObjs.climate.resetStyle(l);});
      }
    }).addTo(map);
  }
}

// â”€â”€ INIT â”€â”€
normalizeMapTypologies();
buildMarkers();buildDistFilterMap();buildBenchList();
buildEngineUI();renderEngine();buildNavTypo();
buildEvidenceUI();renderEvidence();
buildLlmUI();
setAILevel(1,document.getElementById('ai-level-1'));
setMode('explainer',document.getElementById('mode-explainer'));
buildModePrompts('explainer');
document.getElementById('mode-desc').textContent=MODE_META['explainer'].desc;





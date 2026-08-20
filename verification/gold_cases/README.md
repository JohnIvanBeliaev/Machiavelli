# Hand-worked gold cases

Each assertion in `test_gold_cases.py` includes the complete arithmetic next to the expected value. These cases are deliberately scalar and independent of the frozen production export.

| Case | Manual calculation |
|---|---|
| G01 | `(20×.5+10×.5)×4=60` |
| G02 | `.85×60+.15×20−60=−6`, clamp to `−5.5`, mean `54.5` |
| G03 | `.45×10+.55×20=15.5` |
| G04 | `p05=50−10=40`, tail `37.2`, risk `47` |
| G05 | `max(0,4−10)=0`, risk `2.8` |
| G06 | exact full-precision tie gives `{A,B}` |
| G07 | `10.04` and `10.03` both display `10.0`, ranks remain 1 and 2 |
| G08 | any very-high-capex intervention is infeasible |
| G09 | exactly one high-capex intervention is admissible with penalty 6 |
| G10 | authoritative `104.2` displays as capped `92`, authority remains `104.2` |


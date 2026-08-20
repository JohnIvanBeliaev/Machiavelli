from dataclasses import dataclass, field, asdict
from typing import Any

@dataclass
class AlternativeResult:
    alternative_id: str
    transformed_values: dict[str, float] = field(default_factory=dict)
    effective_parameters: dict[str, Any] = field(default_factory=dict)
    contributions: dict[str, Any] = field(default_factory=dict)
    core_score: float = 0.0
    aux_score: float = 0.0
    aux_shift: float = 0.0
    mean_score: float = 0.0
    downside_proxy: float = 0.0
    lower_tail_proxy: float = 0.0
    lock_in: float = 0.0
    regret: float | None = 0.0
    final_score: float = 0.0
    feasible: bool = True
    rank: int | None = None
    display: dict[str, float] = field(default_factory=dict)
    def serialise(self): return asdict(self)

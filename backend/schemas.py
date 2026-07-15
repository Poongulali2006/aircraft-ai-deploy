from pydantic import BaseModel

class PredictionCreate(BaseModel):

    engine_id: str

    filename: str

    remaining_cycles: int

    health: str

    risk: str

    recommendation: str
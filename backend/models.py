from sqlalchemy import Column, Integer, String
from database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    engine_id = Column(String)

    filename = Column(String)

    remaining_cycles = Column(Integer)

    health = Column(String)

    risk = Column(String)

    recommendation = Column(String)

    created_at = Column(String)
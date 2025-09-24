from pydantic import Field, BaseModel
from typing import Optional
from datetime import datetime

class PlanBaseSchema(BaseModel):
    total_cost: int
    notes: str
    status: str
    patient_id: int
    dentist_id: int
    clinic_id: int
    is_active: Optional[bool] = True

class PlanCreateSchema(PlanBaseSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class PlanUpdateSchema(PlanBaseSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class PlanResponseSchema(PlanBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

















#   id = Column(Integer, primary_key=True, index= True)
#     total_cost = Column(NUMERIC(10, 2), nullable=False )
#     notes = Column(Text, nullable= False)
#     status= Column(String, nullable= False)
#     patient_id = Column(Integer, nullable= False, index=True)
#     dentist_id = Column(Integer, nullable= False, index=True)
#     clinic_id = Column(Integer, nullable= False, index= True)
#     is_active = Column(Boolean, default= True)
#     created_at = datetime.utcnow()
#     updated_at = datetime.utcnow()


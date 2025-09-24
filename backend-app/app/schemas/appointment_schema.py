from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime, date

class AppointmentBaseSchema(BaseModel):
    appointment_date: date
    notes: str
    patient_id: int
    clinic_id: int
    dentist_id: int
    appointment_status_id: int


class AppointmentCreateSchema(AppointmentBaseSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class AppointmentUpdateSchema(AppointmentBaseSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class AppointmentResponseSchema(AppointmentBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

class config:
    from_attribute = True 















#    id = Column(Integer, primary_key=True, index= True)
#     appointment_date = Column(TIMESTAMP)
#     note = Column(Text)
#     patient_id = Column(Integer, nullable= False, index=True)
#     clinic_id = Column(Integer, nullable= False, index= True)
#     dentist_id = Column(Integer, nullable= False, index=True)
#     appointment_status_id = Column(Integer, nullable=False, index=True)
#     created_at = datetime.utcnow()
#     updated_at = datetime.utcnow()




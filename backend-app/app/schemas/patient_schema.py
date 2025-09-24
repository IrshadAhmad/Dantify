from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime, date

class PatientSchema(BaseModel):
    first_name :str
    last_name: str
    gender: str
    dob : date
    address: str
    city : str
    country :str
    phone : str
    email : EmailStr
    user_id: int
    insurer_id :int
    is_active: Optional[bool] = True


class PatientCreateSchema(PatientSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class PatientUpdateSchema(PatientSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class PatientResponseSchema(PatientSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]



class config:
    from_attribute = True 
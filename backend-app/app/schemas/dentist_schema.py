from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Dict, Optional

class DentistSchedule(BaseModel):
    start: str
    end: str

class DentistBaseSchema(BaseModel):
    first_name: str
    last_name: str
    gender: str
    address: str
    city: str
    country: str
    phone: str
    email: EmailStr
    specialization: str
    # schedule: Dict[str, DentistSchedule]  # JSONB will be represented as a dictionary
    user_id: int
    is_active: Optional[bool] = True
    

class DentistCreateSchema(DentistBaseSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

    class Config:
        from_attributes = True
        example_schema = {
            "first_name": "John",
            "last_name": "Doe",
            "address": "123 Main St",
            "city": "New York",
            "country": "USA",
            "phone": "1234567890",
            "email": "jdoe@example.com",
            "specialization": "Dentist",
            "schedule": {"monday": {"start": "8:00", "end": "17:00"}},
            "is_active": True
        }

class DentistUpdateSchema(DentistBaseSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class DentistResponseSchema(DentistBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional

class ClinicBaseSchema(BaseModel):
    name: str
    address: str
    city: str
    country: str
    phone: str
    email: EmailStr
    is_active: Optional[bool] = True

class ClinicCreateSchema(ClinicBaseSchema):
    password: str
    confirm_password: str
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class ClinicUpdateSchema(ClinicBaseSchema):
    password: str
    confirm_password: str
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class ClinicResponseSchema(ClinicBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

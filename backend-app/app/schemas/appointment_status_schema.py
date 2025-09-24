from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional

class AppointmentStatusBaseSchema(BaseModel):
    name: str
    description: str
    is_active: Optional[bool] = True

class AppointmentStatusCreateSchema(AppointmentStatusBaseSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class AppointmentStatusUpdateSchema(AppointmentStatusBaseSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class AppointmentStatusResponseSchema(AppointmentStatusBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

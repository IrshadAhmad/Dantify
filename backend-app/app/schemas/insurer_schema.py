from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional

class InsurerBaseSchema(BaseModel):
    name: str
    address: str
    city: str
    country: str
    email: str
    phone: str
    is_active: bool

class InsurerCreateSchema(InsurerBaseSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class InsurerUpdateSchema(InsurerBaseSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class InsurerResponseSchema(InsurerBaseSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

# CREATE TABLE insurers (
#     id SERIAL PRIMARY KEY,
#     name VARCHAR(255) NOT NULL,
#     address VARCHAR(255) NOT NULL,
#     city VARCHAR(100) NOT NULL,
#     country VARCHAR(100) NOT NULL,
#     email VARCHAR(255) UNIQUE NOT NULL,
#     phone VARCHAR(20) UNIQUE NOT NULL,
#     is_active BOOLEAN DEFAULT TRUE,
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
# );
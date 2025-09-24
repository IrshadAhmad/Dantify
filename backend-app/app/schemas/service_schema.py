from pydantic import Field, BaseModel
from typing import Optional
from datetime import datetime

class ServiceSchema(BaseModel):
    name: str
    description: str
    price: int
    duration_minutes: int
    is_active: Optional[bool] = True

class ServiceCreateSchema(ServiceSchema):
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class ServiceUpdateSchema(ServiceSchema):
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

class ServiceResponseSchema(ServiceSchema):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

















    
    # id = Column(Integer, primary_key= True, index= True)
    # name = Column(String, nullable= False)
    # description = Column(String, nullable= False)
    # price = Column(Numeric, nullable=False)
    # duration_minutes = Column(Integer, nullable=False)
    # is_active = Column(Boolean, default= True)
    # created_at = datetime.utcnow()
    # updated_at = datetime.utcnow()
 


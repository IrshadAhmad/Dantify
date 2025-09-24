from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, TIMESTAMP
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class ClinicModel(Base):
    __tablename__ = "clinics"

    id = Column(Integer, primary_key=True, index=True)
    name= Column(String(100), nullable=False)
    address = Column(String, nullable=False, index=True)
    city = Column(String, nullable=False)
    country = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email= Column(String, nullable=False)
    user_id = Column(Integer, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()
from datetime import datetime
from typing import Optional
from sqlalchemy import Column, Integer, String, Boolean, TIMESTAMP
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.dialects.postgresql import JSONB

Base = declarative_base()

class DentistModel(Base):
    __tablename__ = "dentists"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, unique=True, nullable=False, index=True)
    last_name = Column(String, unique=True, nullable=False, index=True)
    gender = Column(String, nullable=False)
    address = Column(String, unique=True, nullable=False, index=True)
    city = Column(String, nullable=False)
    country = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email= Column(String, nullable=False)
    specialization = Column(String, nullable=False)
    # schedule = Column(String, nullable=False)
    # schedule = Column(JSONB, nullable=False)
    user_id = Column(Integer, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()

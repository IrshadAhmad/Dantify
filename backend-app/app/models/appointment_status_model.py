from sqlalchemy import Column, Integer, String, Boolean, TIMESTAMP
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()
class AppointmentStatusModel(Base):
    __tablename__ = "appointment_status"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(String, nullable=False)
    is_active = Column(Boolean, nullable=False, default= True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()









# CREATE TABLE appointment_status (
#     id SERIAL PRIMARY KEY,
#     name VARCHAR(50) NOT NULL UNIQUE,
#     description VARCHAR(255),
#     is_active BOOLEAN DEFAULT TRUE,
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
# );
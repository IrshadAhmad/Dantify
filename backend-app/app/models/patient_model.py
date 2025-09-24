from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, Integer, Boolean, String, Date
from datetime import datetime

Base = declarative_base()

class PatientModel(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    gender = Column(String, nullable=False, index=True)
    dob = Column(Date, nullable=False)
    address = Column(String, nullable=False)
    city = Column(String, nullable=False, index=True)
    country = Column(String, nullable=False, index=True)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)
    user_id = Column(Integer, nullable=False, index=True)
    insurer_id = Column(Integer, nullable=False, index=True)
    is_active = Column(Boolean, default=True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()
  









# CREATE TABLE patients (
#     id SERIAL PRIMARY KEY,
#     first_name VARCHAR(100) NOT NULL,
#     last_name VARCHAR(100) NOT NULL,
#     gender VARCHAR(10) NOT NULL,
#     dob DATE NOT NULL,
#     address VARCHAR(255) NOT NULL,
#     city VARCHAR(100) NOT NULL,
#     country VARCHAR(100) NOT NULL,
#     phone VARCHAR(20) NOT NULL,
#     email VARCHAR(100),
#     user_id INTEGER NOT NULL,
#     insurer_id INTEGER NOT NULL,
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users (id),
#     CONSTRAINT fk_insurer FOREIGN KEY (insurer_id) REFERENCES insurers (id)
# );
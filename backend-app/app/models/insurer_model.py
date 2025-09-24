from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, TIMESTAMP
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class InsurerModel(Base):
    __tablename__ = "insurers"

    id = Column(Integer, primary_key=True, index=True)
    name= Column(String(100), nullable=False)
    address = Column(String, nullable=False)
    city = Column(String, nullable=False)
    country = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()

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
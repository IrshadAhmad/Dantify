from sqlalchemy import Integer, String, Numeric, Boolean, Column;
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class ServiceModel(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key= True, index= True)
    name = Column(String, nullable= False)
    description = Column(String, nullable= False)
    price = Column(Numeric(10, 2), nullable=False)
    duration_minutes = Column(Integer, nullable=False)
    is_active = Column(Boolean, default= True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()
 







# CREATE TABLE services (
#     id SERIAL PRIMARY KEY,
#     name VARCHAR(100) NOT NULL,
#     description VARCHAR(255),
#     price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
#     duration_minutes INT NOT NULL, -- Estimated duration of the service in minutes
#     is_active BOOLEAN DEFAULT TRUE,
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
# );
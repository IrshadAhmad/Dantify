from sqlalchemy import Column, String, Text, Boolean, NUMERIC, Integer
from datetime import datetime
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class PlanModel(Base):
    __tablename__ = "treatment_plans"

    id = Column(Integer, primary_key=True, index= True)
    total_cost = Column(NUMERIC(10, 2), nullable=False )
    notes = Column(Text, nullable= False)
    status= Column(String, nullable= False)
    patient_id = Column(Integer, nullable= False, index=True)
    dentist_id = Column(Integer, nullable= False, index=True)
    clinic_id = Column(Integer, nullable= False, index= True)
    is_active = Column(Boolean, default= True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()











# CREATE TABLE treatment_plans (
#     id SERIAL PRIMARY KEY,
#     total_cost NUMERIC(10, 2) DEFAULT 0.00,
#     notes TEXT,
#     status VARCHAR(50) DEFAULT 'Proposed', -- Example statuses: Proposed, Ongoing, Completed
#     patient_id INT NOT NULL,
#     dentist_id INT NOT NULL,
#     clinic_id INT NOT NULL,
#     is_active BOOLEAN DEFAULT TRUE, -- Soft delete
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
#     CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
#     CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
# );

from datetime import datetime
from sqlalchemy import Column, Integer, TIMESTAMP, Text
from sqlalchemy.ext.declarative import declarative_base


Base = declarative_base()


class AppointmentModel(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index= True)
    appointment_date = Column(TIMESTAMP)
    notes = Column(Text)
    patient_id = Column(Integer, nullable= False, index=True)
    clinic_id = Column(Integer, nullable= False, index= True)
    dentist_id = Column(Integer, nullable= False, index=True)
    appointment_status_id = Column(Integer, nullable=False, index=True)
    created_at = datetime.utcnow()
    updated_at = datetime.utcnow()





# CREATE TABLE appointments (
#     id SERIAL PRIMARY KEY,
#     appointment_date TIMESTAMP,
#     notes TEXT,
#     patient_id INTEGER NOT NULL,
#     clinic_id INTEGER NOT NULL,
#     dentist_id INTEGER NOT NULL,
#     appointment_status_id INTEGER NOT NULL,
#     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#     CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
#     CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
#     CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id)
# );
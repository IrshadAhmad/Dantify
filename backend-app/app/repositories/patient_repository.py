# from datetime import datetime
# from sqlalchemy import select, and_, or_
# from sqlalchemy.ext.asyncio import AsyncSession
# from app.models.patient_model import PatientModel
# from app.schemas.patient_schema import PatientCreateSchema
# from app.utils.exceptions import RecordAlreadyExistsException, RecordNotFoundException


# class PatientRepository:
#     @staticmethod
#     async def get_patient_by_email(db: AsyncSession, email: str):
#         result = await db.execute(select(PatientModel).where(PatientModel.email == email))
#         return result.scalars().first()
    
#     @staticmethod
#     async def get_patient_by_phone(db: AsyncSession, phone: str):
#         result = await db.execute(select(PatientModel).where(PatientModel.phone == phone))
#         return result.scalars().first()
    
#     @staticmethod
#     async def get_patient_by_id(db: AsyncSession, patient_id: int):
#         result = await db.execute(select(PatientModel).where(PatientModel.id == patient_id))
#         return result.scalars().first()
    
#     @staticmethod
#     async def get_all_patients(db: AsyncSession, skip: int = 0, limit: int = 10):
#         result = await db.execute(select(PatientModel).offset(skip).limit(limit))
#         return result.scalars().all()
    
#     @staticmethod
#     async def create_patient(db: AsyncSession, patient: PatientCreateSchema):
#         existing_email = await PatientRepository.get_patient_by_email(db, patient.email)
#         if existing_email:
#             raise RecordAlreadyExistsException("Email already exists")
    
#         existing_phone = await PatientRepository.get_patient_by_phone(db, patient.phone)
#         if existing_phone:
#             raise RecordAlreadyExistsException("Email already exists")
        
#         patient_data = patient.model_dump()
#         if isinstance(patient_data["dob"], str):
#             patient_data["dob"] = datetime.strptime(patient_data["dob"], "%d-%m-%Y").date()
        
#         db_patient = PatientModel(**patient.dict())
#         db.add(db_patient)
#         await db.commit()
#         await db.refresh(db_patient)
#         return db_patient
    
#     @staticmethod
#     async def get_patient_by_email_or_phone(db: AsyncSession, email: str = None, phone: str = None, exclude_id: int = None):
#         query = select(PatientModel).where(
#             and_(
#                 or_(PatientModel.email == email, PatientModel.phone == phone),
#                 PatientModel.id != exclude_id
#             )
#         )

#         result = await db.execute(query)
#         return result.scalars().first()
    
#     @staticmethod
#     async def update_patient(db: AsyncSession, patient_id: int, patient_data: dict):
#         result = await db.execute(select(PatientModel).where(PatientModel.id == patient_id))
#         db_patient = result.scalars().first()
        
#         if db_patient:
#             for key, value in patient_data.items():
#                 setattr(db_patient, key, value)

#             await db.commit()
#             await db.refresh(db_patient)
#             return db_patient
    
#         return None  # Return None if patient not found
    
#     # This is soft delete by setting is_active to False, not a physical delete of the record
#     @staticmethod
#     async def delete_patient(db: AsyncSession, patient_id: int):
#         db_patient = await PatientRepository.get_patient_by_id(db, patient_id)

#         if not db_patient:
#             raise RecordNotFoundException("Patient not found")
#         else:
#             db_patient.is_active = False
#             await db.commit()
#             await db.refresh(db_patient)
#         return db_patient

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, or_
from datetime import datetime
from app.models.patient_model import PatientModel
from app.schemas.patient_schema import PatientCreateSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)

class PatientRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_patient_by_email(self, email: str):
        result = await self.db.execute(select(PatientModel).where(PatientModel.email == email))
        return result.scalars().first()
    
    async def get_patient_by_phone(self, phone: str):
        result = await self.db.execute(select(PatientModel).where(PatientModel.phone == phone))
        return result.scalars().first()
    
    async def create_patient(self, patient: PatientCreateSchema):  # Removed `db` parameter    
        patient_data = patient.dict()
        
        if isinstance(patient_data["dob"], str):
            patient_data["dob"] = datetime.strptime(patient_data["dob"], "%d-%m-%Y").date()
        
        db_patient = PatientModel(**patient_data)  # Used `patient_data` instead of `patient.dict()`
        self.db.add(db_patient)
        await self.db.commit()
        await self.db.refresh(db_patient)
        return db_patient

    async def get_patient_by_id(self, patient_id: int):
        result = await self.db.execute(select(PatientModel).where(PatientModel.id == patient_id))
        patient = result.scalars().first()
        if not patient:
            raise RecordNotFoundException("Patient not found")
        return patient

    async def get_all_patients(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(select(PatientModel).offset(skip).limit(limit))
        patients = result.scalars().all()
        if not patients:
            raise RecordNotFoundException("No patient records found")
        return patients

    async def get_patient_by_email_or_phone(self, email: str = None, phone: str = None, exclude_id: int = None):
        conditions = []
        if email:
            conditions.append(PatientModel.email == email)
        if phone:
            conditions.append(PatientModel.phone == phone)

        if not conditions:
            return None  # If no conditions are given, return None

        query = select(PatientModel).where(and_(*conditions, PatientModel.id != exclude_id))

        result = await self.db.execute(query)
        return result.scalars().first()
    
    async def update_patient(self, patient_id: int, patient_data: dict):
        result = await self.db.execute(select(PatientModel).where(PatientModel.id == patient_id))
        patient = result.scalars().first()
        if not patient:
            raise RecordNotFoundException("Patient not found")

        # Update Patient entry
        for key, value in patient_data.items():
            setattr(patient, key, value)

        patient.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(patient)
        return patient

    async def delete_patient(self, patient_id: int):
        result = await self.db.execute(select(PatientModel).where(PatientModel.id == patient_id))
        patient = result.scalars().first()
        if not patient:
            raise RecordNotFoundException("Patient not found")

        patient.is_active = False
        patient.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(patient)
        return patient

from app.repositories.patient_repository import PatientRepository
from app.schemas.patient_schema import PatientCreateSchema, PatientUpdateSchema, PatientResponseSchema
from app.utils.exceptions import (
    EmailOrPhoneAlreadyExistsException,
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class PatientService:
    def __init__(self, patient_repository: PatientRepository):
        self.patient_repository = patient_repository

    async def create_patient(self, patient: PatientCreateSchema):
        # Check if email exists
        existing_email = await self.patient_repository.get_patient_by_email(patient.email)
        if existing_email:
            raise RecordAlreadyExistsException("Email already exists")

        # Check if phone exists
        existing_phone = await self.patient_repository.get_patient_by_phone(patient.phone)
        if existing_phone:
            raise RecordAlreadyExistsException("Phone number already exists")

        patient_data = patient.dict()
        try:
            return await self.patient_repository.create_patient(patient_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def get_patient_by_id(self, patient_id: int):
        try:
            return await self.patient_repository.get_patient_by_id(patient_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def get_all_patients(self, skip: int = 0, limit: int = 10):
        return await self.patient_repository.get_all_patients(skip, limit)

    async def update_patient(self, patient_id: int, patient_data: dict):
        # Ensure patient exists
        existing_patient = await self.patient_repository.get_patient_by_id(patient_id)
        if not existing_patient:
            raise RecordNotFoundException("Patient not found")

        # Check for duplicate email or phone
        duplicate_patient = await self.patient_repository.get_patient_by_email_or_phone(
            email=patient_data.get("email"),
            phone=patient_data.get("phone"),
            exclude_id=patient_id
        )
        if duplicate_patient:
            raise EmailOrPhoneAlreadyExistsException("Email or phone already exists. Please use a different email or phone")

        # Perform update
        updated_patient = await self.patient_repository.update_patient(patient_id, patient_data)
        if not updated_patient:
            raise FailedToUpdateException("Failed to update patient")
        return updated_patient

    async def delete_patient(self, patient_id: int):
        try:
            return await self.patient_repository.delete_patient(patient_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))







# from app.repositories.patient_repository import PatientRepository
# from app.schemas.patient_schema import PatientCreateSchema
# from sqlalchemy.ext.asyncio import AsyncSession
# from app.utils.exceptions import RecordNotFoundException, FailedToUpdateException, EmailOrPhoneAlreadyExistsException

# class PatientService:
#     @staticmethod
#     async def get_patient_by_email(db: AsyncSession, email: str):
#         return await PatientRepository.get_patient_by_email(db, email)
    
#     @staticmethod
#     async def get_patient_by_phone(db: AsyncSession, phone: str):
#         return await PatientRepository.get_patient_by_phone(db, phone)
    
#     @staticmethod
#     async def get_patient_by_id(db: AsyncSession, patient_id: int):
#         return await PatientRepository.get_patient_by_id(db, patient_id)
    
#     @staticmethod
#     async def get_all_patients(db: AsyncSession, skip: int = 0, limit: int = 10):
#         return await PatientRepository.get_all_patients(db, skip, limit)

#     @staticmethod
#     async def create_patient(db: AsyncSession, patient: PatientCreateSchema):
#         return await PatientRepository.create_patient(db, patient)
    
#     # Update patient while checking for duplicate email and phone
#     @staticmethod
#     async def update_patient(db: AsyncSession, patient_id: int, patient_data: dict):
#         # Ensure patient exists
#         existing_patient = await PatientRepository.get_patient_by_id(db, patient_id)
#         if not existing_patient:
#             raise RecordNotFoundException("Patient not found")

#         # Check for duplicate email or phone
#         duplicate_patient = await PatientRepository.get_patient_by_email_or_phone(
#             db,
#             email=patient_data.get("email"),
#             phone=patient_data.get("phone"),
#             exclude_id=patient_id
#         )
#         if duplicate_patient:
#             raise EmailOrPhoneAlreadyExistsException("Email or phone already exists. Please use a different email or phone")

#         # Perform update
#         updated_patient = await PatientRepository.update_patient(db, patient_id, patient_data)
#         if not updated_patient:
#             raise FailedToUpdateException( "Failed to update patient")
#         return updated_patient

#     @staticmethod
#     async def delete_patient(db: AsyncSession, patient_id: int):
#         return await PatientRepository.delete_patient(db, patient_id)
from app.repositories.clinic_repository import ClinicRepository
from app.schemas.clinic_schema import ClinicCreateSchema, ClinicUpdateSchema
from app.core.security import get_password_hash
from app.utils.exceptions import (
    PasswordMismatchException,
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    RegistrationFailedException,
)

class ClinicService:
    def __init__(self, clinic_repository: ClinicRepository):
        self.clinic_repository = clinic_repository

    async def create_clinic(self, clinic: ClinicCreateSchema):
        if clinic.password != clinic.confirm_password:
            raise PasswordMismatchException()

        # Separate fields for Clinic and User tables
        clinic_data = {
            "name": clinic.name,
            "address": clinic.address,
            "city": clinic.city,
            "country": clinic.country,
            "phone": clinic.phone,
            "email": clinic.email,
            "is_active": clinic.is_active,
            "created_at": clinic.created_at,
            "updated_at": clinic.updated_at,
        }

        user_data = {
            "email": clinic.email,
            "password": get_password_hash(clinic.password),  # Ensure password is hashed before saving
            "phone": clinic.phone,
            "role_id": 3,  # Role ID for clinic guards
            "is_active": clinic.is_active,
            "created_at": clinic.created_at,
            "updated_at": clinic.updated_at,
        }

        try:
            return await self.clinic_repository.create_clinic(clinic_data, user_data)
        except Exception as e:
            raise RegistrationFailedException(detail=str(e))

    async def get_clinic_by_id(self, clinic_id: int):
        try:
            return await self.clinic_repository.get_clinic_by_id(clinic_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def get_all_clinics(self, skip: int = 0, limit: int = 10):
        return await self.clinic_repository.get_all_clinics(skip, limit)

    async def update_clinic(self, clinic_id: int, clinic: ClinicUpdateSchema):
        # Separate fields for Clinic and User tables
        clinic_data = {
            "name": clinic.name,
            "address": clinic.address,
            "city": clinic.city,
            "country": clinic.country,
            "phone": clinic.phone,
            "email": clinic.email,
            "is_active": clinic.is_active,
            "updated_at": clinic.updated_at,
        }

        user_data = {
            "email": clinic.email,
            "phone": clinic.phone,
            "is_active": clinic.is_active,
            "updated_at": clinic.updated_at,
        }

        try:
            return await self.clinic_repository.update_clinic(clinic_id, clinic_data, user_data)
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def delete_clinic(self, clinic_id: int):
        try:
            return await self.clinic_repository.delete_clinic(clinic_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
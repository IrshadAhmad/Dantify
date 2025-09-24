from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime
from app.models.clinic_model import ClinicModel
from app.models.user_model import UserModel
from app.utils.exceptions import (
    EmailOrPhoneAlreadyExistsException,
    RecordNotFoundException,
)

class ClinicRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_clinic(self, clinic_data: dict, user_data: dict):
        existing_user = await self.db.execute(
            select(UserModel)
            .where(
                (UserModel.email == user_data["email"]) | (UserModel.phone == user_data["phone"])
            )
        )
        existing_user = existing_user.scalars().first()
        if existing_user:
            raise EmailOrPhoneAlreadyExistsException()

        # Create User entry
        user = UserModel(**user_data)
        self.db.add(user)
        await self.db.flush()  # Flush to get the user ID

        # Create Clinic entry
        clinic_data["user_id"] = user.id
        clinic = ClinicModel(**clinic_data)
        self.db.add(clinic)
        await self.db.commit()
        await self.db.refresh(clinic)
        return clinic

    async def get_clinic_by_id(self, clinic_id: int):
        result = await self.db.execute(
            select(ClinicModel).where(ClinicModel.id == clinic_id)
        )
        clinic = result.scalars().first()
        if not clinic:
            raise RecordNotFoundException("Clinic not found")
        return clinic

    async def get_all_clinics(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(
            select(ClinicModel).offset(skip).limit(limit)
        )
        if not result:
            raise RecordNotFoundException("No clinic records found")
        return result.scalars().all()

    async def update_clinic(self, clinic_id: int, clinic_data: dict, user_data: dict):
        # Fetch the clinic record
        result = await self.db.execute(
            select(ClinicModel).where(ClinicModel.id == clinic_id)
        )
        clinic = result.scalars().first()
        if not clinic:
            raise RecordNotFoundException("Clinic not found")

        # Fetch the associated user record
        result = await self.db.execute(
            select(UserModel).where(UserModel.id == clinic.user_id)
        )
        user = result.scalars().first()
        if not user:
            raise RecordNotFoundException("User not found")

        # Check if the new email or phone already exists in User table (excluding the current user)
        existing_user = await self.db.execute(
            select(UserModel)
            .where(
                (UserModel.email == user_data["email"]) | (UserModel.phone == user_data["phone"])
            )
            .where(UserModel.id != user.id)
        )
        existing_user = existing_user.scalars().first()
        if existing_user:
            raise EmailOrPhoneAlreadyExistsException()

        # Update User entry
        for key, value in user_data.items():
            setattr(user, key, value)

        # Update Clinic entry
        for key, value in clinic_data.items():
            setattr(clinic, key, value)

        clinic.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(clinic)
        return clinic

    async def delete_clinic(self, clinic_id: int):
        result = await self.db.execute(
            select(ClinicModel).where(ClinicModel.id == clinic_id)
        )
        clinic = result.scalars().first()
        if not clinic:
            raise RecordNotFoundException("Clinic not found")

        result = await self.db.execute(
            select(UserModel).where(UserModel.id == clinic.user_id)
        )
        user = result.scalars().first()
        if not user:
            raise RecordNotFoundException("User not found")

        clinic.is_active = False
        user.is_active = False
        clinic.updated_at = datetime.utcnow()
        user.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(clinic)
        return clinic

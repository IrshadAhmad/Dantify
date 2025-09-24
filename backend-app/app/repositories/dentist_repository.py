from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, or_
from datetime import datetime
from app.models.dentist_model import DentistModel
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)

class DentistRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_dentist(self, dentist_data: dict):
        # Check if a dentist with the same name already exists
        existing_dentist = await self.db.execute(
            select(DentistModel).where(DentistModel.name == dentist_data["name"])
        )
        existing_dentist = existing_dentist.scalars().first()
        if existing_dentist:
            raise RecordAlreadyExistsException("Dentist with this name already exists")

        # Create Dentist entry
        dentist = DentistModel(**dentist_data)
        self.db.add(dentist)
        await self.db.commit()
        await self.db.refresh(dentist)
        return dentist

    async def get_dentist_by_id(self, dentist_id: int):
        result = await self.db.execute(
            select(DentistModel).where(DentistModel.id == dentist_id)
        )
        dentist = result.scalars().first()
        if not dentist:
            raise RecordNotFoundException("Dentist not found")
        return dentist

    async def get_all_dentists(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(
            select(DentistModel).offset(skip).limit(limit)
        )
        if not result:
            raise RecordNotFoundException("No dentist records found")
        return result.scalars().all()

    async def update_dentist(self, dentist_id: int, dentist_data: dict):
        # Fetch the dentist record
        result = await self.db.execute(
            select(DentistModel).where(DentistModel.id == dentist_id)
        )
        dentist = result.scalars().first()
        if not dentist:
            raise RecordNotFoundException("Dentist not found")

        # Update Dentist entry
        for key, value in dentist_data.items():
            setattr(dentist, key, value)

        dentist.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(dentist)
        return dentist

    async def delete_dentist(self, dentist_id: int):
        result = await self.db.execute(
            select(DentistModel).where(DentistModel.id == dentist_id)
        )
        dentist = result.scalars().first()
        if not dentist:
            raise RecordNotFoundException("Dentist not found")

        dentist.is_active = False
        dentist.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(dentist)
        return dentist

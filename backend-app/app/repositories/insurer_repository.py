from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, or_
from datetime import datetime
from app.models.insurer_model import InsurerModel
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)

class InsurerRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_insurer(self, insurer_data: dict):
        # Check if a insurer with the same name already exists
        existing_insurer = await self.db.execute(
            select(InsurerModel).where(InsurerModel.name == insurer_data["name"])
        )
        existing_insurer = existing_insurer.scalars().first()
        if existing_insurer:
            raise RecordAlreadyExistsException("Insurer with this name already exists")

        # Create Insurer entry
        insurer = InsurerModel(**insurer_data)
        self.db.add(insurer)
        await self.db.commit()
        await self.db.refresh(insurer)
        return insurer

    async def get_insurer_by_id(self, insurer_id: int):
        result = await self.db.execute(
            select(InsurerModel).where(InsurerModel.id == insurer_id)
        )
        insurer = result.scalars().first()
        if not insurer:
            raise RecordNotFoundException("Insurer not found")
        return insurer

    async def get_all_insurers(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(
            select(InsurerModel).offset(skip).limit(limit)
        )
        if not result:
            raise RecordNotFoundException("No insurer records found")
        return result.scalars().all()

    async def update_insurer(self, insurer_id: int, insurer_data: dict):
        # Fetch the insurer record
        result = await self.db.execute(
            select(InsurerModel).where(InsurerModel.id == insurer_id)
        )
        insurer = result.scalars().first()
        if not insurer:
            raise RecordNotFoundException("Insurer not found")

        # Update Insurer entry
        for key, value in insurer_data.items():
            setattr(insurer, key, value)

        insurer.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(insurer)
        return insurer

    async def delete_insurer(self, insurer_id: int):
        result = await self.db.execute(
            select(InsurerModel).where(InsurerModel.id == insurer_id)
        )
        insurer = result.scalars().first()
        if not insurer:
            raise RecordNotFoundException("Insurer not found")

        insurer.is_active = False
        insurer.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(insurer)
        return insurer

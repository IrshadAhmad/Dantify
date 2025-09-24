from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime
from app.models.plan_model import PlanModel
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)


class PlanRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_plane(self, plan_data: dict):
        plan = PlanModel(**plan_data)
        self.db.add(plan)
        await self.db.commit()
        await self.db.refresh(plan)
        return plan
    

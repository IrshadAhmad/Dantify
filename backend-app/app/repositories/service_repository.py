from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, or_
from app.models.service_model import ServiceModel
from datetime import datetime
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)


class ServiceRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_service(self, service_data: dict):
        existing_service = await self.db.execute(
            select(ServiceModel).where(ServiceModel.name == service_data["name"])
        )
        existing_service = existing_service.scalars().first()

        if existing_service:
            raise RecordAlreadyExistsException("Service with this name already exists")
        
        service = ServiceModel(**service_data)
        self.db.add(service)
        await self.db.commit()
        await self.db.refresh(service)
        return service        

    async def get_service_by_id(self, service_id: int):
        result = await self.db.execute(
            select(ServiceModel).where(ServiceModel.id == service_id)
        )
        service = result.scalars().first()
        if not service:
            raise RecordNotFoundException("Service not found")
        return service
    
    async def get_all_services(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(
            select(ServiceModel).offset(skip).limit(limit)
        )

        if not result:
            raise RecordNotFoundException("No service records found")
        return result.scalars().all()

    async def update_service(self, service_id: int, service_data: dict):
        result = await self.db.execute(
            select(ServiceModel).where(ServiceModel.id == service_id)
        )
        service = result.scalars().first()
        if not service:
            raise RecordNotFoundException("Service not found")
        
        for key, value in service_data.items():
            setattr(service, key, value)

        service.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(service)
        return service
    
    async def delete_service(self, service_id: int):
        result = await self.db.execute(
            select(ServiceModel).where(ServiceModel.id== service_id)
            )
        service = result.scalars().first()

        if not service:
            raise RecordNotFoundException("Service not found")
        
        service.is_active = False
        service.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(service)
        return service




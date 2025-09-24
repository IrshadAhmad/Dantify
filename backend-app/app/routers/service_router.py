from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.service_schema import ServiceCreateSchema, ServiceUpdateSchema, ServiceResponseSchema
from app.services.service_service import ServiceService
from app.repositories.service_repository import ServiceRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

service_router = APIRouter()

@service_router.post("/", response_model=ServiceCreateSchema)
async def create_service(service: ServiceCreateSchema, db: AsyncSession = Depends(get_db)):
    service_repo = ServiceRepository(db)
    service_service = ServiceService(service_repo)
    try:
        return await service_service.create_service(service)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create service "+str(e))
    
@service_router.get("/{service_id}", response_model=ServiceResponseSchema)
async def get_service_by_id(service_id: int, db: AsyncSession = Depends(get_db)):
    service_repo = ServiceRepository(db)
    service_service = ServiceService(service_repo)
    try:
        return await service_service.get_service_by_id(service_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get service "+str(e))

@service_router.get("/", response_model=list[ServiceResponseSchema])
async def get_all_services(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    service_repo = ServiceRepository(db)
    service_service = ServiceService(service_repo)
    try:
        return await service_service.get_all_services(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get services "+str(e))
    
@service_router.put("/{service_id}")
async def update_sevice(service_id: int, service: ServiceUpdateSchema, db: AsyncSession = Depends(get_db)):
    service_repo = ServiceRepository(db)
    service_service = ServiceService(service_repo)
    try:
        return await service_service.update_service(service_id, service)
    
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update service "+str(e))
    
@service_router.delete("/{service_id}", response_model= None)
async def delete_service(service_id: int, db: AsyncSession = Depends(get_db)):
    service_repo = ServiceRepository(db)
    service_service = ServiceService(service_repo)
    try:
        return await service_service.delete_service(service_id)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update clinic "+str(e))
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.clinic_schema import ClinicCreateSchema, ClinicUpdateSchema, ClinicResponseSchema
from app.services.clinic_service import ClinicService
from app.repositories.clinic_repository import ClinicRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

clinic_router = APIRouter()

@clinic_router.post("/", response_model=ClinicResponseSchema)
async def create_clinic(clinic: ClinicCreateSchema, db: AsyncSession = Depends(get_db)):
    clinic_repo = ClinicRepository(db)
    clinic_service = ClinicService(clinic_repo)
    try:
        return await clinic_service.create_clinic(clinic)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create clinic "+str(e))

@clinic_router.get("/{clinic_id}", response_model=ClinicResponseSchema)
async def get_clinic_by_id(clinic_id: int, db: AsyncSession = Depends(get_db)):
    clinic_repo = ClinicRepository(db)
    clinic_service = ClinicService(clinic_repo)
    try:
        return await clinic_service.get_clinic_by_id(clinic_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get clinic "+str(e))
    
@clinic_router.get("/", response_model=list[ClinicResponseSchema])
async def get_all_clinics(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    clinic_repo = ClinicRepository(db)
    clinic_service = ClinicService(clinic_repo)
    try:
        return await clinic_service.get_all_clinics(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get clinics "+str(e))

@clinic_router.put("/{clinic_id}", response_model=ClinicResponseSchema)
async def update_clinic(clinic_id: int, clinic: ClinicUpdateSchema, db: AsyncSession = Depends(get_db)):
    clinic_repo = ClinicRepository(db)
    clinic_service = ClinicService(clinic_repo)
    try:
        return await clinic_service.update_clinic(clinic_id, clinic)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update clinic "+str(e))

@clinic_router.delete("/{clinic_id}")
async def delete_clinic(clinic_id: int, db: AsyncSession = Depends(get_db)):
    clinic_repo = ClinicRepository(db)
    clinic_service = ClinicService(clinic_repo)
    try:
        return await clinic_service.delete_clinic(clinic_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to delete clinic "+str(e))
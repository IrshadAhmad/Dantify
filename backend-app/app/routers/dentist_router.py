from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.dentist_schema import DentistCreateSchema, DentistUpdateSchema, DentistResponseSchema
from app.services.dentist_service import DentistService
from app.repositories.dentist_repository import DentistRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

dentist_router = APIRouter()

@dentist_router.post("/", response_model=DentistResponseSchema)
async def create_dentist(dentist: DentistCreateSchema, db: AsyncSession = Depends(get_db)):
    dentist_repo = DentistRepository(db)
    dentist_service = DentistService(dentist_repo)
    try:
        return await dentist_service.create_dentist(dentist)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create dentist "+str(e))

@dentist_router.get("/{dentist_id}", response_model=DentistResponseSchema)
async def get_dentist_by_id(dentist_id: int, db: AsyncSession = Depends(get_db)):
    dentist_repo = DentistRepository(db)
    dentist_service = DentistService(dentist_repo)
    try:
        return await dentist_service.get_dentist_by_id(dentist_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get dentist "+str(e))

@dentist_router.get("/", response_model=list[DentistResponseSchema])
async def get_all_dentists(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    dentist_repo = DentistRepository(db)
    dentist_service = DentistService(dentist_repo)
    try:
        return await dentist_service.get_all_dentists(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get dentists "+str(e))

@dentist_router.put("/{dentist_id}", response_model=DentistResponseSchema)
async def update_dentist(dentist_id: int, dentist: DentistUpdateSchema, db: AsyncSession = Depends(get_db)):
    dentist_repo = DentistRepository(db)
    dentist_service = DentistService(dentist_repo)
    try:
        return await dentist_service.update_dentist(dentist_id, dentist)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update dentist "+str(e))

@dentist_router.delete("/{dentist_id}")
async def delete_dentist(dentist_id: int, db: AsyncSession = Depends(get_db)):
    dentist_repo = DentistRepository(db)
    dentist_service = DentistService(dentist_repo)
    try:
        return await dentist_service.delete_dentist(dentist_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to delete dentist "+str(e))
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.insurer_schema import InsurerCreateSchema, InsurerUpdateSchema, InsurerResponseSchema
from app.services.insurer_service import InsurerService
from app.repositories.insurer_repository import InsurerRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

insurer_router = APIRouter()

@insurer_router.post("/", response_model=InsurerResponseSchema)
async def create_insurer(insurer: InsurerCreateSchema, db: AsyncSession = Depends(get_db)):
    insurer_repo = InsurerRepository(db)
    insurer_service = InsurerService(insurer_repo)
    try:
        return await insurer_service.create_insurer(insurer)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create insurer "+str(e))

@insurer_router.get("/{insurer_id}", response_model=InsurerResponseSchema)
async def get_insurer_by_id(insurer_id: int, db: AsyncSession = Depends(get_db)):
    insurer_repo = InsurerRepository(db)
    insurer_service = InsurerService(insurer_repo)
    try:
        return await insurer_service.get_insurer_by_id(insurer_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get insurer "+str(e))
    


@insurer_router.get("/", response_model=list[InsurerResponseSchema])
async def get_all_insurers(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    insurer_repo = InsurerRepository(db)
    insurer_service = InsurerService(insurer_repo)
    try:
        return await insurer_service.get_all_insurers(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get insurers "+str(e))

@insurer_router.put("/{insurer_id}", response_model=InsurerResponseSchema)
async def update_insurer(insurer_id: int, insurer: InsurerUpdateSchema, db: AsyncSession = Depends(get_db)):
    insurer_repo = InsurerRepository(db)
    insurer_service = InsurerService(insurer_repo)
    try:
        return await insurer_service.update_insurer(insurer_id, insurer)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update insurer "+str(e))

@insurer_router.delete("/{insurer_id}")
async def delete_insurer(insurer_id: int, db: AsyncSession = Depends(get_db)):
    insurer_repo = InsurerRepository(db)
    insurer_service = InsurerService(insurer_repo)
    try:
        return await insurer_service.delete_insurer(insurer_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to delete insurer "+str(e))
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.appointment_status_schema import AppointmentStatusCreateSchema, AppointmentStatusUpdateSchema, AppointmentStatusResponseSchema
from app.services.appointment_status_service import AppointmentStatusService
from app.repositories.appointment_status_repository import AppointmentStatusRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

appointment_status_router = APIRouter()

@appointment_status_router.post("/", response_model=AppointmentStatusResponseSchema)
async def create_appointment_status(appointment_status: AppointmentStatusCreateSchema, db: AsyncSession = Depends(get_db)):
    appointment_status_repo = AppointmentStatusRepository(db)
    appointment_status_service = AppointmentStatusService(appointment_status_repo)
    try:
        return await appointment_status_service.create_appointment(appointment_status)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create appointment_status "+str(e))
    

@appointment_status_router.get("/{appointment_status_id}", response_model=AppointmentStatusResponseSchema)
async def get_appointment_status_by_id(appointment_status_id: int, db: AsyncSession = Depends(get_db)):
    appointment_status_repo = AppointmentStatusRepository(db)
    appointment_status_service = AppointmentStatusService(appointment_status_repo)
    try:
        return await appointment_status_service.get_appointment_status_by_id(appointment_status_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get appointment_status "+str(e))
    
@appointment_status_router.get("/", response_model=list[AppointmentStatusCreateSchema])
async def get_all_appointment_statuses(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    appointment_status_repo = AppointmentStatusRepository(db)
    appointment_status_service = AppointmentStatusService(appointment_status_repo)    
    try:
        return await appointment_status_service.get_all_appointment_status(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get appointment_statuss "+str(e))
    
@appointment_status_router.put("/{appointment_status_id}", response_model=AppointmentStatusResponseSchema)
async def update_appointment_status(appointment_status_id: int, appointment_status: AppointmentStatusUpdateSchema, db: AsyncSession = Depends(get_db)):
    appointment_status_repo = AppointmentStatusRepository(db)
    appointment_status_service = AppointmentStatusService(appointment_status_repo)
    try:
        return await appointment_status_service.update_appointment_status(appointment_status_id, appointment_status)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update appointment_status "+str(e))

@appointment_status_router.delete("/{appointment_status_id}")
async def delete_appointment_status(appointment_status_id: int, db: AsyncSession = Depends(get_db)):
    appointment_status_repo = AppointmentStatusRepository(db)
    appointment_status_service = AppointmentStatusService(appointment_status_repo)
    try:
        return await appointment_status_service.delete_appointment_status(appointment_status_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to delete appointment_status "+str(e))
from app.core.database import get_db
from sqlalchemy.ext.asyncio import AsyncSession
from app.services.appointment_service import AppointmentService
from fastapi import APIRouter, Depends, HTTPException, status
from app.repositories.appointment_repository import AppointmentRepository
from app.schemas.appointment_schema import AppointmentCreateSchema, AppointmentUpdateSchema, AppointmentResponseSchema
from app.utils.exceptions import RecordNotFoundException, RecordAlreadyExistsException, FailedToUpdateException, InternalServerErrorException


appointment_router = APIRouter()

@appointment_router.post("/", response_model=AppointmentResponseSchema)
async def create_appointment(appointment: AppointmentCreateSchema, db: AsyncSession = Depends(get_db)):
    appointment_repo = AppointmentRepository(db)
    appointment_service = AppointmentService(appointment_repo)
    try:
        return await appointment_service.create_appointment(appointment)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create appointment "+str(e))

@appointment_router.get("/{appointment_id}", response_model=AppointmentResponseSchema)
async def get_appointment_by_id(appointment_id: int, db: AsyncSession = Depends(get_db)):
    appointment_repo = AppointmentRepository(db)
    appointment_service = AppointmentService(appointment_repo)
    try:
        return await appointment_service.get_appointment_by_id(appointment_id)
    except RecordNotFoundException as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get appointment "+str(e))

@appointment_router.get("/", response_model=list[AppointmentResponseSchema])
async def get_all_appointments(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    appointment_repo = AppointmentRepository(db)
    appointment_service = AppointmentService(appointment_repo)
    try:
        return await appointment_service.get_all_appointments(skip, limit)
    except (RecordNotFoundException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to get appointments "+str(e))

@appointment_router.put("/{appointment_id}", response_model=AppointmentResponseSchema)
async def update_appointment(appointment_id: int, appointment: AppointmentUpdateSchema, db: AsyncSession = Depends(get_db)):
    appointment_repo = AppointmentRepository(db)
    appointment_service = AppointmentService(appointment_repo)
    try:
        return await appointment_service.update_appointment(appointment_id, appointment)
    except (RecordNotFoundException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to update appointment "+str(e))

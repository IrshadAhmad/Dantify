from app.repositories.appointment_status_repository import AppointmentStatusRepository
from app.schemas.appointment_status_schema import AppointmentStatusCreateSchema, AppointmentStatusUpdateSchema, AppointmentStatusResponseSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class AppointmentStatusService:
    def __init__(self, appointment_status_repository: AppointmentStatusRepository):
        self.appointment_status_repository = appointment_status_repository

    async def create_appointment(self, appointment: AppointmentStatusCreateSchema):
        appointment_data = appointment.dict()
        try:
            return await self.appointment_status_repository.create_appointment(appointment_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))
        

    async def get_appointment_status_by_id(self, appointment_status_id: int):
        try:
            return await self.appointment_status_repository.get_appointment_status_by_id(appointment_status_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def get_all_appointment_status(self, skip: int = 0, limit: int = 10):
        return await self.appointment_status_repository.get_all_appointment_status(skip, limit)

    async def update_appointment_status(self, appointment_status_id: int, appointment: AppointmentStatusCreateSchema):
        try:
            appointment_status_data = appointment.dict()
            return await self.appointment_status_repository.update_appointment_status(appointment_status_id, appointment_status_data)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))
        
    async def delete_appointment_status(self, appointment_status_id: int):
        try:
            return await self.appointment_status_repository.delete_appointment_status(appointment_status_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
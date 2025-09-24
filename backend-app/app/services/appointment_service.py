from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.appointment_schema import AppointmentCreateSchema, AppointmentUpdateSchema
from app.repositories.appointment_repository import AppointmentRepository
from app.models.appointment_model import AppointmentModel
from app.utils.exceptions import RecordAlreadyExistsException, RecordNotFoundException, FailedToUpdateException, EmailOrPhoneAlreadyExistsException

class AppointmentService:
    def __init__(self, appointment_repository: AppointmentRepository):
        self.appointment_repository = appointment_repository

    async def create_appointment(self, appointment: AppointmentCreateSchema):
        appointment_data = appointment.dict()
        try:
            return await self.appointment_repository.create_appointment(appointment_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def get_appointment_by_id(self, appointment_id: int):
        try:
            return await self.appointment_repository.get_appointment_by_id(appointment_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
        
    
    async def get_all_appointments(self, skip: int = 0, limit: int = 10):
        return await self.appointment_repository.get_all_appointments(skip, limit)

    async def update_appointment(self, appointment_id: int, appointment: AppointmentUpdateSchema):
        try:
            appointment_data = appointment.dict()
            return await self.appointment_repository.update_appointment(appointment_id, appointment_data)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))













#  @staticmethod
#     async def update_insurer(db: AsyncSession, insurer_id: int, insurer_data: dict):
#         # Ensure insurer exists
#         existing_insurer = await InsurerRepository.get_insurer_by_id(db, insurer_id)
#         if not existing_insurer:
#             raise RecordNotFoundException("Insurer not found")

#         # Check for duplicate email or phone
#         duplicate_insurer = await InsurerRepository.get_insurer_by_email_or_phone(
#             db,
#             email=insurer_data.get("email"),
#             phone=insurer_data.get("phone"),
#             exclude_id=insurer_id
#         )
#         if duplicate_insurer:
#             raise EmailOrPhoneAlreadyExistsException("Email or phone already exists. Please use a different email or phone")

#         # Perform update
#         updated_insurer = await InsurerRepository.update_insurer(db, insurer_id, insurer_data)
#         if not updated_insurer:
#             raise FailedToUpdateException( "Failed to update insurer")
#         return updated_insurer

        












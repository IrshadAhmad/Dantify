from sqlalchemy import select, and_, or_
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.appointment_model import AppointmentModel
from app.schemas.appointment_schema import AppointmentCreateSchema
from app.utils.exceptions import RecordNotFoundException, RecordAlreadyExistsException
from datetime import datetime


class AppointmentRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_appointment(self, appointment_data: dict):

        appointment = AppointmentModel(**appointment_data)
        self.db.add(appointment)
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment
    
    async def get_appointment_by_id(self, appointment_id: int):
        result = await self.db.execute(select(AppointmentModel).where(AppointmentModel.id == appointment_id))
        appointment =  result.scalars().first()
        if not appointment:
            raise RecordNotFoundException("Appointment not found")
        return appointment
    
    async def get_all_appointments(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(select(AppointmentModel).offset(skip).limit(limit))
        appointment =  result.scalars().all()
        if not appointment:
            raise RecordNotFoundException("No dentist records found")
        return appointment
    
    async def update_appointment(self, appointment_id: int, appointment_data: dict):
        result = await self.db.execute(select(AppointmentModel).where(AppointmentModel.id == appointment_id))
        appointment = result.scalars().first()

        if not appointment:
            raise RecordNotFoundException("Appointment not found")

        for key, value in appointment_data.items():
            setattr(appointment, key, value)
            appointment.updated_at = datetime.utcnow()
            await self.db.commit()
            await self.db.refresh(appointment)
            return appointment














#  @staticmethod
#     async def create_insurer(db: AsyncSession, insurer: InsurerCreateSchema):
#         existing_email = await InsurerRepository.get_insurer_by_email(db, insurer.email)
#         if existing_email:
#             raise RecordAlreadyExistsException("Email already exists")
        
#         existing_phone = await InsurerRepository.get_insurer_by_phone(db, insurer.phone)
#         if existing_phone:
#             raise RecordAlreadyExistsException("Phone already exists")

#         db_insurer = InsurerModel(**insurer.model_dump())
#         db.add(db_insurer)
#         await db.commit()
#         await db.refresh(db_insurer)
#         return db_insurer
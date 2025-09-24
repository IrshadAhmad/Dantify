from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime
from app.models.appointment_status_model import AppointmentStatusModel
from sqlalchemy import select, and_, or_
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
)


class AppointmentStatusRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_appointment(self, appointment_data: dict):
        existing_appointment = await self.db.execute(
            select(AppointmentStatusModel).where(AppointmentStatusModel.name == appointment_data["name"])
        )
        existing_appointment = existing_appointment.scalars().first()
        if existing_appointment:
            raise RecordAlreadyExistsException("Appointment_status with this name already exists")

        appointment = AppointmentStatusModel(**appointment_data)
        self.db.add(appointment)
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment

    async def get_appointment_status_by_id(self, appointment_Status_id: int):
        result = await self.db.execute(
            select(AppointmentStatusModel).where(AppointmentStatusModel.id == appointment_Status_id)
        )

        appointment = result.scalars().first()
        if not appointment:
               raise RecordNotFoundException("Appointment not found")
        return appointment
    
    async def get_all_appointment_status(self, skip: int= 1, limit: int= 10):
        result = await self.db.execute(select(AppointmentStatusModel).offset(skip).limit(limit) )
        if not result:
            raise RecordNotFoundException("No appointment_status records found")
        return result.scalars().all()
    
    async def update_appointment_status(self, appointment_status_id :int, appointment_status_data: dict):
        result = await self.db.execute(
            select(AppointmentStatusModel).where(AppointmentStatusModel.id == appointment_status_id)
        )
        appointment = result.scalars().first()

        if not appointment:
            raise RecordNotFoundException("No appointment_status records found")
        

        for key, value in appointment_status_data.items():
            setattr(appointment, key, value)

        appointment.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment
    
    async def delete_appointment_status(self, appointment_statuis_id :int):
        result = await self.db.execute  (
            select(AppointmentStatusModel).where(AppointmentStatusModel.id == appointment_statuis_id)
        )
        appointment = result.scalars().first()

        if not appointment:
            raise RecordNotFoundException("No appointment_status records found")
        
        appointment.is_active = False
        appointment.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment

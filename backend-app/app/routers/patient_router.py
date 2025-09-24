from app.core.database import get_db
from sqlalchemy.ext.asyncio import AsyncSession
from app.services.patient_service import PatientService
from app.repositories.patient_repository import PatientRepository
from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas.patient_schema import PatientCreateSchema, PatientUpdateSchema, PatientResponseSchema
from app.utils.exceptions import RecordNotFoundException

patient_router = APIRouter()

# Inject the repository into the service
def get_patient_service(db: AsyncSession = Depends(get_db)):
    repository = PatientRepository(db)
    return PatientService(repository)

@patient_router.get("/SearchByEmail", response_model=PatientResponseSchema)
async def get_patient_by_email(email: str, service: PatientService = Depends(get_patient_service)):
    patient = await service.patient_repository.get_patient_by_email(email)
    if not patient:
        raise RecordNotFoundException("Patient not found")
    return patient

@patient_router.get("/SearchByPhone", response_model=PatientResponseSchema)
async def get_patient_by_phone(phone: str, service: PatientService = Depends(get_patient_service)):
    patient = await service.patient_repository.get_patient_by_phone(phone)
    if not patient:
        raise RecordNotFoundException("Patient not found")
    return patient

@patient_router.get("/{patient_id}", response_model=PatientResponseSchema)
async def get_patient_by_id(patient_id: int, service: PatientService = Depends(get_patient_service)):
    patient = await service.get_patient_by_id(patient_id)
    if not patient:
        raise RecordNotFoundException("Patient not found")
    return patient

@patient_router.get("/", response_model=list[PatientResponseSchema])
async def get_all_patients(skip: int = 0, limit: int = 10, service: PatientService = Depends(get_patient_service)):
    return await service.get_all_patients(skip, limit)

@patient_router.post("/", response_model=PatientResponseSchema, status_code=status.HTTP_201_CREATED)
async def create_patient(patient: PatientCreateSchema, service: PatientService = Depends(get_patient_service)):
    return await service.create_patient(patient)

@patient_router.put("/{patient_id}", response_model=PatientResponseSchema)
async def update_patient(patient_id: int, patient_data: PatientUpdateSchema, service: PatientService = Depends(get_patient_service)):
    try:
        updated_patient = await service.update_patient(patient_id, patient_data.dict())
        return updated_patient
    except HTTPException as e:
        raise e

@patient_router.delete("/{patient_id}", response_model=PatientResponseSchema)
async def delete_patient(patient_id: int, service: PatientService = Depends(get_patient_service)):
    deleted_patient = await service.delete_patient(patient_id)
    if not deleted_patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Patient not found")
    return deleted_patient

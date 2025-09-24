from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.plan_schema import PlanCreateSchema, PlanUpdateSchema, PlanResponseSchema
from app.services.plan_service import PlanService
from app.repositories.plan_repository import PlanRepository
from app.core.database import get_db
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
    InternalServerErrorException,
)

plan_router = APIRouter()

@plan_router.post("/", response_model=PlanResponseSchema)
async def create_plan(plan: PlanCreateSchema, db: AsyncSession = Depends(get_db)):
    plan_repo = PlanRepository(db)
    plan_service = PlanService(plan_repo)
    try:
        return await plan_service.create_plan(plan)
    except (RecordAlreadyExistsException, FailedToUpdateException) as e:
        raise e
    except Exception as e:
        raise InternalServerErrorException("Failed to create plan "+str(e))
    

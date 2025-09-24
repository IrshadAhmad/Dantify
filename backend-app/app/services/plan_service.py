from app.repositories.plan_repository import PlanRepository
from app.schemas.plan_schema import PlanCreateSchema, PlanResponseSchema, PlanUpdateSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)


class PlanService:
    def __init__(self, plan_repository:PlanRepository):
        self.plan_repository = plan_repository

    async def create_plan(self, plan:PlanCreateSchema):
        plan_data = plan.dict()
        try:
            return await self.plan_repository.create_plane(plan_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))
        
        
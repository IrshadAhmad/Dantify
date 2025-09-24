from app.repositories.insurer_repository import InsurerRepository
from app.schemas.insurer_schema import InsurerCreateSchema, InsurerUpdateSchema, InsurerResponseSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class InsurerService:
    def __init__(self, insurer_repository: InsurerRepository):
        self.insurer_repository = insurer_repository

    async def create_insurer(self, insurer: InsurerCreateSchema):
        insurer_data = insurer.dict()
        try:
            return await self.insurer_repository.create_insurer(insurer_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def get_insurer_by_id(self, insurer_id: int):
        try:
            return await self.insurer_repository.get_insurer_by_id(insurer_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def get_all_insurers(self, skip: int = 0, limit: int = 10):
        return await self.insurer_repository.get_all_insurers(skip, limit)

    async def update_insurer(self, insurer_id: int, insurer: InsurerUpdateSchema):
        try:
            insurer_data = insurer.dict()
            return await self.insurer_repository.update_insurer(insurer_id, insurer_data)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def delete_insurer(self, insurer_id: int):
        try:
            return await self.insurer_repository.delete_insurer(insurer_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
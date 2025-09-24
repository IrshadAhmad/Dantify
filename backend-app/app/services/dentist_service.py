from app.repositories.dentist_repository import DentistRepository
from app.schemas.dentist_schema import DentistCreateSchema, DentistUpdateSchema, DentistResponseSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class DentistService:
    def __init__(self, dentist_repository: DentistRepository):
        self.dentist_repository = dentist_repository

    async def create_dentist(self, dentist: DentistCreateSchema):
        dentist_data = dentist.dict()
        try:
            return await self.dentist_repository.create_dentist(dentist_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def get_dentist_by_id(self, dentist_id: int):
        try:
            return await self.dentist_repository.get_dentist_by_id(dentist_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def get_all_dentists(self, skip: int = 0, limit: int = 10):
        return await self.dentist_repository.get_all_dentists(skip, limit)

    async def update_dentist(self, dentist_id: int, dentist: DentistUpdateSchema):
        try:
            dentist_data = dentist.dict()
            return await self.dentist_repository.update_dentist(dentist_id, dentist_data)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))

    async def delete_dentist(self, dentist_id: int):
        try:
            return await self.dentist_repository.delete_dentist(dentist_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
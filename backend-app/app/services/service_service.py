from app.repositories.service_repository import ServiceRepository
from app.schemas.service_schema import ServiceCreateSchema, ServiceUpdateSchema, ServiceResponseSchema
from app.utils.exceptions import (
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class ServiceService:
    def __init__(self, service_repository: ServiceRepository):
        self.service_repository = service_repository

    async def create_service(self, service: ServiceRepository):
        service_data = service.dict()
        try:
            return await self.service_repository.create_service(service_data)
        except RecordAlreadyExistsException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))
        
    async def get_service_by_id(self, service_id: int):
        try:
            return await self.service_repository.get_service_by_id(service_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))
        
    async def get_all_services(self, skip: int = 0, limit: int = 10):
        return await self.service_repository.get_all_services(skip, limit)
        
    async def update_service(self, service_id: int, service: ServiceUpdateSchema):
        try:
            service_data = service.dict()
            return await self.service_repository.update_service(service_id, service_data)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))
        
    async def delete_service(self, service_id: int):
        try:
            return await self.service_repository.delete_service(service_id)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise FailedToUpdateException(detail=str(e))


    
                
    





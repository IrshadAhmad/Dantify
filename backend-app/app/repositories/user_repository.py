from datetime import datetime
from sqlalchemy import select, and_, or_
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user_model import UserModel
from app.schemas.user_schema import UserCreateSchema
from app.utils.exceptions import RecordNotFoundException, RecordAlreadyExistsException

class UserRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_by_email(self, email: str):
        result = await self.db.execute(select(UserModel).where(UserModel.email == email, UserModel.is_active == True))
        return result.scalars().first()
    
    async def get_user_by_phone(self, phone: str):
        result = await self.db.execute(select(UserModel).where(UserModel.phone == phone, UserModel.is_active == True))
        return result.scalars().first()

    async def create_user(self, user_data: dict):
        db_user = UserModel(**user_data)  
        self.db.add(db_user)
        await self.db.commit()
        await self.db.refresh(db_user)
        return db_user
    
    async def get_user_by_id(self, user_id: int):
        result = await self.db.execute(
            select(UserModel).where(UserModel.id == user_id)
        )
        user = result.scalars().first()
        if not user:
            raise RecordNotFoundException("User not found")
        return user

    async def get_all_users(self, skip: int = 0, limit: int = 10):
        result = await self.db.execute(
            select(UserModel).offset(skip).limit(limit)
        )
        if not result:
            raise RecordNotFoundException("No user records found")
        return result.scalars().all()
    
    async def get_user_by_email_or_phone(self, email: str = None, phone: str = None, exclude_id: int = None):
        conditions = []
        if email:
            conditions.append(UserModel.email == email)
        if phone:
            conditions.append(UserModel.phone == phone)

        if not conditions:
            return None  # If no conditions are given, return None

        query = select(UserModel).where(and_(*conditions, UserModel.id != exclude_id))

        result = await self.db.execute(query)
        return result.scalars().first()

    async def update_user(self, user_id: int, user_data: dict):
        result = await self.db.execute(select(UserModel).where(UserModel.id == user_id))
        user = result.scalars().first()

        if not user:
            raise RecordNotFoundException("User not found")
        
        for key, value in user_data.items():
            setattr(user, key, value)

        await self.db.commit()
        await self.db.refresh(user)
        return user

    async def delete_user(self, user_id: int):
        result = await self.db.execute(
            select(UserModel).where(UserModel.id == user_id)
        )
        user = result.scalars().first()
        if not user:
            raise RecordNotFoundException("User not found")

        user.is_active = False
        user.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(user)
        return user
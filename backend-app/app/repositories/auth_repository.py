from sqlalchemy import select, and_, or_
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.auth_model import AuthModel
from app.utils.exceptions import RecordNotFoundException

class AuthRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_by_email(self, email: str):
        result = await self.db.execute(select(AuthModel).where(AuthModel.email == email))
        return result.scalars().first()
    
    async def get_user_by_phone(self, phone: str):
        result = await self.db.execute(select(AuthModel).where(AuthModel.phone == phone))
        return result.scalars().first()
    
    async def register_user(self, user_data: dict) -> AuthModel:
        user = AuthModel(**user_data)  
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user
    
    async def get_user_by_email_or_phone(self, email: str = None, phone: str = None, exclude_id: int = None):
        conditions = []
        if email:
            conditions.append(AuthModel.email == email)
        if phone:
            conditions.append(AuthModel.phone == phone)

        if not conditions:
            return None  # If no conditions are given, return None

        query = select(AuthModel).where(and_(*conditions, AuthModel.id != exclude_id))

        result = await self.db.execute(query)
        return result.scalars().first()
    
    async def update_user(self, user_id: int, user_data: dict):
        result = await self.db.execute(select(AuthModel).where(AuthModel.id == user_id))
        user = result.scalars().first()

        if not user:
            raise RecordNotFoundException("User not found")
        
        for key, value in user_data.items():
            setattr(user, key, value)

        await self.db.commit()
        await self.db.refresh(user)
        return user

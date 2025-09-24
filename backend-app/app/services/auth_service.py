from app.repositories.auth_repository import AuthRepository
from app.core.security import get_password_hash, verify_password
from app.core.jwt import create_access_token
from app.schemas.auth_schema import UserResponseSchema, AuthRegisterSchema, AuthLoginSchema, AuthResponseSchema
from app.utils.exceptions import (
    AuthenticationFailedException,
    EmailOrPhoneAlreadyExistsException,
    AuthenticationFailedException,
    RecordNotFoundException,
    RecordAlreadyExistsException,
    FailedToUpdateException,
)

class AuthService:
    def __init__(self, auth_repository: AuthRepository):
        self.auth_repository = auth_repository

    async def find_user_by_email(self, email: str):
        try:
            return await self.auth_repository.get_user_by_email(email)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def find_user_by_phone(self, phone: str):
        try:
            return await self.auth_repository.get_user_by_phone(phone)
        except RecordNotFoundException as e:
            raise e
        except Exception as e:
            raise RecordNotFoundException(detail=str(e))

    async def register_user(self, user: AuthRegisterSchema) -> AuthResponseSchema:
        # Check if user already exists
        if await self.auth_repository.get_user_by_email(user.email):
            raise RecordAlreadyExistsException("Email already exists")
        if await self.auth_repository.get_user_by_phone(user.phone):
            raise RecordAlreadyExistsException("Phone number already exists")

        # Prepare user data
        user_dict = user.dict(exclude={"confirm_password"})
        user_dict["password"] = get_password_hash(user_dict["password"])

        # Register user and generate token
        new_user = await self.auth_repository.register_user(user_dict)
        token = create_access_token({"sub": new_user.email})

        return AuthResponseSchema(
            user=UserResponseSchema.from_orm(new_user), token_type="bearer", token=token
        )

    async def authenticate_user(self, credentials: AuthLoginSchema) -> AuthResponseSchema:
        user = await self.auth_repository.get_user_by_email(credentials.email)
        if not user or not verify_password(credentials.password, user.password):
            raise AuthenticationFailedException("Invalid email or password")

        # Generate access token
        token = create_access_token({"sub": user.email})

        return AuthResponseSchema(
            user=UserResponseSchema.from_orm(user), token_type="bearer", token=token
        )

    async def update_user(self, user_id: int, user_data: dict):
        # Ensure user exists
        existing_user = await self.auth_repository.get_user_by_id(user_id)
        if not existing_user:
            raise RecordNotFoundException("User not found")

        # Check for duplicate email or phone
        duplicate_user = await self.auth_repository.get_user_by_email_or_phone(
            email=user_data.get("email"),
            phone=user_data.get("phone"),
            exclude_id=user_id,
        )
        if duplicate_user:
            raise EmailOrPhoneAlreadyExistsException(
                "Email or phone already exists. Please use a different email or phone"
            )

        # user_data = user_data(exclude={'confirm_password'})
        user_data["password"] = get_password_hash(user_data["password"])

        # Perform update
        updated_user = await self.auth_repository.update_user(user_id, user_data)
        if not updated_user:
            raise FailedToUpdateException("Failed to update user")
        return updated_user

from pydantic import BaseModel, Field
from datetime import datetime

class OTPSendRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=15, example="+1234567890")

class OTPVerifyRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=15, example="+1234567890")
    otp: str = Field(..., min_length=6, max_length=6, example="123456")

class OTPSendResponse(BaseModel):
    message: str = Field(..., example="OTP sent successfully")

class OTPVerifyResponse(BaseModel):
    message: str = Field(..., example="OTP verified successfully")
    is_valid: bool = Field(..., example=True)
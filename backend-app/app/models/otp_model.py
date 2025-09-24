from sqlalchemy import Column, String, DateTime
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class OTPStore(Base):
    __tablename__ = "otp_store"

    phone = Column(String(15), primary_key=True)
    otp = Column(String(6), nullable=False)
    expires_at = Column(DateTime, nullable=False)
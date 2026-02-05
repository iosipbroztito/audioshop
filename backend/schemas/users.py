from typing import Optional
from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    full_name: str
    phone: str
    email: EmailStr
    address: str


class UserRead(BaseModel):
    id: int
    full_name: str
    phone: str
    email: str
    address: str

    class Config:
        from_attributes = True


class UserResponse(BaseModel):
    id: int
    status: str
    comment: Optional[str] = None

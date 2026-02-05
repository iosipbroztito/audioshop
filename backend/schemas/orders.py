from typing import List
from pydantic import BaseModel, EmailStr
from datetime import datetime



class OrderItemCreate(BaseModel):
    part_id: int
    quantity: int
    price: float


class OrderCreate(BaseModel):
    full_name: str
    phone: str
    email: EmailStr
    address: str
    items: List[OrderItemCreate]


class OrderItemRead(BaseModel):
    part_id: int
    quantity: int
    price: float

    class Config:
        from_attributes = True


class OrderRead(BaseModel):
    id: int
    status: str
    full_name: str
    phone: str
    email: str
    address: str
    created_at: datetime
    items: list[OrderItemRead]

    class Config:
        from_attributes = True


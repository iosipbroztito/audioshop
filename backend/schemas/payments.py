from typing import Optional
from pydantic import BaseModel


class PaymentCreate(BaseModel):
    order_id: int


class PaymentRead(BaseModel):
    id: int
    order_id: int
    status: str
    provider: str

    class Config:
        from_attributes = True


class PaymentResponse(BaseModel):
    id: int
    status: str
    comment: Optional[str] = None

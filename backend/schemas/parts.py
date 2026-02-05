from pydantic import BaseModel
from typing import Optional, List

class CompatibilityRead(BaseModel):
    brand: str
    model: str
    year_from: int
    year_to: int

    class Config:
        from_attributes = True

class PartCreate(BaseModel):
    article: str
    name: str
    price: float
    image_url: Optional[str] = None
    part_type: Optional[str] = None

class PartRead(BaseModel):
    id: int
    article: str
    name: str
    description: Optional[str]
    price: float
    image_url: Optional[str]
    part_type: Optional[str]
    compatibility: List[CompatibilityRead] = []

    class Config:
        from_attributes = True

class PartResponse(BaseModel):
    id: int
    status: str

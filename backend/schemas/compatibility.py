from pydantic import BaseModel


class CompatibilityCreate(BaseModel):
    part_id: int
    brand: str
    model: str
    year: int


class CompatibilityRead(BaseModel):
    brand: str
    model: str
    year: int

    class Config:
        from_attributes = True

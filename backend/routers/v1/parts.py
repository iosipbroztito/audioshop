from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from db.database import get_db
from models.parts import Part
from schemas.parts import PartCreate, PartRead, PartResponse

router = APIRouter(tags=["parts"])

@router.get("/", response_model=List[PartRead])
def read_parts(
    article: Optional[str] = None,
    name: Optional[str] = None,
    part_type: Optional[str] = None,
    sort_by: Optional[str] = Query(None, enum=["price"]),
    offset: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(Part)

    if article:
        query = query.filter(Part.article.ilike(f"%{article}%"))
    if name:
        query = query.filter(Part.name.ilike(f"%{name}%"))
    if part_type:
        query = query.filter(Part.part_type == part_type)

    if sort_by == "price":
        query = query.order_by(Part.price)

    return query.offset(offset).limit(limit).all()

@router.post("/", response_model=PartResponse)
def create_part(part_in: PartCreate, db: Session = Depends(get_db)):
    part = Part(**part_in.model_dump())
    db.add(part)
    db.commit()
    db.refresh(part)
    return {"id": part.id, "status": "OK"}

@router.get("/{part_id}", response_model=PartRead)
def read_part(part_id: int, db: Session = Depends(get_db)):
    part = db.get(Part, part_id)
    if not part:
        raise HTTPException(status_code=404, detail="Part not found")
    return part


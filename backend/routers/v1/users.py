from fastapi import APIRouter, Depends, HTTPException
from  sqlalchemy.orm import Session
from typing import List, Annotated

from db.database import get_db
from models.users import User
from schemas.users import UserCreate, UserRead, UserResponse

router = APIRouter(tags=["users"])

@router.get("/", response_model=List[UserRead], name="Получить список всех пользователей")
def read_users(offset: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    return db.query(User).offset(offset).limit(limit).all()

@router.post("/", response_model=UserResponse)
def create_user(
    user_in: UserCreate,
    db: Session = Depends(get_db)
):
    user = User(**user_in.model_dump())
    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "id": user.id,
        "status": "OK",
        "comment": "Пользователь создан"
    }

@router.get("/{user_id}", response_model=UserRead)
def read_user_by_id(user_id: int, db: Session = Depends(get_db)):
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(404)
    return user

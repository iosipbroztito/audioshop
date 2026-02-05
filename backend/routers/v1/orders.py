from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from db.database import get_db
from models.orders import Order
from models.order_items import OrderItem
from schemas.orders import OrderCreate, OrderRead

router = APIRouter(tags=["orders"])


@router.post("/", response_model=OrderRead)
def create_order(order_in: OrderCreate, db: Session = Depends(get_db)):
    order = Order(
        full_name=order_in.full_name,
        phone=order_in.phone,
        email=order_in.email,
        address=order_in.address,
    )

    db.add(order)
    db.flush()  # получаем order.id

    for item in order_in.items:
        db.add(OrderItem(
            order_id=order.id,
            part_id=item.part_id,
            quantity=item.quantity,
            price=item.price
        ))

    db.commit()
    db.refresh(order)
    return order


@router.get("/", response_model=list[OrderRead])
def get_orders(
    offset: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    return (
        db.query(Order)
        .offset(offset)
        .limit(limit)
        .all()
    )

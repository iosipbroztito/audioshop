from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from db.database import get_db
from models.orders import Order
from models.payments import Payment
from schemas.payments import PaymentCreate, PaymentResponse

router = APIRouter(prefix="/payments", tags=["payments"])


@router.post("/", response_model=PaymentResponse)
def create_payment(
    payment_in: PaymentCreate,
    db: Session = Depends(get_db)
):
    order = db.get(Order, payment_in.order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    payment = Payment(
        order_id=order.id,
        status="paid",
        provider="test"  # тестовая платёжка
    )

    db.add(payment)

    order.status = "paid"

    db.commit()
    db.refresh(payment)

    return PaymentResponse(
        id=payment.id,
        status="OK",
        comment="Payment successful (test mode)"
    )

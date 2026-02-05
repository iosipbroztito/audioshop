from fastapi import APIRouter
from . import users, parts, orders, payments

api_router = APIRouter()

api_router.include_router(users.router, prefix="/users")
api_router.include_router(parts.router, prefix="/parts")
api_router.include_router(orders.router, prefix="/orders")
api_router.include_router(payments.router, prefix="/payments")

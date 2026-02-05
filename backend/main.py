from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.v1.router import api_router
from core.settings import settings
from db.database import create_tables


import models.users
import models.parts
import models.compatibility
import models.orders
import models.order_items
import models.payments

app = FastAPI(
    title="Интернет-магазин автозапчастей",
    description=(
        "Интернет-приложение для продажи автозапчастей. "
        "Реализованы каталог запчастей, поиск и фильтрация, "
        "оформление заказов, тестовая оплата, "
        "а также логика совместимости с автомобилями."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# 🛠 Создание таблиц при старте
@app.on_event("startup")
def on_startup():
    create_tables()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# API v1
app.include_router(api_router, prefix=settings.API_PREFIX + "/v1")


@app.get("/", tags=["root"])
def root():
    return {
        "service": "Auto Parts Store API",
        "status": "OK",
        "version": app.version
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )

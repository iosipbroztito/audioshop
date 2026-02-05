from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

from core.settings import settings

# Движок БД (каталог запчастей, заказы, совместимость)
engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,        # лог SQL-запросов
    pool_pre_ping=True          # проверка соединения
)

# Сессия БД
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Базовый класс для всех моделей:
# - запчасти
# - заказы
# - применимость (марка / модель / год)
# - аналитика запросов
Base = declarative_base()


def get_db():
    """
    Dependency для получения сессии БД.
    Используется во всех эндпоинтах:
    - каталог
    - корзина
    - заказы
    - админка
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_tables():
    """
    Создание всех таблиц:
    - parts
    - part_compatibility
    - orders
    - order_items
    - analytics
    """
    Base.metadata.create_all(bind=engine)


def drop_tables():
    """Удаление всех таблиц (dev / тесты)"""
    Base.metadata.drop_all(bind=engine)

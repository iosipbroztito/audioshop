from sqlalchemy import Column, String, Integer, Float, Text
from sqlalchemy.orm import relationship

from db.database import Base
from .compatibility import PartCompatibility

class Part(Base):
    __tablename__ = "parts"
    id = Column(Integer, primary_key=True, index=True)
    article = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, index=True, nullable=False)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    image_url = Column(String, nullable=True)
    part_type = Column(String, nullable=True)

    order_items = relationship("OrderItem", back_populates="part")
    compatibility = relationship("PartCompatibility", back_populates="part", cascade="all, delete")


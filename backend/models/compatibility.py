from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from db.database import Base

class PartCompatibility(Base):
    __tablename__ = "part_compatibility"

    id = Column(Integer, primary_key=True)
    part_id = Column(Integer, ForeignKey("parts.id", ondelete="CASCADE"))

    brand = Column(String, nullable=False)
    model = Column(String, nullable=False)
    year_from = Column(Integer, nullable=False)
    year_to = Column(Integer, nullable=False)

    part = relationship("Part", back_populates="compatibility")
